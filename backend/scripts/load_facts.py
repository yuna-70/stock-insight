"""
비실적 공시(배당 결정) 핵심 수치 적재 스크립트

공시 원문 표에서 1주당 배당금·배당 총액·기준일 등을 꺼내 disclosure_facts에 저장한다.
파싱(parse_dividend)은 인터넷·DB 없이 테스트할 수 있게 표만 받아서 계산한다.

load_numbers.py와 같은 두 단계:
  1) 모으기: DART 요청 + 파싱 (느림, DB 안 씀)
  2) 저장하기: 공시마다 지우고 다시 넣기 (빠름, 한 번에 commit)
→ 원문에서 '-'로 바뀐 항목도 지우고 다시 넣어서 항상 원문과 같아진다

실행 전: load_disclosures.py로 disclosures가 채워져 있어야 함 (FK)
실행:    python -m scripts.load_facts  (backend/ 폴더에서)
"""

import os
from decimal import Decimal, InvalidOperation

import psycopg
from dotenv import load_dotenv

# 실적 때 만든 함수 재사용: 원문 표 받기, 숫자 칸 → Decimal ('-' → None)
from scripts.explore_numbers import fetch_table_rows, to_number


# ── 상수 ─────────────────────────────────────────────
# 배당 총액(원) → 억원으로 바꿀 때 나누는 수 (1억 = 100,000,000원)
WON_PER_EOK = Decimal("100000000")

# 주주환원 중 배당 결정만 (자기주식 취득은 표 모양이 달라서 따로)
# 패턴은 값(%s)으로 넘긴다: SQL 글자에 직접 쓰면 psycopg가 %를 값 자리로 읽어서 %%로 써야 함
SELECT_SQL = (
    "SELECT rcept_no FROM disclosures "
    "WHERE type = '주주환원' AND report_nm LIKE %s "
    "ORDER BY rcept_dt;"
)
DIVIDEND_PATTERN = "%배당결정%"  # load_disclosures.classify와 같은 단어

DELETE_SQL = "DELETE FROM disclosure_facts WHERE rcept_no = %s;"
INSERT_SQL = (
    "INSERT INTO disclosure_facts (rcept_no, kind, label, value_num, value_text, unit, sort_order) "
    "VALUES (%s, %s, %s, %s, %s, %s, %s);"
)


# ── 표에서 줄·칸 꺼내기 ───────────────────────────────
def find_row(rows: list[list[str]], key: str) -> list[str] | None:
    """번호로 시작하는 항목 줄('3. 1주당 배당금(원)' 같은) 중 key가 들어 있는 첫 줄을 돌려준다. 없으면 None

    번호로 시작하는 줄만 보는 이유: 아래 종류주식 표 머리줄에도 '1주당 배당금(원)'이 또 나온다
    """
    for row in rows:
        if not row:
            continue
        first = row[0]
        # 첫 칸이 비어 있으면 first[0]에서 에러가 나서 먼저 확인한다
        if first and first[0].isdigit() and key in first:
            return row
    return None


def cell_number(row: list[str] | None) -> Decimal | None:
    """줄의 마지막 칸 숫자. 줄이 없거나 값 칸이 없거나 원문이 '-'·빈칸이면 None"""
    if row is None or len(row) < 2:
        return None
    return to_number(row[-1])


def cell_text(row: list[str] | None) -> str | None:
    """줄의 마지막 칸 글자. 줄이 없거나 값 칸이 없거나 원문이 '-'·빈칸이면 None"""
    if row is None or len(row) < 2:
        return None
    text = row[-1].strip()
    if text in ("-", ""):
        return None
    return text


# ── 결과 한 줄 만들기 ─────────────────────────────────
def add_fact(
    facts: list[dict],
    kind: str,
    label: str,
    *,
    value_num: Decimal | None = None,
    value_text: str | None = None,
    unit: str | None = None,
) -> None:
    """facts에 한 줄을 추가한다. sort_order는 추가한 순서대로 1, 2, 3 ...

    value_num과 value_text는 하나만 넘긴다 (disclosure_facts CHECK: 둘 중 하나만 채움)
    * 뒤 매개변수는 이름을 붙여서만 넘길 수 있다 (순서로 넘기다 칸을 헷갈리는 실수 방지)
    """
    facts.append({
        "kind": kind,
        "label": label,
        "value_num": value_num,
        "value_text": value_text,
        "unit": unit,
        "sort_order": len(facts) + 1,
    })


# ── 배당 결정 파싱 ────────────────────────────────────
def parse_dividend(rows: list[list[str]]) -> list[dict]:
    """배당 결정 공시의 표 줄들 → disclosure_facts에 넣을 줄들 (dict 목록)

    한 줄: {kind, label, value_num, value_text, unit, sort_order}
    - metric: KPI 카드에 크게 보여 줄 숫자 / fact: 일정·조건 목록
    - 1주당 배당금·시가배당률은 보통주 값 (줄 모양: [이름표, '보통주식', 값] → 마지막 칸)
    - 배당 총액은 원 → 억원
    - 원문이 '-'이거나 줄이 없으면 그 항목은 만들지 않는다
    - 추가 순서 = 화면 순서 (sort_order)
    """
    facts = []

    # metric
    per_share = cell_number(find_row(rows, "1주당 배당금"))
    if per_share is not None:
        add_fact(facts, "metric", "1주당 배당금", value_num=per_share, unit="원")

    total_won = cell_number(find_row(rows, "배당금총액"))
    if total_won is not None:
        add_fact(facts, "metric", "배당 총액", value_num=total_won / WON_PER_EOK, unit="억원")

    # fact
    record_date = cell_text(find_row(rows, "배당기준일"))
    if record_date is not None:
        add_fact(facts, "fact", "배당 기준일", value_text=record_date)

    dividend_yield = cell_number(find_row(rows, "시가배당률"))
    if dividend_yield is not None:
        add_fact(facts, "fact", "시가배당률", value_num=dividend_yield, unit="%")

    dividend_kind = cell_text(find_row(rows, "배당구분"))
    if dividend_kind is not None:
        add_fact(facts, "fact", "배당 구분", value_text=dividend_kind)

    dividend_type = cell_text(find_row(rows, "배당종류"))
    if dividend_type is not None:
        add_fact(facts, "fact", "배당 종류", value_text=dividend_type)

    pay_date = cell_text(find_row(rows, "지급 예정일자"))  # 원문: '7. 배당금지급 예정일자'
    if pay_date is not None:
        add_fact(facts, "fact", "지급 예정일", value_text=pay_date)

    return facts


# ── DB · DART ────────────────────────────────────────
def get_dividend_rcept_nos(database_url: str) -> list[str]:
    """DB에서 배당 결정 공시의 접수번호 목록을 꺼낸다."""
    with psycopg.connect(database_url) as conn:
        with conn.cursor() as cur:
            cur.execute(SELECT_SQL, (DIVIDEND_PATTERN,))  # (값,) 쉼표가 있어야 튜플
            return [row[0] for row in cur.fetchall()]  # ('2026...',) → '2026...'


def collect_facts(api_key: str, rcept_nos: list[str]) -> dict[str, list[tuple]]:
    """1단계: 공시마다 원문을 받아 파싱하고, {접수번호: [DB용 7칸 튜플, ...]}로 모은다.

    DB는 쓰지 않는다. 원문이 이상한 공시는 건너뛰고 나머지는 계속.
    """
    collected = {}
    for rcept_no in rcept_nos:
        try:
            rows = fetch_table_rows(api_key, rcept_no)
            facts = parse_dividend(rows)
        except (ValueError, InvalidOperation) as e:
            print(f"[건너뜀] {rcept_no}: {e}")
            continue

        # dict → INSERT_SQL 칸 순서의 튜플 (rcept_no를 맨 앞에)
        collected[rcept_no] = [
            (rcept_no, f["kind"], f["label"], f["value_num"], f["value_text"], f["unit"], f["sort_order"])
            for f in facts
        ]
        print(f"[파싱] {rcept_no}: {len(facts)}개")

    return collected


def save_facts(database_url: str, collected: dict[str, list[tuple]]) -> int:
    """2단계: 공시마다 예전 항목을 지우고 새로 넣는다. disclosure_facts 전체 줄 수를 돌려준다.

    모든 공시를 하나의 트랜잭션으로 처리 → 중간에 에러가 나면 전부 취소
    """
    with psycopg.connect(database_url) as conn:
        with conn.cursor() as cur:
            for rcept_no, params in collected.items():
                cur.execute(DELETE_SQL, (rcept_no,))  # 지우기
                cur.executemany(INSERT_SQL, params)  # 넣기

            cur.execute("SELECT COUNT(*) FROM disclosure_facts;")
            total = cur.fetchone()[0]

        conn.commit()

    return total


def main():
    load_dotenv()
    api_key = os.getenv("DART_API_KEY")
    database_url = os.getenv("DATABASE_URL")
    if not api_key or not database_url:
        raise SystemExit(".env에서 DART_API_KEY 또는 DATABASE_URL을 찾을 수 없습니다.")

    rcept_nos = get_dividend_rcept_nos(database_url)
    print(f"[대상] 배당 공시 {len(rcept_nos)}개")

    collected = collect_facts(api_key, rcept_nos)  # 1단계: 모으기
    if not collected:
        raise SystemExit("저장할 항목이 없습니다.")

    new_count = sum(len(p) for p in collected.values())
    total = save_facts(database_url, collected)  # 2단계: 저장하기

    print(f"[완료] 공시 {len(collected)}개, 항목 {new_count}개 저장 → DB 전체 {total}개")


if __name__ == "__main__":
    main()
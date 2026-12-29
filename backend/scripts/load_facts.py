"""
비실적 공시(배당 결정) 핵심 수치 적재 스크립트

공시 원문 표에서 1주당 배당금·배당 총액·기준일 등을 꺼내 disclosure_facts에 저장한다.
파싱(parse_dividend)은 인터넷·DB 없이 테스트할 수 있게 표만 받아서 계산한다.

실행: python -m scripts.load_facts  (backend/ 폴더에서)
"""

from decimal import Decimal

from scripts.explore_numbers import to_number  # 쉼표 제거, '-' → None (실적 때 만든 함수 재사용)


# ── 상수 ─────────────────────────────────────────────
# 배당 총액(원) → 억원으로 바꿀 때 나누는 수 (1억 = 100,000,000원)
WON_PER_EOK = Decimal("100000000")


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
    """줄의 마지막 칸 숫자. 줄이 없거나 원문이 '-'·빈칸이면 None"""
    if row is None:
        return None
    return to_number(row[-1])


def cell_text(row: list[str] | None) -> str | None:
    """줄의 마지막 칸 글자. 줄이 없거나 원문이 '-'·빈칸이면 None"""
    if row is None:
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
"""
공시 서비스 (데이터를 만드는 곳)

API가 "이 종목 공시 줘"라고 부르면 DB에서 꺼내 응답 모양으로 돌려준다.
- FastAPI는 여기서 쓰지 않는다 (주소·상태코드는 api가 담당)
- 찾는 대상이 없으면 None을 돌려주고, 404로 바꾸는 건 api가 한다
- 무거운 일(파싱·LLM 요약)은 수집할 때 끝내두고, 여기서는 DB에서 꺼내기만 한다
"""

from datetime import date, timedelta

from psycopg.rows import dict_row

from app.db import get_connection
from app.schemas import DISCLOSURE_TYPE_EN_TO_KO, DISCLOSURE_TYPE_KO_TO_EN

# ── 설정 ─────────────────────────────────────────────
# type을 안 보내면 v1에서 다루는 종류만 (지분변동 등 '기타'는 기본 화면에서 뺌)
V1_TYPES = ("실적", "회사계획", "주주환원")

# DEFAULT_DAYS(최근 90일) 삭제: 목록이 무한 스크롤이라 기간 제한 없이 offset으로 넘긴다

# DART 공시 뷰어 주소. rcept_no만 붙이면 원문 화면으로 바로 간다
DART_VIEWER_URL = "https://dart.fss.or.kr/dsaf001/main.do?rcpNo="

DISCLAIMER = "투자 권유가 아니며, 판단의 근거는 원문 공시를 확인하세요."

# 한글 period(DB에 저장된 값) → 응답에 쓸 영어 키
PERIOD_KEYS = {
    "당기": "current",
    "전기": "previous",
    "전기대비": "previous_change_pct",
    "전년동기": "year_ago",
    "전년동기대비": "year_ago_change_pct",
}

# 목록 수치 칩에 쓸 항목: DB 항목 이름 → 칩 이름 (적힌 순서 = 화면 칩 순서)
HIGHLIGHT_LABELS = {
    "매출액": "매출",
    "영업이익": "영업이익",
}

# 배당 결정 공시의 목록 칩: disclosure_facts 항목 이름 → 칩 이름 (적힌 순서 = 화면 칩 순서)
# #67 약속(Highlight): 실적이 아닌 공시는 1주당 배당금·시가배당률 → value + unit
DIVIDEND_HIGHLIGHT_LABELS = {
    "1주당 배당금": "주당 배당",
    "시가배당률": "시가배당률",
}

# 정정신고가 나온 원본(rm에 '정')과 철회된 공시(rm에 '철')는 목록에서 뺀다
# rm이 NULL(칸을 추가한 뒤 아직 다시 수집 안 함)이면 빈 글자로 보고 통과시킨다
# %%: psycopg는 %s를 값 자리로 읽어서, LIKE의 진짜 % 글자는 두 번 쓴다
HIDE_SUPERSEDED = (
    "AND COALESCE(d.rm, '') NOT LIKE '%%정%%' "
    "AND COALESCE(d.rm, '') NOT LIKE '%%철%%' "
)

# 젤리 추천 질문: 공시 종류 → 질문 ({corp}에 회사 이름이 들어감)
# 질문만 봐도 어느 회사인지 알도록 회사 이름을 넣는다 (S-04는 화면 문맥을 넘기지 않음)
AI_PROMPTS = {
    "실적": "{corp} 이번 실적, 쉽게 설명해 줘",
    "회사계획": "{corp} 이번 계획, 무슨 뜻이야?",
}

# 주주환원은 종류가 하나라서 공시 이름으로 한 번 더 나눈다
DIVIDEND_PROMPT = "{corp} 이번 배당, 나도 받을 수 있어?"
TREASURY_PROMPT = "{corp} 이번 자사주 결정, 주주한테 무슨 뜻이야?"
DEFAULT_PROMPT = "{corp} 이번 공시, 쉽게 설명해 줘"      # 그 밖 (기타, 이름으로 못 나눈 주주환원)

# 핵심 숫자(metric) 카드의 작은 설명. 없는 항목은 None
# 1주당 배당금은 보통주 줄에서 꺼내므로 '보통주 기준' (배당 총액의 구분·종류는 key_facts에 따로 있음)
METRIC_SUB_LABELS = {"1주당 배당금": "보통주 기준"}


# ── SQL ──────────────────────────────────────────────
# 값은 전부 %s로 따로 넘긴다 (글자에 직접 붙이지 않음 → SQL 인젝션 방지)
CORP_SQL = "SELECT corp_code, corp_name FROM corps WHERE stock_code = %s;"

DETAIL_SQL = (
    "SELECT d.rcept_no, d.rcept_dt, d.report_nm, d.type, c.corp_name, c.stock_code "
    "FROM disclosures d "
    "JOIN corps c ON d.corp_code = c.corp_code "   # 회사명은 corps에만 있어서 JOIN
    "WHERE d.rcept_no = %s;"
)

NUMBERS_SQL = (
    "SELECT item, scope, period, value, unit "
    "FROM disclosure_numbers "
    "WHERE rcept_no = %s "
    "ORDER BY id;"                                  # 저장 순서 = 원문 표 순서
)

# 실적이 아닌 공시의 핵심 숫자·일정 (load_facts가 저장, 추가 순서 = 화면 순서)
FACTS_SQL = (
    "SELECT kind, label, value_num, value_text, unit "
    "FROM disclosure_facts "
    "WHERE rcept_no = %s "
    "ORDER BY sort_order;"
)

# 여러 공시의 '최신' 요약을 한 번에 (공시마다 created_at이 가장 늦은 한 줄)
# 공시 20개를 20번 조회하지 않고 ANY로 1번에 → N+1 문제 방지
LATEST_SUMMARY_SQL = (
    "SELECT DISTINCT ON (rcept_no) "
    "rcept_no, short_summary, summary, evidence, model, prompt_version, created_at "
    "FROM summaries "
    "WHERE rcept_no = ANY(%s) "
    "ORDER BY rcept_no, created_at DESC;"
)

# 지원 종목 전체의 최근 공시 (홈·소식 화면용)
# 회사명·종목코드는 corps에만 있어서 JOIN. 순서는 get_disclosures와 같은 규칙 (최신순, 같은 날이면 나중 접수가 위)
# 정정된 원본·철회 공시는 빼고, 기간 제한 없이 offset으로 다음 페이지 (무한 스크롤)
RECENT_SQL = (
    "SELECT d.rcept_no, d.rcept_dt, d.report_nm, d.type, c.corp_name, c.stock_code "
    "FROM disclosures d "
    "JOIN corps c ON d.corp_code = c.corp_code "
    "WHERE d.type = ANY(%s) "
    + HIDE_SUPERSEDED +
    "ORDER BY d.rcept_dt DESC, d.rcept_no DESC "
    "LIMIT %s OFFSET %s;"                                                             # OFFSET
)

# 이번 주 공시 수 (홈의 '이번 주 n건' 칩)
# 목록은 limit개만 가져오니까 개수는 따로 센다. 회사 정보가 필요 없어서 JOIN 없이
# 목록과 같은 기준으로 세야 해서 정정된 원본·철회 공시는 똑같이 뺀다 
WEEK_COUNT_SQL = (
    "SELECT COUNT(*) AS n "
    "FROM disclosures d "
    "WHERE d.type = ANY(%s) AND d.rcept_dt >= %s "                                    # 7일 조건 그대로
    + HIDE_SUPERSEDED +  
    ";"
)

# 목록 공시들의 수치 칩 재료를 한 번에 (공시 20개를 20번 조회하지 않음 → N+1 방지)
# 칩은 이번 분기(당해실적) 금액(당기)과 작년 같은 분기 대비 증감률(전년동기대비)만 쓴다
HIGHLIGHT_SQL = (
    "SELECT rcept_no, item, period, value "
    "FROM disclosure_numbers "
    "WHERE rcept_no = ANY(%s) AND item = ANY(%s) "
    "AND scope = %s AND period = ANY(%s);"
)

# 목록 공시들의 배당 칩 재료를 한 번에 (칩 항목만: DIVIDEND_HIGHLIGHT_LABELS)
DIVIDEND_HIGHLIGHT_SQL = (
    "SELECT rcept_no, label, value_num, unit "
    "FROM disclosure_facts "
    "WHERE rcept_no = ANY(%s) AND label = ANY(%s);"
)


# ── 작은 도우미들 ─────────────────────────────────────
def get_latest_summaries(cur, rcept_nos: list[str]) -> dict[str, dict]:
    """여러 공시의 최신 요약을 {접수번호: 요약 줄}로 돌려준다. 요약 없는 공시는 빠진다.

    커서를 받는 이유: 목록·상세 함수가 이미 연 연결을 같이 써서 연결을 또 열지 않으려고
    """
    if not rcept_nos:
        return {}  # 공시가 0건이면 쿼리하지 않음

    cur.execute(LATEST_SUMMARY_SQL, (rcept_nos,))  # 리스트 통째로 %s 한 칸에 → ANY(...)
    return {row["rcept_no"]: row for row in cur.fetchall()}


def split_facts(rows: list[dict]) -> tuple[list[dict], list[dict]]:
    """disclosure_facts 줄들(sort_order 순) → (key_metrics, key_facts)

    - metric: 숫자 그대로 + 단위 따로 (표기는 FE formatMetricValue)
    - fact: 글자. 숫자로 저장된 항목(시가배당률)은 숫자 + 단위를 붙인다 (1.7 + % → '1.7%')
    """
    metrics = []
    facts = []
    for row in rows:
        if row["kind"] == "metric":
            metrics.append({
                "label": row["label"],
                "value": row["value_num"],
                "unit": row["unit"],
                "sub_label": METRIC_SUB_LABELS.get(row["label"]),   # 없으면 None
            })
        else:
            if row["value_text"] is not None:
                value = row["value_text"]
            else:
                value = f"{row['value_num']}{row['unit'] or ''}"
            facts.append({"label": row["label"], "value": value})
    return metrics, facts


def group_numbers(rows: list[dict]) -> list[dict]:
    """DB의 긴 모양(숫자 하나당 한 줄)을 원문 표 모양(항목·구분당 한 줄)으로 묶는다.

    [{item, scope, period, value, unit}, ...] 50줄
     → [{item, scope, unit, current, previous, previous_change_pct, year_ago, year_ago_change_pct}, ...] 10줄
    unit이 '억원'인 이유: 저장할 때(load_numbers) 이미 돈을 전부 억원으로 바꿔뒀기 때문
    """
    grouped = {}  # (item, scope) → 한 줄
    for r in rows:
        key = (r["item"], r["scope"])
        if key not in grouped:
            grouped[key] = {"item": r["item"], "scope": r["scope"], "unit": "억원"}

        # DB의 한글 period를 응답용 영어 키로 바꾼다 (당기 → current)
        column = PERIOD_KEYS[r['period']]
        grouped[key][column] = r["value"]

    return list(grouped.values())


def build_highlights(rows: list[dict]) -> dict[str, list[dict]]:
    """DB 숫자 줄들을 공시별 수치 칩 목록으로 묶는다. DB 없이 테스트할 수 있게 계산만 한다.

    [{rcept_no, item, period, value}, ...]
     → {rcept_no: [{label, amount_eok, change_pct}, ...]}
    - 칩 순서는 HIGHLIGHT_LABELS 순서 (매출 → 영업이익)
    - 금액도 증감률도 없는 칩은 보여 줄 게 없어서 뺀다
    """
    # 1. 공시별 → 항목별로 칩을 모은다: {rcept_no: {item: 칩}}  (rows는 한 번만 순회)
    chips_by_rcept = {}
    for r in rows:
        # setdefault: 키가 없으면 기본값을 넣고, 있으면 있는 값을 돌려준다 (돌려준 값은 안에 든 그 딕셔너리)
        chips = chips_by_rcept.setdefault(r["rcept_no"], {})
        chip = chips.setdefault(
            r["item"], {"label": HIGHLIGHT_LABELS[r["item"]], "amount_eok": None, "change_pct": None}
        )

        if r["period"] == "당기":
            chip["amount_eok"] = r["value"]
        elif r["period"] == "전년동기대비":
            chip["change_pct"] = r["value"]

    # 2. 공시마다 정한 순서(매출 → 영업이익)로 꺼내고, 숫자가 없는 칩은 뺀다
    result = {}  # rcept_no → [칩, 칩]
    for rcept_no, chips in chips_by_rcept.items():
        ordered = [
            chips[item]
            for item in HIGHLIGHT_LABELS
            if item in chips
            and not (chips[item]["amount_eok"] is None and chips[item]["change_pct"] is None)
        ]
        if ordered:  # 칩이 하나도 안 남은 공시는 결과에서 뺀다
            result[rcept_no] = ordered

    return result


def build_dividend_highlights(rows: list[dict]) -> dict[str, list[dict]]:
    """disclosure_facts 줄들을 공시별 배당 칩 목록으로 묶는다. DB 없이 테스트할 수 있게 계산만 한다.

    [{rcept_no, label, value_num, unit}, ...] → {rcept_no: [{label, value, unit}, ...]}
    - 칩 순서는 DIVIDEND_HIGHLIGHT_LABELS 순서 (주당 배당 → 시가배당률)
    - 칩이 아닌 항목(배당 총액 등)은 무시, 칩이 하나도 없는 공시는 결과에서 뺀다
    - 값(value_num)이나 단위(unit)가 없는 칩도 뺀다
    """
    # 1. 공시별 → 항목별로 모은다: {rcept_no: {원래 label: 칩}}
    chips_by_rcept = {}
    for r in rows:
        if r["label"] not in DIVIDEND_HIGHLIGHT_LABELS:
            continue   # 칩이 아닌 항목
        if r["value_num"] is None or not r["unit"]:
            continue   # 값이나 단위가 없으면 칩을 만들지 않는다 (FE에 '주당 배당 -' 칩 방지)
        chips = chips_by_rcept.setdefault(r["rcept_no"], {})
        chips[r["label"]] = {
            "label": DIVIDEND_HIGHLIGHT_LABELS[r["label"]],
            "value": r["value_num"],
            "unit": r["unit"],
        }

    # 2. 공시마다 정한 순서로 꺼낸다
    result = {}
    for rcept_no, chips in chips_by_rcept.items():
        result[rcept_no] = [chips[label] for label in DIVIDEND_HIGHLIGHT_LABELS if label in chips]
    return result


def get_highlights(cur, rcept_nos: list[str]) -> dict[str, list[dict]]:
    """여러 공시의 수치 칩을 {접수번호: 칩 목록}으로. 실적은 매출·영업이익, 배당 결정은 주당 배당·시가배당률

    칩이 없는 공시는 빠진다. 한 공시는 두 테이블 중 한 곳에만 있어서 그냥 합친다
    """
    if not rcept_nos:
        return {}  # 공시가 0건이면 쿼리하지 않음

    cur.execute(HIGHLIGHT_SQL, (rcept_nos, list(HIGHLIGHT_LABELS), "당해실적", ["당기", "전년동기대비"]))
    earnings = build_highlights(cur.fetchall())

    cur.execute(DIVIDEND_HIGHLIGHT_SQL, (rcept_nos, list(DIVIDEND_HIGHLIGHT_LABELS)))
    dividends = build_dividend_highlights(cur.fetchall())

    return {**earnings, **dividends}


def is_correction_title(report_nm: str) -> bool:
    """제목에 [기재정정]이 있으면 True. 첨부 서류만 고친 [첨부정정]은 내용이 같아서 뺀다"""
    return "[기재정정]" in report_nm


def build_ai_prompt(corp_name: str, type_ko: str, report_nm: str) -> str:
    """공시 종류·이름에 맞는 젤리 추천 질문에 회사 이름을 넣어 돌려준다 (질문만 봐도 어느 회사인지 알게)"""
    # 1. 주주환원이면 이름으로 한 번 더 나눈다
    if type_ko == "주주환원":
        if "배당" in report_nm:
            template = DIVIDEND_PROMPT
        elif "자기주식" in report_nm:
            template = TREASURY_PROMPT
        else:
            template = DEFAULT_PROMPT
    # 2. 나머지는 종류로 고른다 (없는 종류면 기본 질문)
    else:
        template = AI_PROMPTS.get(type_ko, DEFAULT_PROMPT)

    # 3. 회사 이름 채우기
    return template.format(corp=corp_name)


def summary_fields(summary_row: dict | None) -> dict:
    """상세 응답에 넣을 요약 관련 칸들. 요약이 없으면 비어 있는 기본값.

    if summary_row를 칸마다 반복하지 않으려고 한 곳에 모음
    headline도 요약에서 나오는 칸이라 여기서 같이 만든다 (목록의 한 줄 요약과 같은 문장)
    """
    if summary_row is None:
        return {"headline": None, "summary": None, "evidence": [], "summary_info": None}

    return {
        "headline": summary_row["short_summary"],   # 상세 맨 위 결론 한 줄 = 목록 한 줄 요약
        "summary": summary_row["summary"],
        "evidence": summary_row["evidence"],  # JSONB → psycopg가 파이썬 리스트로 바꿔줌
        # 이 요약을 언제·어떤 모델·어떤 프롬프트로 만들었는지 (추적·비교용)
        "summary_info": {
            "model": summary_row["model"],
            "prompt_version": summary_row["prompt_version"],
            "created_at": summary_row["created_at"],
        },
    }


# ── 목록 ──────────────────────────────────────────────
def get_disclosures(
    stock_code: str,
    type: str | None = None,       # 쿼리 이름이 ?type= 이라 그대로 씀 (함수 안에서 내장 type()은 안 씀)
    start: date | None = None,
    end: date | None = None,
    limit: int = 20,
    offset: int = 0,
) -> dict | None:
    """종목코드로 공시 목록을 DB에서 꺼낸다. 회사가 없으면 None."""

    with get_connection() as conn:
        with conn.cursor(row_factory=dict_row) as cur:

            # 1. 회사 찾기
            cur.execute(CORP_SQL, (stock_code,))
            corp = cur.fetchone()
            if corp is None:
                return None  # 없는 종목 → 404

            # 2. 공시 목록: type을 보냈는지에 따라 조건이 달라서 조립
            #    (조건 글자는 코드가 정한 것만, 사용자 값은 전부 params로 → 안전)
            conditions = ["corp_code = %s"]
            params = [corp["corp_code"]]

            if start is not None:
                conditions.append("rcept_dt >= %s")
                params.append(start)

            if end is not None:
                conditions.append("rcept_dt <= %s")
                params.append(end)

            if type is None:
                conditions.append("type = ANY(%s)")
                params.append(list(V1_TYPES))
            else:
                conditions.append("type = %s")
                params.append(DISCLOSURE_TYPE_EN_TO_KO[type])

            cur.execute(
                "SELECT rcept_no, rcept_dt, report_nm, type "
                "FROM disclosures d "                          # 별명 d
                "WHERE " + " AND ".join(conditions) + " "
                + HIDE_SUPERSEDED +                             # 정정 원본·철회 빼기
                "ORDER BY rcept_dt DESC, rcept_no DESC "   # 최신순 (같은 날이면 나중 접수가 위)
                "LIMIT %s OFFSET %s;",
                params + [limit + 1, offset],
            )
            rows = cur.fetchall()

            # limit+1개를 가져와서 넘치면 '더 있다' (최근 공시와 같은 방식)
            has_more = len(rows) > limit
            rows = rows[:limit]

            # 3. 목록 공시들의 최신 요약을 한 번에
            summaries = get_latest_summaries(cur, [row["rcept_no"] for row in rows])
            highlights = get_highlights(cur, [row["rcept_no"] for row in rows])

    # 4. 응답 모양 (목록에는 짧은 요약만, 아직 요약 안 한 공시는 None)
    disclosures = []
    for row in rows:
        summary_row = summaries.get(row["rcept_no"])
        disclosures.append({
            **row,                                                            # rcept_no, rcept_dt, report_nm, type
            "type": DISCLOSURE_TYPE_KO_TO_EN[row["type"]],                    # DB 한글 → API 영어
            "summary": summary_row["short_summary"] if summary_row else None,
            "dart_url": DART_VIEWER_URL + row["rcept_no"],
            "highlights": highlights.get(row["rcept_no"], []),   # 실적이 아니면 빈 목록
            "is_correction": is_correction_title(row["report_nm"]),
        })

    return {
        "stock_code": stock_code,
        "corp_name": corp["corp_name"],
        "disclosures": disclosures,  # 0건이어도 빈 리스트 → 200 (회사는 있으니까)
        "has_more": has_more,
    }


def get_recent_disclosures(limit: int = 5, type: str | None = None, offset: int = 0) -> dict: 
    """지원 종목 전체의 최근 공시와 이번 주 건수. 홈·소식 화면용 (정정된 원본·철회 공시는 뺌)""" 

    # type이 하나여도 리스트로 감싸서, SQL을 = ANY(%s) 하나로 쓴다
    types = list(V1_TYPES) if type is None else [DISCLOSURE_TYPE_EN_TO_KO[type]]

    week_since = date.today() - timedelta(days=7)   # 최근 7일 ('이번 주 n건') since(90일) 삭제

    with get_connection() as conn:
        with conn.cursor(row_factory=dict_row) as cur:
            # limit+1개를 가져와서, 넘치면 '더 있다'로 판단 (전체 개수를 따로 세지 않아도 됨)
            cur.execute(RECENT_SQL, (types, limit + 1, offset))   # ① 1개 더 since 빼고 offset
            rows = cur.fetchall()

            has_more = len(rows) > limit   # ② limit보다 많이 왔으면 뒤에 더 있음
            rows = rows[:limit]            #    응답에는 limit개만 (여분 1개는 버림)

            cur.execute(WEEK_COUNT_SQL, (types, week_since))
            week_count = cur.fetchone()["n"]

            # 자른 뒤에 요약을 조회 → 버린 1개의 요약은 조회하지 않음
            summaries = get_latest_summaries(cur, [row["rcept_no"] for row in rows])
            highlights = get_highlights(cur, [row["rcept_no"] for row in rows])

    # 응답 모양: 줄마다 짧은 요약과 DART 링크를 붙인다 (요약이 아직 없으면 None)
    disclosures = []
    for row in rows:
        summary_row = summaries.get(row["rcept_no"])
        disclosures.append({
            **row,
            "type": DISCLOSURE_TYPE_KO_TO_EN[row["type"]],                    # DB 한글 → API 영어
            "summary": summary_row["short_summary"] if summary_row else None,
            "dart_url": DART_VIEWER_URL + row["rcept_no"],
            "highlights": highlights.get(row["rcept_no"], []),   # 실적이 아니면 빈 목록
            "is_correction": is_correction_title(row["report_nm"]),
        })

    return {"week_count": week_count, "disclosures": disclosures, "has_more": has_more}


# ── 상세 ──────────────────────────────────────────────
def get_disclosure(rcept_no: str) -> dict | None:
    """접수번호로 공시 하나의 상세를 DB에서 꺼낸다. 없으면 None."""

    with get_connection() as conn:
        with conn.cursor(row_factory=dict_row) as cur:

            # 1. 공시 + 회사명
            cur.execute(DETAIL_SQL, (rcept_no,))
            row = cur.fetchone()
            if row is None:
                return None  # 없는 접수번호 → 404 (return으로 with를 나가도 연결은 닫힘)

            # 2. 파싱 숫자 (실적이 아닌 공시는 빈 리스트)
            cur.execute(NUMBERS_SQL, (rcept_no,))
            number_rows = cur.fetchall()

            # 3. 최신 요약 (목록과 같은 함수를 1개짜리 리스트로 재사용)
            summary_row = get_latest_summaries(cur, [rcept_no]).get(rcept_no)

            # 4. 핵심 숫자·일정 (실적 공시나 아직 안 모은 공시는 빈 리스트)
            cur.execute(FACTS_SQL, (rcept_no,))
            key_metrics, key_facts = split_facts(cur.fetchall())

    return {
        **row,                                   # rcept_no, rcept_dt, report_nm, type, corp_name
        "type": DISCLOSURE_TYPE_KO_TO_EN[row["type"]],                    # DB 한글 → API 영어
        "numbers": group_numbers(number_rows),   # 원문 표처럼 10줄 (돈은 억원)
        "key_metrics": key_metrics,              # 배당 결정 등: KPI 카드 숫자 (표기는 FE)
        "key_facts": key_facts,                  # 배당 결정 등: 일정·조건
        **summary_fields(summary_row),           # summary, evidence, summary_info
        "dart_url": DART_VIEWER_URL + row["rcept_no"],
        "disclaimer": DISCLAIMER,
        "is_correction": is_correction_title(row["report_nm"]),
        "ai_prompt": build_ai_prompt(row["corp_name"], row["type"], row["report_nm"]),
    }
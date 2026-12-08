"""
/ask 에이전트 도구 모음

LLM이 질문을 보고 도구를 골라 부르고, 도구는 DB에서 사실만 꺼내 돌려준다.
고정 규칙(상태 정하기, 정정 전 원본 숨기기)은 도구 코드가 맡고, 판단(어떤 도구·어떤 공시)은 LLM이 맡는다.

도구는 항상 {"status": ..., <목록>: [...]} 같은 모양으로 돌려준다 (목록이 비어도 칸은 남긴다).
"""

from app.services.disclosure_service import get_disclosures
from app.services.stock_service import search_stocks

# list_disclosures가 LLM에게 넘길 칸 (목록에서 "고르는 데 필요한 것만")
# dart_url·highlights·has_more는 화면용이라 뺀다. 자세한 숫자는 get_disclosure_detail의 일
LIST_FIELDS = ("rcept_no", "rcept_dt", "report_nm", "type", "summary", "is_correction")


# ── 도구 1: 회사 찾기 ─────────────────────────────────
def find_company(name: str) -> dict:
    """회사 이름(일부도 가능)으로 지원 종목을 찾는다.
    질문에 회사가 나오면 다른 도구보다 먼저 불러서 종목코드를 얻는다.

    Args:
        name: 회사 이름만 넣는다. "실적", "배당" 같은 다른 말은 뺀다.
            예) "삼성 이번 실적 어때?" → "삼성"

    Returns:
        {"status": ..., "companies": [{"stock_code": "005930", "corp_name": "삼성전자"}]}
        - found: 1개 → stock_code로 다음 도구를 부른다
        - not_found: 0개 → 지원하지 않는 회사라고 알린다. 비슷한 회사를 짐작하지 않는다
        - ambiguous: 2개 이상 → 목록을 보여 주고 사용자에게 고르게 한다. 혼자 고르지 않는다
    """
    # 앞뒤 공백 정리. 비어 있으면 '%%'로 전체가 검색되므로 DB에 가지 않는다
    name = name.strip()
    if not name:
        return {"status": "not_found", "companies": []}

    companies = search_stocks(name)

    # 개수로 정해지는 상태는 LLM이 아니라 코드가 정한다
    if len(companies) == 0:
        status = "not_found"
    elif len(companies) == 1:
        status = "found"
    else:
        status = "ambiguous"

    return {"status": status, "companies": companies}


# ── 도구 2: 공시 목록 ─────────────────────────────────
def list_disclosures(stock_code: str, type: str | None = None, limit: int = 5) -> dict:
    """종목의 최근 공시 목록을 최신순으로 가져온다. 정정 전 원본·철회 공시는 빠져 있다.
    find_company로 종목코드를 얻은 뒤 불러서, 질문에 맞는 공시의 rcept_no를 고른다.

    Args:
        stock_code: find_company가 돌려준 종목코드. 예) "005930"
        type: 공시 종류. 실적 질문이면 "earnings", 배당·자사주면 "shareholder_return",
            회사 계획(투자·계약)이면 "plan". 모르겠으면 넣지 않는다(전체)
        limit: 가져올 개수. 보통은 그대로 둔다

    Returns:
        {"status": ..., "disclosures": [{"rcept_no", "rcept_dt", "report_nm", "type", "summary", "is_correction"}]}
        - found: 종목이 있음. 공시가 0개면 disclosures는 빈 목록 → 해당 공시가 없다고 알린다
        - not_found: 종목코드가 없음 → find_company부터 다시 부른다
        - is_correction이 true면 정정된 공시라서, 답할 때 "정정 공시 기준"이라고 밝힌다
    """
    # 정정 전 원본 숨기기는 서비스(get_disclosures)가 이미 해 준다
    result = get_disclosures(stock_code, type=type, limit=limit)

    # 없는 종목 → 서비스가 None을 준다. 모양은 그대로, 목록만 비워서 돌려준다
    if result is None:
        return {"status": "not_found", "disclosures": []}

    # 공시마다 LIST_FIELDS 칸만 남긴 새 dict (토큰 아끼기)
    disclosures = []
    for row in result["disclosures"]:
        disclosures.append({key: row[key] for key in LIST_FIELDS})

    return {"status": "found", "disclosures": disclosures}
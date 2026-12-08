from app.services.stock_service import search_stocks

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

    name = name.strip()

    if not name:
        return {"status": "not_found", "companies": []}

    companies = search_stocks(name)

    if len(companies) == 0:
        status = "not_found"
    elif len(companies) == 1:
        status = "found"
    else:
        status = "ambiguous"
    
    return {"status": status, "companies": companies}
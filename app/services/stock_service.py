"""
종목 서비스 (지원 종목 목록을 만드는 곳)

corps에는 상장사가 4,000곳 넘게 있지만, 화면에 보여 줄 건 공시를 모으고 있는 종목뿐이다.
"""

from psycopg.rows import dict_row

from app.db import get_connection

# ── SQL ──────────────────────────────────────────────
# TODO: STOCKS_SQL
#   corps와 disclosures를 corp_code로 이어 붙여서(JOIN)
#   공시가 하나라도 있는 회사의 stock_code, corp_name을
#   같은 회사가 여러 번 나오지 않게(DISTINCT)
#   종목코드 순으로
STOCKS_SQL = (
    "SELECT DISTINCT stock_code, corp_name "
    "FROM disclosures d "
    "JOIN corps c ON d.corp_code = c.corp_code "
    "ORDER BY c.stock_code;"
)


def get_stocks() -> dict:
    """공시를 모으고 있는 종목 목록. 응답 모양: {"stocks": [{stock_code, corp_name}, ...]}"""
    # TODO: DB 연결 열고, 커서는 dict_row로 (disclosure_service의 get_disclosures처럼)
    # TODO: STOCKS_SQL 실행해서 전부 꺼내기
    # TODO: {"stocks": 꺼낸 줄들} 돌려주기
    with get_connection() as conn:
        with conn.cursor(row_factory=dict_row) as cur:
            cur.execute(STOCKS_SQL)
            rows = cur.fetchall()

            return {"stocks": rows}

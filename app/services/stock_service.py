"""
종목 서비스 (지원 종목 목록을 만드는 곳)

corps에는 상장사가 4,000곳 넘게 있지만, 화면에 보여 줄 건 공시를 모으고 있는 종목뿐이다.
"""

from psycopg.rows import dict_row

from app.db import get_connection

# ── SQL ──────────────────────────────────────────────
# 공시가 하나라도 있는 회사만 (corps와 JOIN하면 공시 없는 회사는 빠진다)
# 공시 수만큼 같은 회사가 여러 줄 나와서 DISTINCT로 한 줄씩
STOCKS_SQL = (
    "SELECT DISTINCT c.stock_code, c.corp_name "
    "FROM disclosures d "
    "JOIN corps c ON d.corp_code = c.corp_code "
    "ORDER BY c.stock_code;"
)


def get_stocks() -> dict:
    """공시를 모으고 있는 종목 목록 (종목코드 순). 0개여도 빈 목록이라 None을 돌려주지 않는다"""
    with get_connection() as conn:
        with conn.cursor(row_factory=dict_row) as cur:
            cur.execute(STOCKS_SQL)
            rows = cur.fetchall()

    return {"stocks": rows}
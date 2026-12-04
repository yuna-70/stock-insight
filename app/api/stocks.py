"""
종목 API (주소를 담당하는 곳)
"""

from fastapi import APIRouter

from app.schemas import StockList
from app.services.stock_service import get_stocks

router = APIRouter(tags=["stocks"])


@router.get("/stocks", response_model=StockList)
def read_stocks():
    """공시를 모으고 있는 종목 목록 (종목코드 순)"""
    result = get_stocks()   # 종목이 0개여도 빈 목록이라 404 처리가 없다
    return result
"""
공시 API (주소를 담당하는 곳)

요청을 받아서 → 서비스에 일을 맡기고 → 결과를 응답으로 돌려준다.
서비스가 None을 주면 "찾는 대상이 없음"이라 404로 바꾼다.
"""

from datetime import date

from fastapi import APIRouter, HTTPException, Query

from app.schemas import DisclosureDetail, DisclosureList, DisclosureType, RecentDisclosureList
from app.services.disclosure_service import get_disclosure, get_disclosures, get_recent_disclosures

router = APIRouter(tags=["disclosures"])


@router.get("/stocks/{stock_code}/disclosures", response_model=DisclosureList)
def read_disclosures(
    stock_code: str,
    type: DisclosureType | None = None,   # earnings·plan·shareholder_return·other 말고는 FastAPI가 422
    start: date | None = None,            # 2026-08-01 형식. 잘못 보내면 FastAPI가 자동으로 422
    end: date | None = None,
    limit: int = Query(default=20, ge=1, le=20),   # 한 번에 몇 개 (1~20). 범위 밖이면 FastAPI가 422
    offset: int = Query(default=0, ge=0),          # 앞에서 몇 개 건너뛸지 (더보기: 0 → 20 → 40)
):
    """종목코드로 공시 목록을 돌려준다. type을 안 보내면 v1 종류, 최신순으로 limit개씩"""
    result = get_disclosures(stock_code, type=type, start=start, end=end, limit=limit, offset=offset)

    if result is None:
        raise HTTPException(status_code=404, detail="종목을 찾을 수 없습니다.")

    return result


# /disclosures/{rcept_no} 보다 위에 둔다.
# FastAPI는 주소를 위에서부터 맞춰 보는데, 아래에 두면 'recent'를 접수번호로 읽어서 404가 난다
@router.get("/disclosures/recent", response_model=RecentDisclosureList)
def read_recent_disclosures(
    limit: int = Query(default=5, ge=1, le=20),   # 한 번에 몇 개 (1~20). 21이면 FastAPI가 422
    type: DisclosureType | None = None,           # 안 보내면 v1 종류 전부
    offset: int = Query(default=0, ge=0),         # 앞에서 몇 개 건너뛸지 (홈 더보기 limit=3: 0 → 3 → 6)
):
    """지원 종목 전체의 최근 공시와 이번 주 건수 (홈·소식 화면용)

    정정신고가 나온 원본과 철회된 공시는 빼고, 기간 제한 없이 최신순으로 limit개씩
    """
    result = get_recent_disclosures(limit, type, offset=offset)   # 0건이어도 빈 목록이라 404 처리가 없다
    return result


@router.get("/disclosures/{rcept_no}", response_model=DisclosureDetail)
def read_disclosure(rcept_no: str):
    """접수번호로 공시 하나의 상세를 돌려준다"""
    result = get_disclosure(rcept_no)

    if result is None:
        raise HTTPException(status_code=404, detail="공시를 찾을 수 없습니다.")

    return result
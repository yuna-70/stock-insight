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
    type: DisclosureType | None = None,   # 실적·회사계획·주주환원·기타 말고는 FastAPI가 422
    start: date | None = None,            # 2026-08-01 형식. 잘못 보내면 FastAPI가 자동으로 422
    end: date | None = None,
):
    """종목코드로 공시 목록을 돌려준다. type·start·end를 안 보내면 v1 종류, 최근 3개월"""
    result = get_disclosures(stock_code, type, start, end)

    if result is None:
        raise HTTPException(status_code=404, detail="종목을 찾을 수 없습니다.")

    return result


# /disclosures/{rcept_no} 보다 위에 둔다.
# FastAPI는 주소를 위에서부터 맞춰 보는데, 아래에 두면 'recent'를 접수번호로 읽어서 404가 난다
@router.get("/disclosures/recent", response_model=RecentDisclosureList)
def read_recent_disclosures(
    limit: int = Query(default=5, ge=1, le=20),   # 1~20만. 21이면 FastAPI가 422
    type: DisclosureType | None = None,
):
    """지원 종목 전체의 최근 공시와 이번 주 건수 (홈 화면용)"""
    result = get_recent_disclosures(limit, type)   # 0건이어도 빈 목록이라 404 처리가 없다
    return result


@router.get("/disclosures/{rcept_no}", response_model=DisclosureDetail)
def read_disclosure(rcept_no: str):
    """접수번호로 공시 하나의 상세를 돌려준다"""
    result = get_disclosure(rcept_no)

    if result is None:
        raise HTTPException(status_code=404, detail="공시를 찾을 수 없습니다.")

    return result
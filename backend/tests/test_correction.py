"""
정정 공시 판단(is_correction_title) 테스트 (DB 없이)

정정 배지(is_correction)를 정하는 규칙만 따로 검사한다.
test_api.py는 서비스를 가짜로 바꿔서 이 판단을 실행하지 못한다

실행: pytest   (backend/ 폴더에서)
"""

from app.services.disclosure_service import is_correction_title


def test_correction_title():
    """제목 앞에 [기재정정]이 있으면 정정 공시 (내용을 고쳐서 다시 낸 공시)"""
    assert is_correction_title("[기재정정]연결재무제표기준영업(잠정)실적(공정공시)") is True


def test_normal_title():
    """정정 표시가 없는 보통 제목은 정정 공시가 아니다"""
    assert is_correction_title("연결재무제표기준영업(잠정)실적(공정공시)") is False


def test_attachment_correction_is_not_correction():
    """[첨부정정]은 첨부 서류만 고친 거라 내용은 같다 → 정정 배지를 붙이지 않는다"""
    assert is_correction_title("[첨부정정]연결재무제표기준영업(잠정)실적(공정공시)") is False
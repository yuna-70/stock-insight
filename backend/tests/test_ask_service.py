"""
ask_service 테스트

DB 없이 확인하려고 ask_service 안의 get_disclosure를 가짜로 바꿔 끼운다
(가짜는 "만든 곳" disclosure_service가 아니라 "쓰는 곳" ask_service에 끼운다)
"""

from datetime import date

from app.llm.ask_agent import AskDraft
from app.services import ask_service


def fake_get(rcept_no):
    """진짜 DB 대신: 아는 번호면 공시 1건, 모르는 번호면 None (get_disclosure와 같은 약속)"""
    if rcept_no == "20261029800099":
        return {
            "rcept_no": "20261029800099",
            "corp_name": "삼성전자",
            "report_nm": "[기재정정]연결재무제표기준영업(잠정)실적(공정공시)",
            "rcept_dt": date(2026, 10, 29),
            "numbers": [],
            "summary": "…",
        }
    return None


# ── build_sources ────────────────────────────────────
def test_build_sources_found(monkeypatch):
    """공시번호마다 회사명·제목·날짜를 채운 근거 카드를 만든다 (4칸만)"""
    monkeypatch.setattr(ask_service, "get_disclosure", fake_get)

    result= ask_service.build_sources(["20261029800099"])

    assert len(result) == 1
    assert result[0]["corp_name"] == "삼성전자"
    assert set(result[0].keys()) == {"rcept_no", "corp_name", "report_nm", "rcept_dt"}


def test_build_sources_skips_missing(monkeypatch):
    """DB에 없는 번호는 건너뛴다 (답 전체를 실패시키지 않는다)"""
    monkeypatch.setattr(ask_service, "get_disclosure", fake_get)

    result = ask_service.build_sources(["20261029800099", "99999999999999"])

    assert len(result) == 1


# ── build_response ───────────────────────────────────
def test_build_response(monkeypatch):
    """초안의 판단 칸은 그대로, 근거 번호는 근거 카드로, 면책 문구는 코드가 붙인다"""
    monkeypatch.setattr(ask_service, "get_disclosure", fake_get)
    draft = AskDraft(
        status="answered",
        answer="매출이 195조 2,500억원이에요.",
        source_rcept_nos=["20261029800099"],
        suggestions=["누적 실적은 어때?"],
    )

    result = ask_service.build_response(draft)

    assert result["status"] == "answered"
    assert result["answer"] == draft.answer
    assert result["sources"][0]["corp_name"] == "삼성전자"
    assert result["suggestions"] == ["누적 실적은 어때?"]
    assert result["disclaimer"] == ask_service.DISCLAIMER

"""
ask_service 테스트

DB 없이 확인하려고 ask_service 안의 get_disclosure를 가짜로 바꿔 끼운다
(가짜는 "만든 곳" disclosure_service가 아니라 "쓰는 곳" ask_service에 끼운다)
"""

import asyncio
from datetime import date
from types import SimpleNamespace

from pydantic_ai.exceptions import UnexpectedModelBehavior

from app.llm.ask_agent import AskDraft
from app.schemas import AskTurn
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


# ── build_prompt ─────────────────────────────────────
def test_build_prompt_question_only():
    """질문만 오면 질문이 들어가고, 공시 안내 줄은 없다 (가운데 젤리 버튼)"""
    prompt = ask_service.build_prompt("삼성 실적 어때?", [], None)

    assert "삼성 실적 어때?" in prompt
    assert "get_disclosure_detail" not in prompt


def test_build_prompt_with_rcept_no():
    """공시번호가 오면 그 공시를 먼저 보라는 안내가 들어간다 (S-03 질문 버튼)"""
    prompt = ask_service.build_prompt("이번 배당 나도 받을 수 있어?", [], "20261029800099")

    assert "20261029800099" in prompt


def test_build_prompt_keeps_recent_history():
    """이전 대화는 최근 MAX_HISTORY줄만 넣는다 (오래된 줄은 빠진다)"""
    # 0번~9번, 10줄짜리 대화
    history = [AskTurn(role="user", content=f"질문{i}") for i in range(10)]

    prompt = ask_service.build_prompt("그럼 배당은?", history, None)

    assert "질문0" not in prompt
    assert "질문9" in prompt


# ── ask (전체 흐름) ──────────────────────────────────
# 진짜 LLM 대신 가짜 에이전트를 ask_service 안의 ask_agent 자리에 끼운다
# ask는 async라서 asyncio.run으로 실행한다


class FakeAgent:
    """진짜 ask_agent 대신: 정해 둔 초안을 돌려주거나, 정해 둔 오류를 던진다"""

    def __init__(self, draft=None, error=None):
        self.draft = draft
        self.error = error

    async def run(self, prompt):
        if self.error is not None:
            raise self.error
        return SimpleNamespace(output=self.draft)


def test_ask_returns_response(monkeypatch):
    """에이전트가 초안을 주면 화면용 응답으로 완성해서 돌려준다"""
    monkeypatch.setattr(ask_service, "get_disclosure", fake_get)
    draft = AskDraft(status="answered", answer="매출이 195조 2,500억원이에요.",
                     source_rcept_nos=["20261029800099"], suggestions=[])
    monkeypatch.setattr(ask_service, "ask_agent", FakeAgent(draft=draft))

    result = asyncio.run(ask_service.ask("삼성 실적 어때?", [], None))

    assert result["status"] == "answered"
    assert result["sources"][0]["corp_name"] == "삼성전자"


def test_ask_safe_answer_on_failure(monkeypatch):
    """가드레일을 끝까지 못 지켜 에이전트가 실패하면 안전한 답(clarify, 근거 없음)을 준다"""
    monkeypatch.setattr(ask_service, "ask_agent", FakeAgent(error=UnexpectedModelBehavior("계속 위반")))

    result = asyncio.run(ask_service.ask("삼성 실적 어때?", [], None))

    assert result["status"] == "clarify"
    assert result["sources"] == []
    assert result["disclaimer"] == ask_service.DISCLAIMER

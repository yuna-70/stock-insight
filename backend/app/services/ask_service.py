"""
/ask 서비스 (S-04 젤리 채팅)

API(api/ask.py)와 에이전트(llm/ask_agent.py) 사이에서 일한다.
- 에이전트가 채운 초안(AskDraft)을 화면용 응답(AskResponse 모양 dict)으로 완성한다
- LLM은 근거 공시번호만 고르고, 회사명·제목·날짜는 여기서 DB로 채운다 (판단은 LLM, 사실은 코드)
"""

from app.llm.ask_agent import AskDraft
from app.schemas import AskTurn
from app.services.disclosure_service import DISCLAIMER, get_disclosure

# 이전 대화는 최근 6줄(3번 주고받기)만 보낸다 (토큰·시간 절약, 오래된 대화는 지금 질문에 덜 필요)
MAX_HISTORY = 6


# ── 에이전트에게 줄 글 ─────────────────────────────────
def build_prompt(question: str, history: list[AskTurn], rcept_no: str | None) -> str:
    """화면이 보낸 질문·이전 대화·공시번호를 에이전트에게 줄 글 하나로 엮는다

    공시 내용을 직접 넣지 않고 '이 공시를 먼저 보라'고만 알린다
    → LLM이 도구를 불러야 대화 기록에 남아서 가드레일(B·C)이 그대로 동작한다
    """
    parts = []

    if history:
        recent = history[-MAX_HISTORY:]
        lines = [f"{turn.role}: {turn.content}" for turn in recent]
        parts.append("이전 대화:\n" + "\n".join(lines))

    if rcept_no is not None:
        parts.append(f"(사용자는 공시 {rcept_no} 화면에서 물었다. 이 공시를 먼저 get_disclosure_detail로 본다)")

    parts.append(f"질문: {question}")

    return "\n\n".join(parts)


# ── 근거 카드 ──────────────────────────────────────────
def build_sources(rcept_nos: list[str]) -> list[dict]:
    """근거 공시번호 목록을 화면용 근거 카드 목록으로 (회사명·제목·날짜를 DB에서 채운다)

    DB에 없는 번호는 건너뛴다 (근거 카드 하나 때문에 답 전체를 실패시키지 않는다)
    """
    sources = []
    for rcept_no in rcept_nos:
        disclosure = get_disclosure(rcept_no)

        if disclosure is None:
            continue

        sources.append({
            "rcept_no": disclosure["rcept_no"],
            "corp_name": disclosure["corp_name"],
            "report_nm": disclosure["report_nm"],
            "rcept_dt": disclosure["rcept_dt"]
        })

    return sources


# ── 화면용 응답 ────────────────────────────────────────
def build_response(draft: AskDraft) -> dict:
    """에이전트 초안을 화면용 응답(AskResponse 모양)으로 완성한다

    판단 칸(status·answer·suggestions)은 그대로, 근거 번호는 근거 카드로 바꾸고, 면책 문구를 붙인다
    """
    return {
        "status": draft.status,
        "answer": draft.answer,
        "sources": build_sources(draft.source_rcept_nos),
        "suggestions": draft.suggestions,
        "disclaimer": DISCLAIMER,
    }

"""
/ask 서비스 (S-04 젤리 채팅)

API(api/ask.py)와 에이전트(llm/ask_agent.py) 사이에서 일한다.
- 에이전트가 채운 초안(AskDraft)을 화면용 응답(AskResponse 모양 dict)으로 완성한다
- LLM은 근거 공시번호만 고르고, 회사명·제목·날짜는 여기서 DB로 채운다 (판단은 LLM, 사실은 코드)
"""

from app.llm.ask_agent import AskDraft
from app.services.disclosure_service import DISCLAIMER, get_disclosure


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

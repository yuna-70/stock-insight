"""
/ask API (S-04 젤리 채팅의 입구)

화면이 보낸 질문(AskRequest)을 받아 서비스에 맡기고, 답(AskResponse)을 돌려준다.
요청 모양이 틀리면(빈 질문, 300자 넘음, 14자리가 아닌 공시번호) FastAPI가 서비스까지 가기 전에 422로 막는다.
"""

from fastapi import APIRouter

from app.schemas import AskRequest, AskResponse
from app.services.ask_service import ask

router = APIRouter(tags=["ask"])


@router.post("/ask", response_model=AskResponse)
async def ask_question(request: AskRequest):
    """쉬운 말 질문을 받아 에이전트가 공시를 찾아 근거와 함께 답한다. 사고팔기 판단은 하지 않는다"""
    return await ask(request.question, request.history, request.rcept_no)
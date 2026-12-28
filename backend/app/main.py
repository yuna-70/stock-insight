"""
FastAPI 시작점

앱을 만들고, 기능별 라우터를 연결한다.
실행: uvicorn app.main:app --reload  (backend/ 폴더에서)
확인: http://127.0.0.1:8000/docs
"""

import os

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.ask import router as ask_router
from app.api.disclosures import router as disclosures_router
from app.api.stocks import router as stocks_router

# ── 설정 ─────────────────────────────────────────
# db.py도 .env를 읽지만, import 순서에 기대지 않으려고 여기서도 직접 부른다
load_dotenv()

# 이 API를 불러도 되는 화면(프론트엔드) 주소. 여러 개면 .env에 쉼표로 이어 쓴다
# 띄어쓰기는 지우고, 쉼표가 남아서 생긴 빈 값은 뺀다
raw_origins = os.getenv("CORS_ORIGINS", "http://localhost:5173")
CORS_ORIGINS = [item.strip() for item in raw_origins.split(",") if item.strip()]

app = FastAPI(title="stock-insight")

# ── CORS ─────────────────────────────────────────
# 화면(5173)과 API(8000)는 포트가 달라서 브라우저가 다른 출처로 본다
# → 명단에 있는 주소에만 응답을 읽어도 된다고 헤더로 알려준다
# 조회(GET)와 질문 보내기(POST /ask)를 허락한다
# JSON 본문을 보내려면 Content-Type 헤더도 허락해야 브라우저의 사전 요청(preflight)을 통과한다
app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

# 기능별 API 묶음을 앱에 연결 (이 줄이 없으면 /docs에 그 API가 안 보임)
app.include_router(ask_router)
app.include_router(disclosures_router)
app.include_router(stocks_router)


@app.get("/health")
def health():
    """서버가 살아있는지 확인하는 가장 간단한 API"""
    return {"status": "ok"}
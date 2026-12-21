"""
API 테스트 (DB 없이)

services 함수를 가짜로 바꿔치기해서, api 층이 하는 일만 확인한다.
- services가 데이터를 주면 200, None을 주면 404로 바꾸는지
- 쿼리 값 형식이 틀리면 FastAPI가 422를 내는지
(api / services를 나눠둔 덕분에 DB·도커 없이 테스트 가능)

바꿔치기는 'api 파일이 쓰는 이름'에 한다. 모듈이나 함수 이름을 잘못 고르면
진짜 서비스 → 진짜 DB까지 가서, DB가 켜져 있을 때만 우연히 통과한다.
(도커를 끈 상태로 pytest를 돌려 보면 확인할 수 있다)

실행: pytest   (backend/ 폴더에서)
"""

from fastapi.testclient import TestClient

from app.api import ask as ask_api
from app.api import disclosures, stocks
from app.main import app, CORS_ORIGINS

# 서버를 켜지 않고 요청을 보내는 도구 (requests.get과 같은 모양)
client = TestClient(app)

# ── services 대신 돌려줄 가짜 데이터 ──────────────────
FAKE_LIST = {
    "stock_code": "005930",
    "corp_name": "삼성전자",
    "disclosures": [
        {
            "rcept_no": "20261029800087",
            "rcept_dt": "2026-10-29",
            "report_nm": "연결재무제표기준영업(잠정)실적(공정공시)",
            "type": "earnings",
            "summary": "매출 1,952,532억원",
            "dart_url": "https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261029800087",
            "highlights": [
                                        {"label": "매출", "amount_eok": 860412, "change_pct": 8.8},
                            ],
            "is_correction": False
        }
    ],
    "has_more": False,
}

FAKE_DETAIL = {
    "rcept_no": "20261029800087",
    "rcept_dt": "2026-10-29",
    "report_nm": "연결재무제표기준영업(잠정)실적(공정공시)",
    "type": "earnings",
    "is_correction": False,
    "corp_name": "삼성전자",
    # 숫자 한 줄을 꼭 넣는다 (빈 목록이면 NumberRow 검사를 한 번도 거치지 않음)
    "numbers": [
        {
            "item": "매출액",
            "scope": "누계실적",
            "unit": "억원",
            "current": 5006261,
            "previous": None,               # 원문 '-' (누계실적은 전기 값이 없음)
            "previous_change_pct": None,    # 전기가 없으니 증감률도 없음
            "year_ago": 2397686,
            "year_ago_change_pct": 108.8,
        },
    ],
    "summary": None,
    "evidence": [],
    "summary_info": None,
    "dart_url": "https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261029800087",
    "disclaimer": "투자 권유가 아니며, 판단의 근거는 원문 공시를 확인하세요.",
    "stock_code": "005930",
    "headline": None,
    "ai_prompt": "삼성전자 이번 실적, 쉽게 설명해 줘"
}

FAKE_STOCKS = {
    "stocks": [
        {"stock_code": "000660", "corp_name": "SK하이닉스"},
        {"stock_code": "005930", "corp_name": "삼성전자"},
    ],
}

# 최근 공시 한 줄 = 목록 한 줄 + 어느 회사인지 (corp_name, stock_code)
FAKE_RECENT = {
    "week_count": 3,
    "disclosures": [
        {
            "rcept_no": "20261029800087",
            "rcept_dt": "2026-10-29",
            "report_nm": "연결재무제표기준영업(잠정)실적(공정공시)",
            "type": "earnings",
            "summary": "매출 1,952,532억원",
            "dart_url": "https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261029800087",
            "corp_name": "삼성전자",
            "stock_code": "005930",
            "highlights": [
                {"label": "매출", "amount_eok": 860412, "change_pct": None},
            ],
            "is_correction": False
        }
    ],
    "has_more": False,
}

# /ask 서비스 대신 돌려줄 답 (AskResponse 모양)
FAKE_ASK = {
    "status": "answered",
    "answer": "매출이 195조 2,500억원으로 작년 같은 분기보다 126.88% 늘었어요.",
    "sources": [
        {"rcept_no": "20261029800099", "corp_name": "삼성전자",
         "report_nm": "[기재정정]연결재무제표기준영업(잠정)실적(공정공시)", "rcept_dt": "2026-10-29"},
    ],
    "suggestions": ["누적 실적은 어때?"],
    "disclaimer": "투자 권유가 아니며, 판단의 근거는 원문 공시를 확인하세요.",
}


# ── /health ─────────────────────────────────────────
def test_health():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


# ── 목록 ────────────────────────────────────────────
def test_list_ok(monkeypatch):
    """services가 데이터를 주면 200 + 그대로 응답"""
    # api 파일이 쓰는 이름을 가짜로 (무엇을 받든 FAKE_LIST를 돌려주는 함수)
    monkeypatch.setattr(disclosures, "get_disclosures", lambda *args, **kwargs: FAKE_LIST)

    response = client.get("/stocks/005930/disclosures")

    assert response.status_code == 200
    assert response.json()["corp_name"] == "삼성전자"
    assert len(response.json()["disclosures"]) == 1


def test_list_not_found(monkeypatch):
    """services가 None을 주면(없는 종목) api가 404로 바꿈"""
    monkeypatch.setattr(disclosures, "get_disclosures", lambda *args, **kwargs: None)

    response = client.get("/stocks/999999/disclosures")

    assert response.status_code == 404
    assert response.json()["detail"] == "종목을 찾을 수 없습니다."


def test_list_bad_date():
    """날짜 형식이 틀리면 422. services까지 가기 전에 FastAPI가 막아서 바꿔치기 불필요"""
    response = client.get("/stocks/005930/disclosures", params={"start": "20260801"})

    assert response.status_code == 422
    assert response.json()["detail"][0]["loc"] == ["query", "start"]  # 어디가 틀렸는지까지


def test_list_bad_type():
    """정해진 4개가 아닌 type이면 422. 서비스까지 가지 않아서 바꿔치기 불필요"""
    response = client.get("/stocks/005930/disclosures", params={"type": "공시"})

    assert response.status_code == 422
    assert response.json()["detail"][0]["loc"] == ["query", "type"]


def test_list_korean_type():
    """예전 한글 값(실적)은 이제 422. type을 영어 코드로 바꿨기 때문 (#43)"""
    response = client.get("/stocks/005930/disclosures", params={"type": "실적"})

    assert response.status_code == 422
    assert response.json()["detail"][0]["loc"] == ["query", "type"]


def test_list_type_ok(monkeypatch):
    """정해진 값(earnings)이면 지금처럼 200"""
    monkeypatch.setattr(disclosures, "get_disclosures", lambda *args, **kwargs: FAKE_LIST)

    response = client.get("/stocks/005930/disclosures", params={"type": "earnings"})

    assert response.status_code == 200


def test_list_limit_too_small():
    """limit이 1보다 작으면 422 (서비스까지 안 가서 바꿔치기 불필요)"""
    response = client.get("/stocks/005930/disclosures", params={"limit": 0})

    assert response.status_code == 422
    assert response.json()["detail"][0]["loc"] == ["query", "limit"]  # limit 때문에 막혔는지


def test_list_limit_too_large():
    """limit이 20을 넘으면 422 (한 번에 너무 많이 꺼내지 않게)"""
    response = client.get("/stocks/005930/disclosures", params={"limit": 21})

    assert response.status_code == 422
    assert response.json()["detail"][0]["loc"] == ["query", "limit"]


def test_list_offset_negative():
    """offset이 음수면 422 (건너뛸 개수는 0부터)"""
    response = client.get("/stocks/005930/disclosures", params={"offset": -1})

    assert response.status_code == 422
    assert response.json()["detail"][0]["loc"] == ["query", "offset"]


def test_list_limit_max_ok(monkeypatch):
    """경계값(limit=20, offset=0)은 통과해서 200 (여기는 서비스까지 가니까 바꿔치기 필요)"""
    monkeypatch.setattr(disclosures, "get_disclosures", lambda *args, **kwargs: FAKE_LIST)

    response = client.get("/stocks/005930/disclosures", params={"limit": 20, "offset": 0})

    assert response.status_code == 200


# ── 상세 ────────────────────────────────────────────
def test_detail_ok(monkeypatch):
    monkeypatch.setattr(disclosures, "get_disclosure", lambda *args, **kwargs: FAKE_DETAIL)

    response = client.get("/disclosures/20261029800087")

    assert response.status_code == 200
    assert response.json()["rcept_no"] == "20261029800087"


def test_detail_not_found(monkeypatch):
    monkeypatch.setattr(disclosures, "get_disclosure", lambda *args, **kwargs: None)

    response = client.get("/disclosures/00000000000000")

    assert response.status_code == 404
    assert response.json()["detail"] == "공시를 찾을 수 없습니다."


def test_detail_numbers_english_keys(monkeypatch):
    """상세 응답의 숫자 키가 영어다 (한글 키는 없다)"""
    monkeypatch.setattr(disclosures, "get_disclosure", lambda *args, **kwargs: FAKE_DETAIL)

    response = client.get("/disclosures/20261029800087")

    row = response.json()["numbers"][0]
    assert "current" in row
    assert "당기" not in row


def test_detail_schema_in_openapi():
    """/openapi.json에서 상세 API의 200 응답이 DisclosureDetail을 가리킨다"""
    spec = client.get("/openapi.json").json()   # /docs 화면이 읽는 명세서 원본

    # 명세서 전체가 아니라 '상세 API의 200 응답' 부분만 본다
    # (전체에는 모델 목록이 늘 있어서, response_model을 지워도 통과해 버림)
    ok = spec["paths"]["/disclosures/{rcept_no}"]["get"]["responses"]["200"]
    assert "DisclosureDetail" in str(ok)


# ── 지원 종목 ───────────────────────────────────────
def test_stocks_ok(monkeypatch):
    """지원 종목 목록 200"""
    # get_stocks는 stocks 모듈에 있다 (disclosures가 아님)
    monkeypatch.setattr(stocks, "get_stocks", lambda *args, **kwargs: FAKE_STOCKS)

    response = client.get("/stocks")

    assert response.status_code == 200
    assert len(response.json()["stocks"]) == 2


# ── 최근 공시 (홈) ──────────────────────────────────
def test_recent_ok(monkeypatch):
    """최근 공시 200. 여러 종목이 섞여 나오니까 카드마다 어느 회사인지 있다"""
    monkeypatch.setattr(disclosures, "get_recent_disclosures", lambda *args, **kwargs: FAKE_RECENT)

    response = client.get("/disclosures/recent")

    assert response.status_code == 200
    first = response.json()["disclosures"][0]
    assert "corp_name" in first
    assert "stock_code" in first


def test_recent_limit_too_big():
    """limit이 20을 넘으면 422 (서비스까지 안 가서 바꿔치기 불필요)"""
    response = client.get("/disclosures/recent", params={"limit": 21})

    assert response.status_code == 422
    assert response.json()["detail"][0]["loc"] == ["query", "limit"]


def test_recent_offset_negative():
    """offset이 음수면 422 (건너뛸 개수는 0부터, 서비스까지 안 가서 바꿔치기 불필요)"""
    response = client.get("/disclosures/recent", params={"offset": -1})

    assert response.status_code == 422
    assert response.json()["detail"][0]["loc"] == ["query", "offset"]  # offset 때문에 막혔는지


def test_recent_offset_passed(monkeypatch):
    """API가 받은 offset을 서비스에 그대로 넘긴다 (빠뜨리면 기본값 0이라 항상 첫 페이지만 나옴)"""
    received = {}  # 가짜 서비스가 받은 값을 적어 두는 곳 (스파이)

    def fake_recent(limit, type, offset=0):
        """진짜 서비스 대신: 받은 offset을 기록하고 가짜 응답을 돌려준다"""
        received["offset"] = offset
        return FAKE_RECENT

    monkeypatch.setattr(disclosures, "get_recent_disclosures", fake_recent)

    # 기본값(0)과 다른 값을 보내야 '진짜로 전달됐는지' 알 수 있다 (0이면 빠뜨려도 우연히 통과)
    response = client.get("/disclosures/recent", params={"offset": 6})

    assert response.status_code == 200
    assert received["offset"] == 6  # FastAPI가 "6"(글자)을 int로 바꿔서 넘김


# ── 질문하기 /ask (S-04) ─────────────────────────────
# api/ask.py가 쓰는 이름(ask)을 가짜로. 진짜 ask가 async라 가짜도 async로 만든다
# 요청 본문(JSON)은 client.post(..., json={...})로 보낸다


def test_ask_ok(monkeypatch):
    """서비스가 답을 주면 200 + 그대로 응답"""
    async def fake_ask(question, history, rcept_no):
        return FAKE_ASK

    monkeypatch.setattr(ask_api, "ask", fake_ask)

    response = client.post("/ask", json={"question": "삼성 이번 실적 어때?"})

    assert response.status_code == 200
    assert response.json()["sources"][0]["corp_name"] == "삼성전자"


def test_ask_empty_question():
    """빈 질문이면 422 (서비스까지 안 가서 바꿔치기 불필요)"""
    response = client.post("/ask", json={"question": ""})

    assert response.status_code == 422
    assert response.json()["detail"][0]["loc"] == ["body", "question"]


def test_ask_blank_question():
    """띄어쓰기만 있는 질문도 422 (앞뒤 공백을 지우면 빈 질문이라서)"""
    response = client.post("/ask", json={"question": "   "})

    assert response.status_code == 422
    assert response.json()["detail"][0]["loc"] == ["body", "question"]


def test_ask_bad_rcept_no_short():
    """공시번호가 14자리가 아니면 422"""
    response = client.post("/ask", json={"question": "이번 배당 받을 수 있어?", "rcept_no": "123"})

    assert response.status_code == 422
    assert response.json()["detail"][0]["loc"] == ["body", "rcept_no"]


def test_ask_bad_rcept_no_letters():
    """글자 14개는 길이가 맞아도 숫자가 아니라 422 (/docs 예시값 stringstringst가 통과하던 버그)"""
    response = client.post("/ask", json={"question": "이번 배당 받을 수 있어?", "rcept_no": "stringstringst"})

    assert response.status_code == 422


def test_ask_passes_request(monkeypatch):
    """API가 받은 질문·이전 대화·공시번호를 서비스에 그대로 넘긴다"""
    received = {}   # spy: 가짜 서비스가 받은 값을 기록한다

    async def fake_ask(question, history, rcept_no):
        received["question"] = question
        received["history"] = history
        received["rcept_no"] = rcept_no
        return FAKE_ASK

    monkeypatch.setattr(ask_api, "ask", fake_ask)

    client.post("/ask", json={
        "question": "이번 배당 받을 수 있어?",
        "history": [{"role": "user", "content": "삼성 실적 어때?"}],
        "rcept_no": "20261029800099",
    })

    assert received["question"] == "이번 배당 받을 수 있어?"
    assert received["rcept_no"] == "20261029800099"
    assert received["history"][0].content == "삼성 실적 어때?"   # AskTurn으로 바뀌어서 점(.)으로 꺼낸다


# ── CORS ────────────────────────────────────────────
# 허락한 주소는 .env마다 다를 수 있어서 직접 쓰지 않고 main.py의 명단에서 꺼낸다
ALLOWED_ORIGIN = CORS_ORIGINS[0]
BLOCKED_ORIGIN = "http://evil.example.com"   # 명단에 없을 주소


def test_cors_allowed_origin():
    """명단에 있는 주소면 응답에 허락 헤더가 붙는다"""
    # 브라우저는 다른 출처에서 요청할 때 Origin 헤더로 '어디서 왔는지' 알린다
    response = client.get("/health", headers={"Origin": ALLOWED_ORIGIN})

    assert response.status_code == 200
    assert response.headers["access-control-allow-origin"] == ALLOWED_ORIGIN


def test_cors_blocked_origin():
    """명단에 없는 주소면 허락 헤더가 없다"""
    response = client.get("/health", headers={"Origin": BLOCKED_ORIGIN})

    # 요청 자체는 성공(200)한다. 응답을 막는 건 서버가 아니라 브라우저라서
    # → 헤더가 '없는지'를 봐야 한다. [ ]로 꺼내면 없을 때 KeyError가 나서 get을 쓴다
    assert response.status_code == 200
    assert response.headers.get("access-control-allow-origin") is None


def test_cors_post_allowed():
    """POST /ask가 생겨서 POST를 물어보는 사전 요청은 허락한다 (JSON이라 Content-Type도)"""
    # 브라우저는 POST를 보내기 전에 OPTIONS로 '이거 보내도 돼요?'를 먼저 묻는다
    response = client.options(
        "/ask",
        headers={
            "Origin": ALLOWED_ORIGIN,
            "Access-Control-Request-Method": "POST",
            "Access-Control-Request-Headers": "Content-Type",
        },
    )

    assert response.status_code == 200


def test_cors_delete_not_allowed():
    """허락하지 않은 메서드(DELETE)를 물어보는 사전 요청은 여전히 400"""
    response = client.options(
        "/ask",
        headers={
            "Origin": ALLOWED_ORIGIN,
            "Access-Control-Request-Method": "DELETE",
        },
    )

    assert response.status_code == 400
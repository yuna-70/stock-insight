"""
ask_agent 도구 테스트

진짜 DB에는 공시를 모은 회사가 2곳뿐이라, 이름이 겹치는 경우(ambiguous)를 만들 수 없다.
그래서 search_stocks를 가짜로 바꿔 끼워 세 경우(found / not_found / ambiguous)를 확인한다.

가짜는 "만든 곳"(stock_service)이 아니라 "쓰는 곳"(ask_agent)에 끼운다.
테스트 대상(find_company)은 진짜 그대로 두고, 그 아래(DB)만 가짜로 바꾼다.
가짜가 돌려주는 목록은 진짜 search_stocks와 같은 모양([{stock_code, corp_name}, ...])이어야 한다.
"""
from decimal import Decimal
from types import SimpleNamespace

import pytest
from pydantic_ai import ModelRetry
from pydantic_ai.messages import ModelRequest, ToolReturnPart

from app.llm import ask_agent

# ── find_company ─────────────────────────────────────
def test_find_company_found(monkeypatch):
    """회사가 1개 나오면 status는 found, companies에 그 회사가 들어 있다"""

    def fake_search(name):
        """진짜 DB 대신: 회사 1개짜리 목록을 돌려준다"""
        return [{"stock_code": "005930", "corp_name": "삼성전자"}]

    monkeypatch.setattr(ask_agent, "search_stocks", fake_search)

    result = ask_agent.find_company("삼성")

    assert result["status"] == "found"
    assert len(result["companies"]) == 1


def test_find_company_not_found(monkeypatch):
    """회사가 0개 나오면 status는 not_found, companies는 빈 목록이다 (칸은 남아 있다)"""

    def fake_search(name):
        """진짜 DB 대신: 빈 목록을 돌려준다"""
        return []

    monkeypatch.setattr(ask_agent, "search_stocks", fake_search)

    result = ask_agent.find_company("없는회사")

    assert result["status"] == "not_found"
    assert len(result["companies"]) == 0


def test_find_company_ambiguous(monkeypatch):
    """회사가 2개 이상 나오면 status는 ambiguous, companies에 후보가 모두 들어 있다"""

    def fake_search(name):
        """진짜 DB 대신: 이름이 겹치는 회사 2개짜리 목록을 돌려준다"""
        return [
            {"stock_code": "005930", "corp_name": "삼성전자"},
            {"stock_code": "028260", "corp_name": "삼성물산"},
        ]

    monkeypatch.setattr(ask_agent, "search_stocks", fake_search)

    result = ask_agent.find_company("삼성")

    assert result["status"] == "ambiguous"
    assert len(result["companies"]) == 2


def test_find_company_empty_name(monkeypatch):
    """이름이 비어 있으면(공백만 있어도) DB를 부르지 않고 not_found를 돌려준다"""
    called = []   # spy: 가짜가 불리면 여기에 기록이 남는다

    def fake_search(name):
        """불리면 안 되는 가짜: 불리면 받은 이름을 기록한다"""
        called.append(name)
        return []

    monkeypatch.setattr(ask_agent, "search_stocks", fake_search)

    result = ask_agent.find_company(" ")   # 공백만 있는 이름

    assert result["status"] == "not_found"
    assert called == []                     # 한 번도 안 불렸다


# ── list_disclosures ─────────────────────────────────
# 가짜로 바꾸는 건 DB에 가는 get_disclosures (list_disclosures는 진짜 그대로)
# 가짜의 매개변수는 진짜를 부르는 모양 get_disclosures(stock_code, type=..., limit=...)에 맞춘다


def test_list_disclosures_not_found(monkeypatch):
    """없는 종목코드면 status는 not_found, disclosures는 빈 목록이다 (칸은 남아 있다)"""

    def fake_get(stock_code, type=None, limit=5):
        """진짜 DB 대신: 없는 종목이라 None을 돌려준다 (get_disclosures와 같은 약속)"""
        return None

    monkeypatch.setattr(ask_agent, "get_disclosures", fake_get)

    result = ask_agent.list_disclosures("999999")

    assert result["status"] == "not_found"
    assert result["disclosures"] == []


def test_list_disclosures_found(monkeypatch):
    """공시가 있으면 status는 found, 공시마다 LIST_FIELDS 칸만 남는다 (화면용 칸은 빠진다)"""

    def fake_get(stock_code, type=None, limit=5):
        """진짜 DB 대신: 화면용 칸(dart_url, highlights)까지 든 공시 1개를 돌려준다"""
        return {
            "stock_code": "005930",
            "corp_name": "삼성전자",
            "disclosures": [
                {
                    "rcept_no": "20261208000123",
                    "rcept_dt": "2026-12-08",
                    "report_nm": "연결재무제표기준영업(잠정)실적(공정공시)",
                    "type": "earnings",
                    "summary": "작년 같은 분기보다 매출이 17.4% 늘었어요",
                    "dart_url": "https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261208000123",
                    "highlights": [],
                    "is_correction": False,
                },
            ],
            "has_more": False,
        }

    monkeypatch.setattr(ask_agent, "get_disclosures", fake_get)

    result = ask_agent.list_disclosures("005930")

    assert result["status"] == "found"
    assert len(result["disclosures"]) == 1
    # 칸 이름들이 LIST_FIELDS와 똑같은지 (순서 상관없이)
    assert set(result["disclosures"][0].keys()) == set(ask_agent.LIST_FIELDS)


def test_list_disclosures_passes_args(monkeypatch):
    """LLM이 준 stock_code·type·limit을 get_disclosures에 그대로 넘긴다"""
    received = {}   # spy: 가짜가 받은 값을 여기에 기록한다

    def fake_get(stock_code, type=None, limit=5):
        """진짜 DB 대신: 받은 값을 기록하고 빈 목록을 돌려준다"""
        received["stock_code"] = stock_code
        received["type"] = type
        received["limit"] = limit
        return {"disclosures": []}

    monkeypatch.setattr(ask_agent, "get_disclosures", fake_get)

    ask_agent.list_disclosures("005930", type="earnings", limit=3)

    assert received == {"stock_code": "005930", "type": "earnings", "limit": 3}


def test_list_disclosures_empty(monkeypatch):
    """회사는 있는데 공시가 0개면 status는 found, disclosures는 빈 목록이다 (not_found와 구분)"""

    def fake_get(stock_code, type=None, limit=5):
        """진짜 DB 대신: 회사는 있지만 공시가 없는 응답을 돌려준다 (None이 아니라 빈 목록이 든 dict)"""
        return {"disclosures": []}

    monkeypatch.setattr(ask_agent, "get_disclosures", fake_get)

    result = ask_agent.list_disclosures("005930")

    assert result["status"] == "found"
    assert result["disclosures"] == []


# ── get_disclosure_detail ────────────────────────────
# 가짜로 바꾸는 건 DB에 가는 get_disclosure(s 없음, 공시 1건). get_disclosure_detail은 진짜 그대로
# 가짜의 매개변수는 진짜를 부르는 모양 get_disclosure(rcept_no)에 맞춘다


def test_get_disclosure_detail_not_found(monkeypatch):
    """없는 공시번호면 status는 not_found, disclosure는 None이다 (1건이라 빈 목록이 아니라 None, 칸은 남는다)"""

    def fake_detail(rcept_no):
        """진짜 DB 대신: 없는 공시라 None을 돌려준다 (get_disclosure와 같은 약속)"""
        return None

    monkeypatch.setattr(ask_agent, "get_disclosure", fake_detail)

    result = ask_agent.get_disclosure_detail("99999999999999")

    assert result["status"] == "not_found"
    assert result["disclosure"] is None
                              # ④ 칸 이름 disclosure, 값 None

def test_get_disclosure_detail_found(monkeypatch):
    """공시가 있으면 status는 found, DETAIL_FIELDS 칸만 남는다 (화면용 칸은 빠진다)"""

    def fake_detail(rcept_no):
        """진짜 DB 대신: 화면용 칸(headline, disclaimer, ai_prompt 등)까지 든 공시 1건을 돌려준다"""
        return {
            "rcept_no": "20261208000123",
            "rcept_dt": "2026-12-08",
            "report_nm": "연결재무제표기준영업(잠정)실적(공정공시)",
            "type": "earnings",
            "corp_name": "삼성전자",
            "stock_code": "005930",
            "numbers": [
                {"item": "매출액", "scope": "당해실적", "unit": "억원",
                 "current": 100, "previous": 90, "previous_change_pct": 11.1,
                 "year_ago": 80, "year_ago_change_pct": 25.0},
            ],
            "headline": "작년 같은 분기보다 매출이 17.4% 늘었어요",
            "summary": "작년 같은 분기보다 매출이 17.4% 늘었어요. ...",
            "evidence": [],
            "summary_info": None,
            "dart_url": "https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261208000123",
            "disclaimer": "투자 권유가 아니며, 판단의 근거는 원문 공시를 확인하세요.",
            "is_correction": False,
            "ai_prompt": "삼성전자 이번 실적 어때?",
            "key_metrics": [], 
            "key_facts": [],
        }

    monkeypatch.setattr(ask_agent, "get_disclosure", fake_detail)

    result = ask_agent.get_disclosure_detail("20261208000123")

    assert result["status"] == "found"
    # 칸 이름들이 DETAIL_FIELDS와 똑같은지 (순서 상관없이)
    assert set(result["disclosure"].keys()) == set(ask_agent.DETAIL_FIELDS)
    # numbers 줄에서 직전 분기 칸은 빠지고, NUMBER_FIELDS 칸만 남는다
    row = result["disclosure"]["numbers"][0]
    assert set(row.keys()) == set(ask_agent.NUMBER_FIELDS)
    assert row["year_ago_change_pct"] == 25.0        # 남긴 칸의 값은 그대로
    # 금액은 format_eok로 읽기 쉬운 글자가 된다 (증감률은 숫자 그대로)
    assert row["current"] == "100억원"
    assert row["year_ago"] == "80억원"


def test_get_disclosure_detail_dividend(monkeypatch):
    """배당 공시: key_metrics·key_facts가 LLM에게 넘어가고, 금액은 카드와 같은 글자로 (#81)"""

    def fake_detail(rcept_no):
        """진짜 DB 대신: SK하이닉스 배당 결정 공시 1건 (실적 숫자·요약 없음)"""
        return {
            "rcept_no": "20261028800045", "rcept_dt": "2026-10-28",
            "report_nm": "현금ㆍ현물배당결정", "type": "shareholder_return",
            "corp_name": "SK하이닉스", "is_correction": False,
            "numbers": [], "summary": None, "evidence": [],
            "key_metrics": [
                {"label": "1주당 배당금", "value": Decimal("20000"), "unit": "원", "sub_label": "보통주 기준"},
                {"label": "배당 총액", "value": Decimal("141034.6648"), "unit": "억원", "sub_label": None},
            ],
            "key_facts": [
                {"label": "배당 기준일", "value": "2026-11-30"},
                {"label": "시가배당률", "value": "1.56%"},
            ],
        }

    monkeypatch.setattr(ask_agent, "get_disclosure", fake_detail)

    result = ask_agent.get_disclosure_detail("20261028800045")
    metrics = result["disclosure"]["key_metrics"]

    assert metrics[0]["value"] == "20,000원"          # 1주당 배당금
    assert metrics[1]["value"] == "14조 1,034.7억원"          # 배당 총액 (카드와 같은 표기)
    assert result["disclosure"]["key_facts"][0]["value"] == "2026-11-30"   # fact는 이미 글자라 그대로


# ── format_eok (억원 숫자 → 읽기 쉬운 글자) ──────────────
# DB·LLM 없이 계산만 하는 함수라 가짜 없이 바로 부른다


def test_format_eok_jo_and_eok():
    """조와 억이 둘 다 있으면 '195조 2,500억원'"""
    assert ask_agent.format_eok(1952500) == "195조 2,500억원"


def test_format_eok_jo_only():
    """억 부분이 0이면 억을 생략한다"""
    assert ask_agent.format_eok(2000000) == "200조원"


def test_format_eok_under_jo():
    """1조 미만이면 조를 생략한다"""
    assert ask_agent.format_eok(5000) == "5,000억원"


def test_format_eok_none():
    """값이 None 값이면 None을 반환한다"""
    assert ask_agent.format_eok(None) == None


def test_format_eok_negative():
    """음수면 부호가 맨 앞에 나타난다"""
    assert ask_agent.format_eok(-15000) == "-1조 5,000억원"


def test_format_eok_round():
    """소수가 있으면 반올림한다"""
    assert ask_agent.format_eok(12345.67) == "1조 2,346억원"


# ── fix_draft (코드가 바로 고치는 규칙) ───────────────
# LLM 없이 AskDraft를 직접 만들어 넣는다


def test_fix_draft_unknown_company_clears_suggestions():
    """지원하지 않는 회사면 추천 질문을 비운다 (누르면 또 답할 수 없는 버튼이라서)"""
    draft = ask_agent.AskDraft(
        status="unknown_company",
        answer="카카오는 아직 지원하지 않는 회사예요.",
        source_rcept_nos=[],
        suggestions=["카카오 실적 보기"],
    )

    result = ask_agent.fix_draft(draft)

    assert result.suggestions == []


def test_fix_draft_answered_keeps_suggestions():
    """답한 경우에는 추천 질문을 그대로 둔다 (모든 경우에 지워 버리는 실수를 잡는다)"""
    draft = ask_agent.AskDraft(
        status="answered",
        answer="작년 같은 분기보다 매출이 늘었어요.",
        source_rcept_nos=["20261029800099"],
        suggestions=["누적 실적은 어때?"],
    )

    result = ask_agent.fix_draft(draft)

    assert result.suggestions == ["누적 실적은 어때?"]


def test_fix_draft_removes_markdown_bold():
    """답과 추천 질문의 ** 굵은 글씨 표시를 지운다 (채팅 화면은 마크다운을 그리지 않음, #89)"""
    draft = ask_agent.AskDraft(
        status="answered",
        answer="배당 기준일은 **2026년 11월 30일**이에요.",
        source_rcept_nos=["20261028800045"],
        suggestions=["**배당금**은 언제 지급돼?"],
    )

    result = ask_agent.fix_draft(draft)

    assert result.answer == "배당 기준일은 2026년 11월 30일이에요."
    assert result.suggestions == ["배당금은 언제 지급돼?"]


# ── check_ (다시 시키는 규칙: 위반이면 고칠 점 문장, 통과면 None) ──


def test_check_sources_required_missing():
    """answered인데 근거 공시번호가 없으면 위반 (고칠 점 문장이 나온다)"""
    draft = ask_agent.AskDraft(
        status="answered",
        answer="작년 같은 분기보다 매출이 늘었어요.",
        source_rcept_nos=[],
        suggestions=[],
    )

    assert ask_agent.check_sources_required(draft) is not None


def test_check_sources_required_ok_when_not_answered():
    """answered가 아니면 근거가 비어도 통과 (예: 지원하지 않는 회사)"""
    # status는 unknown_company, source_rcept_nos는 비어 있게
    # 기대: None
    draft = ask_agent.AskDraft(
        status="unknown_company",
        answer="지원하지 않는 회사에요.",
        source_rcept_nos=[],
        suggestions=[],
    )

    assert ask_agent.check_sources_required(draft) is None


def test_check_sources_from_tools_made_up():
    """도구 결과에 없던 공시번호를 근거로 쓰면 위반 (지어낸 번호)"""
    draft = ask_agent.AskDraft(
        status="answered",
        answer="작년 같은 분기보다 매출이 늘었어요.",
        source_rcept_nos=["99999999999999"],
        suggestions=[],
    )

    assert ask_agent.check_sources_from_tools(draft, {"20261029800099"}) is not None


def test_check_sources_from_tools_ok():
    """도구 결과에 있던 공시번호만 쓰면 통과"""
    draft = ask_agent.AskDraft(
        status="answered",
        answer="작년 같은 분기보다 매출이 늘었어요.",
        source_rcept_nos=["20261029800099"],
        suggestions=[],
    )

    assert ask_agent.check_sources_from_tools(draft, {"20261029800099", "20261008800004"}) is None


def test_check_no_advice_buy():
    """사라고 시키는 말이 있으면 위반"""
    draft = ask_agent.AskDraft(
        status="answered",
        answer="지금 매수하세요.",
        source_rcept_nos=["20261029800099"],
        suggestions=[],
    )

    assert ask_agent.check_no_advice(draft) is not None


def test_check_no_advice_predict():
    """주가를 단정하는 말이 있으면 위반"""
    draft = ask_agent.AskDraft(
        status="answered",
        answer="실적이 좋아서 주가가 오를 거예요.",
        source_rcept_nos=["20261029800099"],
        suggestions=[],
    )

    assert ask_agent.check_no_advice(draft) is not None


def test_check_no_advice_refusal_ok():
    """'매수'라는 말이 있어도 거절 문장이면 통과 (오탐 방지)"""
    draft = ask_agent.AskDraft(
        status="refused",
        answer="매수 판단은 해 드릴 수 없어요. 이번 분기 매출은 작년 같은 분기보다 늘었어요.",
        source_rcept_nos=["20261029800099"],
        suggestions=[],
    )

    assert ask_agent.check_no_advice(draft) is None


def test_check_numbers_from_tools_made_up():
    """도구 결과에 없던 숫자를 답에 쓰면 위반 (지어낸 숫자)"""
    draft = ask_agent.AskDraft(
        status="answered",
        answer="매출이 200조원이에요.",
        source_rcept_nos=["20261029800099"],
        suggestions=[],
    )
    tool_text = '{"current": "195조 2,500억원"}'

    assert ask_agent.check_numbers_from_tools(draft, tool_text) is not None


def test_check_numbers_from_tools_ok():
    """도구 결과에 있던 숫자만 쓰면 통과"""
    draft = ask_agent.AskDraft(
            status="answered",
            answer="매출이 195조 2,500억원으로 126.88% 늘었어요.",
            source_rcept_nos=["20261029800099"],
            suggestions=[],
        )
    tool_text = '{"current": "195조 2,500억원", "year_ago_change_pct": 126.88}'
    
    assert ask_agent.check_numbers_from_tools(draft, tool_text) is None


def test_check_numbers_from_tools_ok_with_extra_tool_numbers():
    """도구 결과에 숫자가 더 많아도, 답의 숫자가 그 안에 있으면 통과 (도구 숫자를 다 쓸 필요 없음)"""
    draft = ask_agent.AskDraft(
        status="answered",
        answer="매출이 195조 2,500억원으로 126.88% 늘었어요.",
        source_rcept_nos=["20261029800099"],
        suggestions=[],
    )
    tool_text = '{"current": "195조 2,500억원", "year_ago_change_pct": 126.88, "op_current": "107조 4,400억원"}'

    assert ask_agent.check_numbers_from_tools(draft, tool_text) is None


def test_collect_tool_results():
    """대화 기록에서 도구 결과만 모아 공시번호 모음과 이어 붙인 글을 만든다"""
    messages = [
        ModelRequest(parts=[
            ToolReturnPart(
                tool_name="list_disclosures",
                content={"status": "found", "disclosures": [{"rcept_no": "20261029800099"}]},
                tool_call_id="call-1",
            ),
        ]),
    ]

    seen_rcept_nos, tool_text = ask_agent.collect_tool_results(messages)

    assert seen_rcept_nos == {"20261029800099"}
    assert "20261029800099" in tool_text
    

# ── validate_draft (가드레일 연결: 화재경보기 시험 버튼) ────────
# 진짜 LLM은 착하게 굴어서 일부러 틀리게 만들기 어렵다
# → 틀린 초안을 직접 넣어 ModelRetry가 나는지 확인한다
# ctx는 validate_draft가 쓰는 messages 칸만 흉내 낸다 (SimpleNamespace)


def fake_ctx() -> SimpleNamespace:
    """도구가 공시번호와 '195조 2,500억원'을 돌려준 대화 기록을 흉내 낸다"""
    return SimpleNamespace(messages=[
        ModelRequest(parts=[
            ToolReturnPart(
                tool_name="get_disclosure_detail",
                content={"rcept_no": "20261029800099", "current": "195조 2,500억원"},
                tool_call_id="call-1",
            ),
        ]),
    ])


def test_validate_draft_retries_on_made_up_number():
    """도구에 없는 숫자를 쓴 초안이면 ModelRetry로 다시 쓰게 한다 (C 규칙)"""
    draft = ask_agent.AskDraft(
        status="answered",
        answer="매출이 200조원이에요.",               # 도구에 없는 200
        source_rcept_nos=["20261029800099"],        # 번호는 진짜 (B는 통과시키려고)
        suggestions=[],
    )

    with pytest.raises(ModelRetry):
        ask_agent.validate_draft(fake_ctx(), draft)


def test_validate_draft_passes_good_draft():
    """규칙을 다 지킨 초안은 고치지 않고 그대로 돌려준다"""
    draft = ask_agent.AskDraft(
        status="answered",
        answer="매출이 195조 2,500억원이에요.",       # 도구에 있는 숫자만
        source_rcept_nos=["20261029800099"],
        suggestions=["누적 실적은 어때?"],
    )

    result = ask_agent.validate_draft(fake_ctx(), draft)

    assert result.answer == "매출이 195조 2,500억원이에요."
    assert result.suggestions == ["누적 실적은 어때?"]



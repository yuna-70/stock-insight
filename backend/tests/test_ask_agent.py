"""
ask_agent 도구 테스트

진짜 DB에는 공시를 모은 회사가 2곳뿐이라, 이름이 겹치는 경우(ambiguous)를 만들 수 없다.
그래서 search_stocks를 가짜로 바꿔 끼워 세 경우(found / not_found / ambiguous)를 확인한다.

가짜는 "만든 곳"(stock_service)이 아니라 "쓰는 곳"(ask_agent)에 끼운다.
테스트 대상(find_company)은 진짜 그대로 두고, 그 아래(DB)만 가짜로 바꾼다.
가짜가 돌려주는 목록은 진짜 search_stocks와 같은 모양([{stock_code, corp_name}, ...])이어야 한다.
"""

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
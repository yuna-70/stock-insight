"""비실적 공시(배당 결정) 파싱 테스트. DART·DB 없이 표 모양만 넣는다"""

from decimal import Decimal

from scripts.load_facts import cell_number, cell_text, parse_dividend

# explore_facts.py로 본 삼성전자 배당 결정 공시 (20261029800101) 앞부분
SAMSUNG_ROWS = [
    ["1. 배당구분", "분기배당"],
    ["2. 배당종류", "현금배당"],
    ["- 현물자산의 상세내역", "-"],
    ["3. 1주당 배당금(원)", "보통주식", "4,601"],
    ["종류주식", "4,601"],
    ["- 차등배당 여부", "미해당"],
    ["4. 시가배당률(%)", "보통주식", "1.7"],
    ["종류주식", "2.2"],
    ["5. 배당금총액(원)", "30,003,024,457,217"],
    ["6. 배당기준일", "2026-09-30"],
    ["7. 배당금지급 예정일자", "2026-11-27"],
    # 아래 종류주식 표에도 '1주당 배당금'이 또 나온다 (함정!)
    ["종류주식명", "종류주식구분", "1주당 배당금(원)", "시가배당률(%)", "배당금총액(원)"],
    ["삼성전자우", "우선주", "4,601", "2.2", "3,691,709,905,003"],
]


def find(facts, label):
    """결과에서 이름표로 한 줄 찾기"""
    return next(f for f in facts if f["label"] == label)


def test_parse_dividend_metrics():
    facts = parse_dividend(SAMSUNG_ROWS)
    per_share = find(facts, "1주당 배당금")
    assert per_share["kind"] == "metric"
    assert per_share["value_num"] == Decimal("4601")
    assert per_share["unit"] == "원"
    assert find(facts, "배당 총액")["value_num"] == Decimal("300030.24457217")   # 원 → 억원


def test_parse_dividend_facts():
    facts = parse_dividend(SAMSUNG_ROWS)
    assert find(facts, "배당 기준일")["value_text"] == "2026-09-30"
    assert find(facts, "시가배당률")["value_num"] == Decimal("1.7")


def test_parse_dividend_skips_dash():
    """원문이 '-'인 항목은 줄을 만들지 않는다 (SK하이닉스 지급 예정일)"""
    rows = [r if r[0] != "7. 배당금지급 예정일자" else ["7. 배당금지급 예정일자", "-"] for r in SAMSUNG_ROWS]
    labels = [f["label"] for f in parse_dividend(rows)]
    assert "지급 예정일" not in labels


def test_cell_text_one_cell_row():
    """1칸짜리 행(항목 이름만 있음)은 값이 없는 것으로 본다"""
    row = ["6. 배당기준일"]          # 1칸짜리 행
    assert cell_text(row) is None


def test_cell_number_one_cell_row():
    """1칸짜리 행은 숫자로 바꾸지 않고 None"""
    row = ["3. 1주당 배당금(원)"]
    assert cell_number(row) is None




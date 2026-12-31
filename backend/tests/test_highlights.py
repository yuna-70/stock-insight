"""
수치 칩(highlights) 만들기 테스트 (DB 없이)

build_highlights는 DB 숫자 줄을 칩 모양으로 묶는 계산만 해서, 줄을 직접 만들어 넣으면 된다.
test_api.py는 서비스를 가짜로 바꿔서 이 계산을 검사하지 못한다 → 여기서 따로 검사

실행: pytest   (backend/ 폴더에서)
"""

from app.services.disclosure_service import build_dividend_highlights, build_highlights

DIVIDEND_SAMSUNG = "20261029800101"
DIVIDEND_HYNIX = "20261028800045"
SAMSUNG = "20261029800087"
HYNIX = "20261028800036"


def row(rcept_no, item, period, value):
    """DB 한 줄 모양을 짧게 만드는 도우미 (테스트마다 dict를 길게 쓰지 않으려고)"""
    return {"rcept_no": rcept_no, "item": item, "period": period, "value": value}


def test_two_chips():
    """매출액·영업이익 둘 다 있으면 칩 2개. 매출액은 '매출'로 바뀐다"""
    rows = [
        row(SAMSUNG, "매출액", "당기", 860412),
        row(SAMSUNG, "매출액", "전년동기대비", 8.8),
        row(SAMSUNG, "영업이익", "당기", 121580),
        row(SAMSUNG, "영업이익", "전년동기대비", 32.4),
    ]

    result = build_highlights(rows)

    assert result == {
        SAMSUNG: [
            {"label": "매출", "amount_eok": 860412, "change_pct": 8.8},
            {"label": "영업이익", "amount_eok": 121580, "change_pct": 32.4},
        ]
    }


def test_chip_order_follows_labels():
    """DB 줄 순서와 상관없이 칩은 매출 → 영업이익 순서 (화면 칩 순서가 공시마다 달라지지 않게)"""
    rows = [
        row(SAMSUNG, "영업이익", "당기", 121580),   # 영업이익이 먼저 와도
        row(SAMSUNG, "매출액", "당기", 860412),
    ]

    result = build_highlights(rows)

    labels = [chip["label"] for chip in result[SAMSUNG]]
    assert labels == ["매출", "영업이익"]


def test_chip_without_change_pct():
    """원문 증감률이 '-'(DB에서 None)면 칩은 남고 change_pct만 None. FE가 금액으로 보여 준다"""
    rows = [
        row(SAMSUNG, "매출액", "당기", 860412),
        row(SAMSUNG, "매출액", "전년동기대비", None),
    ]

    result = build_highlights(rows)

    assert result[SAMSUNG] == [{"label": "매출", "amount_eok": 860412, "change_pct": None}]


def test_chip_with_no_numbers_is_skipped():
    """금액도 증감률도 없으면 칩을 뺀다. 칩이 하나도 없으면 공시도 결과에 없다 (화면에 '-'만 있는 칩 방지)"""
    rows = [
        row(SAMSUNG, "매출액", "당기", None),
        row(SAMSUNG, "매출액", "전년동기대비", None),
    ]

    result = build_highlights(rows)

    assert SAMSUNG not in result


def test_chips_are_grouped_by_disclosure():
    """여러 공시 숫자가 한 번에 와도 공시별로 나뉜다 (N+1 방지로 한 번에 조회하니까)"""
    rows = [
        row(SAMSUNG, "매출액", "당기", 860412),
        row(HYNIX, "매출액", "당기", 175731),
    ]

    result = build_highlights(rows)

    assert set(result) == {SAMSUNG, HYNIX}
    assert result[SAMSUNG][0]["amount_eok"] == 860412
    assert result[HYNIX][0]["amount_eok"] == 175731


def test_empty_rows():
    """숫자 줄이 없으면(실적 공시가 없으면) 빈 결과"""
    assert build_highlights([]) == {}


def fact(rcept_no, label, value_num):
    """disclosure_facts에서 꺼낸 한 줄 (칩에 필요한 칸만)"""
    units = {"1주당 배당금": "원", "시가배당률": "%", "배당 총액": "억원"}
    return {"rcept_no": rcept_no, "label": label, "value_num": value_num, "unit": units.get(label)}


def test_dividend_two_chips():
    """1주당 배당금·시가배당률이 있으면 칩 2개. 1주당 배당금은 '주당 배당'으로 바뀐다"""
    rows = [
        fact(DIVIDEND_SAMSUNG, "1주당 배당금", 4601),
        fact(DIVIDEND_SAMSUNG, "시가배당률", 1.7),
    ]

    result = build_dividend_highlights(rows)

    assert result == {
        DIVIDEND_SAMSUNG: [
            {"label": "주당 배당", "value": 4601, "unit": "원"},
            {"label": "시가배당률", "value": 1.7, "unit": "%"},
        ]
    }


def test_dividend_ignores_non_chip_facts():
    """칩이 아닌 항목(배당 총액 등)은 무시하고 칩 2개만"""
    rows = [
        fact(DIVIDEND_SAMSUNG, "1주당 배당금", 4601),
        fact(DIVIDEND_SAMSUNG, "배당 총액", 300030),      # 칩 아님
        fact(DIVIDEND_SAMSUNG, "시가배당률", 1.7),
    ]

    result = build_dividend_highlights(rows)

    labels = [chip["label"] for chip in result[DIVIDEND_SAMSUNG]]
    assert labels == ['주당 배당', "시가배당률"]


def test_dividend_chip_order_follows_labels():
    """DB 줄 순서와 상관없이 칩은 주당 배당 → 시가배당률 순서"""
    rows = [
        fact(DIVIDEND_SAMSUNG, "시가배당률", 1.7),        # 시가배당률이 먼저 와도
        fact(DIVIDEND_SAMSUNG, "1주당 배당금", 4601),
    ]

    result = build_dividend_highlights(rows)

    labels = [chip["label"] for chip in result[DIVIDEND_SAMSUNG]]
    assert labels == ['주당 배당', "시가배당률"]


def test_dividend_chips_are_grouped_by_disclosure():
    """여러 공시가 한 번에 와도 공시별로 나뉜다"""
    rows = [
        fact(DIVIDEND_SAMSUNG, "1주당 배당금", 4601),
        fact(DIVIDEND_HYNIX, "1주당 배당금", 20000),
    ]

    result = build_dividend_highlights(rows)

    assert set(result) == {DIVIDEND_SAMSUNG, DIVIDEND_HYNIX}
    assert result[DIVIDEND_HYNIX][0]["value"] == 20000


def test_dividend_without_chip_facts_is_skipped():
    """칩 항목이 하나도 없으면 공시도 결과에 없다"""
    rows = [fact(DIVIDEND_SAMSUNG, "배당 총액", 300030)]

    assert build_dividend_highlights(rows) == {}


def test_dividend_skips_chip_without_value():
    """값이 없는 칩은 빼고 나머지 칩만 (주당 배당 - 같은 칩이 나오지 않게)"""
    rows = [
        fact(DIVIDEND_SAMSUNG, "1주당 배당금", None),
        fact(DIVIDEND_SAMSUNG, "시가배당률", 1.7),
    ]

    result = build_dividend_highlights(rows)

    assert result == {
        DIVIDEND_SAMSUNG: [
            {"label": "시가배당률", "value": 1.7, "unit": "%"},
        ]
    }


def test_dividend_drops_disclosure_without_any_value():
    """칩이 될 값이 하나도 없으면 그 공시는 결과에서 뺀다"""
    rows = [
        fact(DIVIDEND_SAMSUNG, "1주당 배당금", None),
        fact(DIVIDEND_SAMSUNG, "시가배당률", None),
    ]

    result = build_dividend_highlights(rows)

    assert result == {}

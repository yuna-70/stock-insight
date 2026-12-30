"""
disclosure_facts 줄 → API key_metrics·key_facts 나누기(split_facts) 테스트 (#66)

DB 없이, DB에서 꺼낸 모양(dict 줄)만 넣어서 확인한다.
"""

from decimal import Decimal

from app.services.disclosure_service import split_facts


def fact_row(kind, label, *, value_num=None, value_text=None, unit=None) -> dict:
    """테스트용 DB 줄 하나 (dict_row로 꺼냈을 때 모양)"""
    return {"kind": kind, "label": label, "value_num": value_num, "value_text": value_text, "unit": unit}


def test_metric_per_share_has_sub_label():
    rows = [fact_row("metric", "1주당 배당금", value_num=Decimal("4601"), unit="원")]

    metrics, facts = split_facts(rows)

    assert metrics == [{"label": "1주당 배당금", "value": Decimal("4601"), "unit": "원", "sub_label": "보통주 기준"}]
    assert facts == []


def test_metric_total_has_no_sub_label():
    rows = [fact_row("metric", "배당 총액", value_num=Decimal("300030.24457217"), unit="억원")]

    metrics, _ = split_facts(rows)

    assert metrics[0]["sub_label"] is None


def test_text_fact_keeps_value():
    rows = [fact_row("fact", "배당 기준일", value_text="2026-09-30")]

    _, facts = split_facts(rows)

    assert facts == [{"label": "배당 기준일", "value": "2026-09-30"}]


def test_number_fact_becomes_text_with_unit():
    rows = [fact_row("fact", "시가배당률", value_num=Decimal("1.7"), unit="%")]

    _, facts = split_facts(rows)

    assert facts == [{"label": "시가배당률", "value": "1.7%"}]


def test_empty_rows():
    assert split_facts([]) == ([], [])


def test_split_facts_number_without_unit():
    """숫자 fact에 단위가 없으면 'None'을 붙이지 않고 숫자만 보여 준다"""
    rows = [
        {"kind": "fact", "label": "시가배당률", "value_num": "1.7",
         "value_text": None, "unit": None},
    ]
    metrics, facts = split_facts(rows)
    assert facts == [{"label": "시가배당률", "value": "1.7"}]
"""
채점 기준 테스트

채점 함수가 틀리면 점수도 틀린다 → 기준마다 '통과해야 하는 요약'과 '걸려야 하는 요약'을 넣어 확인한다.
(채점기를 채점하는 테스트)
각 테스트는 GOOD에서 '한 부분만' 바꾼 요약으로, 확인하는 기준 함수 하나만 부른다.

실행: pytest   (backend/ 폴더에서)
"""

from app.llm.grading import (
    clean_numbers,
    direction_correct,
    evidence_covers,
    grade,
    has_basis,
    has_direction,
    has_key_number,
    length_ok,
    no_advice,
    no_amount_change,
    no_unverifiable,
    plain_terms,
    yoy_basis,
)
from app.llm.summarizer import DisclosureSummary

# 입력: 양수 %(13.85)와 음수 %(-57.7)가 둘 다 있게 → 방향 검사를 양쪽으로
# v3는 전년동기(작년 같은 분기) 기준이라 입력도 전년동기대비로
MESSAGE = (
    "매출액 / 당해실적: 당기 1,952,532억원, 전년동기대비 13.85%\n"
    "당기순이익 / 당해실적: 전년동기대비 -57.7%"
)

# 11개 기준을 전부 통과하는 좋은 요약 (v3: 결론 먼저, 작년 같은 분기 기준, 해요체)
GOOD = DisclosureSummary(
    short_summary="매출이 작년 같은 분기보다 13.85% 늘었어요",
    summary=(
        "매출액은 1,952,532억원으로 작년 같은 분기보다 13.85% 늘었어요. "
        "당기순이익은 작년 같은 분기보다 57.7% 줄었어요. "
        "매출은 늘었지만 순이익은 줄었어요."
    ),
    evidence=["1,952,532억원", "13.85%", "57.7%"],
)


def with_changes(**changes) -> DisclosureSummary:
    """GOOD을 복사하면서 일부 칸만 바꾼 요약 (한 기준만 깨뜨리려고)"""
    return GOOD.model_copy(update=changes)


# ── 전체 ────────────────────────────────────────────
def test_good_summary_passes_all():
    result = grade(GOOD, MESSAGE)
    assert all(result.values()), result  # 실패하면 어느 기준이 False인지 같이 보여줌


# ── 기준 2: 방향 ────────────────────────────────────
def test_direction_wrong_up():
    """입력은 -57.7인데 '증가'라고 씀 → 걸려야 함 (기준 1은 부호를 떼서 못 잡음)"""
    out = with_changes(summary="당기순이익은 전기 대비 57.7% 증가했습니다. 좋습니다. 그렇습니다.")
    assert direction_correct(out, MESSAGE) is False


def test_direction_wrong_down():
    """입력은 +13.85인데 '감소'라고 씀 → 걸려야 함"""
    out = with_changes(summary="매출액은 전기 대비 13.85% 감소했습니다. 그렇습니다. 그렇습니다.")
    assert direction_correct(out, MESSAGE) is False


def test_direction_no_word():
    """방향 단어가 없으면 판단 불가 → 통과 (애매하면 떨어뜨리지 않음)"""
    out = with_changes(summary="당기순이익 변동률은 57.7%입니다. 그렇습니다. 그렇습니다.")
    assert direction_correct(out, MESSAGE) is True


# ── 기준 3: 근거 일치 ───────────────────────────────
def test_evidence_missing():
    """본문엔 13.85가 있는데 evidence엔 없음 → 근거 없는 숫자"""
    out = with_changes(evidence=["1,952,532억원", "57.7%"])
    assert evidence_covers(out, MESSAGE) is False


# ── 기준 4: 길이 ────────────────────────────────────
def test_length_one_sentence():
    out = with_changes(summary="매출액은 1,952,532억원입니다.")
    assert length_ok(out, MESSAGE) is False


# ── 기준 5: 투자 권유 ───────────────────────────────
def test_advice_word():
    out = with_changes(
        summary=GOOD.summary.replace("줄었어요.", "줄었으니 매수를 추천해요.")
    )
    assert no_advice(out, MESSAGE) is False


# ── 기준 6: 핵심 숫자 ───────────────────────────────
def test_no_key_number():
    out = with_changes(short_summary="매출이 늘었습니다")
    assert has_key_number(out, MESSAGE) is False


# ── 기준 7: 군더더기 ────────────────────────────────
def test_dirty_numbers():
    """v1에서 나왔던 '.00' (조원→억원 변환 흔적)"""
    out = with_changes(short_summary="매출 1,952,532.00억원")
    assert clean_numbers(out, MESSAGE) is False


# ── 기준 8: 결론 먼저 ───────────────────────────────
def test_no_direction():
    """short_summary에 숫자만 있고 늘었다/줄었다가 없음 → 결론을 알 수 없어서 걸려야 함"""
    out = with_changes(short_summary="매출 1,952,532억원")
    assert has_direction(out, MESSAGE) is False


# ── 기준 9: 전년동기 기준 ───────────────────────────
def test_qoq_compare():
    """'전기 대비'(지난 분기)로 비교함 → 칩의 전년동기 기준과 달라서 걸려야 함"""
    out = with_changes(summary=GOOD.summary.replace("작년 같은 분기보다", "전기 대비"))
    assert yoy_basis(out, MESSAGE) is False


# ── 기준 10: 확인 못 하는 표현 ──────────────────────
def test_unverifiable_word():
    """'역대 최대'는 과거 전체 기록이 입력에 없어서 확인할 수 없음 → 걸려야 함"""
    out = with_changes(summary=GOOD.summary + " 역대 최대 매출이에요.")
    assert no_unverifiable(out, MESSAGE) is False


# ── 기준 11: 쉬운 용어 ──────────────────────────────
def test_jargon_word():
    """'당기'(원문 용어)를 그대로 씀 → 초보자가 모르는 말이라 걸려야 함"""
    out = with_changes(summary=GOOD.summary.replace("매출액은", "당기 매출액은"))
    assert plain_terms(out, MESSAGE) is False


# ── 기준 12: 비교 대상 ──────────────────────────────
def test_no_basis():
    """short_summary에 '작년 같은 분기보다'가 빠짐 → 몇 %가 무엇보다 늘었는지 몰라서 걸려야 함"""
    out = with_changes(short_summary=GOOD.short_summary.replace("작년 같은 분기보다 ", ""))
    assert has_basis(out, MESSAGE) is False


# ── 기준 13: 금액 오해 없음 ─────────────────────────
def test_amount_change():
    """v3 첫 평가에서 실제로 나온 요약: '1,952,532억원 늘었어요'는 195조가 늘었다로 읽혀서 걸려야 함"""
    out = with_changes(short_summary="이번 분기 매출액 1,952,532억원 늘었어요")
    assert no_amount_change(out, MESSAGE) is False


def test_amount_change_jo_won():
    """v4: 억이 0인 금액('1조원')도 금액 오해로 잡아야 함 ('억원'만 보면 놓침)"""
    # v4부터 입력에 '1조원'처럼 억이 0인 금액이 나올 수 있다 (format_jo_eok)
    out = with_changes(short_summary="이번 분기 매출액 1조원 늘었어요")
    assert no_amount_change(out, MESSAGE) is False
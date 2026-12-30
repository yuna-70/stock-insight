"""
요약 입력·검증 함수 테스트 (LLM은 부르지 않음)

- fmt: 소수점 끝의 0 없애기(v2 .00 → v3 782.50도), None은 '없음'
- extract_numbers: 부호 떼기(v2, SK하이닉스 -58.7% 오탐 방지)
- find_unknown_numbers: 지어낸 숫자, 부분 일치('1,952'), 본문에만 있는 숫자까지 잡기
- DisclosureSummary: short_summary 끝의 마침표 지우기(v3)
- format_jo_eok: 억원 → FE 카드와 같은 조·억 글자(v4, #73)

실행: pytest   (backend/ 폴더에서)
"""

from decimal import Decimal

from app.llm.summarizer import (
    DisclosureSummary,
    extract_numbers,
    find_unknown_numbers,
    format_jo_eok,
    fmt,
)

# build_message가 만드는 모양의 입력 (검증할 때 '정답지')
# 이름표(당기·전기대비)는 v2 모양 그대로 둔다: 여기서는 숫자 검증만 보니까 이름표는 결과에 영향 없음
MESSAGE = "매출액 / 당해실적: 당기 1,952,532억원, 전기대비 13.85%, 전기대비 -58.7%"


def make_summary(short_summary: str, summary: str, evidence: list[str]) -> DisclosureSummary:
    """테스트용 요약 객체 만들기 (LLM 대신 직접)"""
    return DisclosureSummary(short_summary=short_summary, summary=summary, evidence=evidence)


# ── 입력 만들기 ───────────────────────────────────────
def test_format_jo_eok():
    """억원 숫자를 FE 카드(formatKoreanWonFromEok)와 같은 글자로"""
    assert format_jo_eok(1952500) == "195조 2,500억원"
    assert format_jo_eok(10000) == "1조원"
    assert format_jo_eok(1046154.83) == "104조 6,154.8억원"
    assert format_jo_eok(9180) == "9,180억원"
    assert format_jo_eok(Decimal("1952500.00")) == "195조 2,500억원"


def test_format_jo_eok_rounding_matches_fe():
    """소수 둘째 자리가 5일 때도 FE toFixed(1)과 같은 결과 (node로 확인한 값)"""
    assert format_jo_eok(123.45) == "123.5억원"            # 지금 round()는 123.4
    assert format_jo_eok(1046154.85) == "104조 6,154.8억원"  # str()을 거쳐 반올림하면 6,154.9


# ── fmt ─────────────────────────────────────────────
def test_fmt_none():
    """값이 없으면 '없음' (LLM이 0으로 착각하지 않게)"""
    assert fmt(None, "억원") == "없음"


def test_fmt_eok_to_jo_eok():
    """v4: 억원은 FE 카드와 같은 조·억 글자로 (.00도 사라진다)"""
    assert fmt(Decimal("1952500.00"), "억원") == "195조 2,500억원"


def test_fmt_drop_trailing_zero():
    """v3: DB에서 Decimal('782.50')로 와도 끝의 0을 지운다 (LLM이 782.50%를 그대로 베끼던 문제)"""
    assert fmt(Decimal("782.50"), "%") == "782.5%"


def test_fmt_keep_real_decimal():
    """진짜 소수는 그대로"""
    assert fmt(Decimal("13.85"), "%") == "13.85%"


# ── extract_numbers ─────────────────────────────────
def test_extract_numbers():
    """쉼표가 든 금액과 소수 %를 각각 하나의 숫자로 뽑는다"""
    assert extract_numbers("당기 1,952,532억원, 13.85%") == {"1,952,532", "13.85"}


def test_extract_numbers_drops_sign():
    """v2: 부호를 떼고 크기만 (방향은 채점에서 따로)"""
    assert extract_numbers("전기대비 -58.7%") == {"58.7"}


# ── find_unknown_numbers ────────────────────────────
def test_verify_pass():
    """입력에 있는 숫자만 쓰면 통과"""
    out = make_summary(
        "매출 1,952,532억원",
        "매출은 1,952,532억원으로 전기 대비 13.85% 늘었습니다.",
        ["1,952,532억원", "13.85%"],
    )
    assert find_unknown_numbers(out, MESSAGE) == []


def test_verify_made_up():
    """본문(summary)에만 지어낸 숫자 → 잡아야 함 (evidence만 보면 놓침)"""
    out = make_summary(
        "매출 1,952,532억원",
        "영업이익은 9,999,999억원입니다.",
        ["1,952,532억원"],
    )
    assert find_unknown_numbers(out, MESSAGE) == ["9,999,999"]


def test_verify_partial_number():
    """진짜 숫자의 일부('1,952')는 다른 숫자 → 잡아야 함 (in 비교였다면 통과해버림)"""
    out = make_summary(
        "매출 1,952억원",
        "매출은 1,952,532억원입니다.",
        ["1,952,532억원"],
    )
    assert find_unknown_numbers(out, MESSAGE) == ["1,952"]


def test_verify_decrease_word():
    """v2: '-58.7%'를 '58.7% 감소'로 바꿔 써도 통과 (v1에선 오탐으로 실패했던 경우)"""
    out = make_summary(
        "이익 58.7% 감소",
        "법인세차감전이익은 전기 대비 58.7% 감소했습니다.",
        ["58.7%"],
    )
    assert find_unknown_numbers(out, MESSAGE) == []


# ── DisclosureSummary ───────────────────────────────
def test_short_summary_strip_period():
    """v3: LLM이 short_summary 끝에 마침표를 붙여도 지운다 (목록 한 줄은 마침표 없이 통일)"""
    out = make_summary(
        "작년 같은 분기보다 매출이 13.85% 늘었어요.",
        "요약 본문이에요.",
        ["13.85%"],
    )
    assert out.short_summary == "작년 같은 분기보다 매출이 13.85% 늘었어요"
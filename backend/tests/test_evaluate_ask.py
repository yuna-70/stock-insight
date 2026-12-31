"""
evaluate_ask.py의 리포트 테스트 (LLM·DB 없이)

print_report가 금지 표현을 찾은 줄, 필수 표현이 빠진 줄(#81)을 화면에 찍는지 확인한다.
(#77에서 금지 표현 줄을 print 뒤에 붙여서, 찾아 놓고도 안 보이던 버그가 있었다)
"""
from scripts.evaluate_ask import find_banned, is_required_missing, print_report


# ── 도우미: run_once가 돌려주는 한 줄 모양 ─────────────
def make_row(**changes) -> dict:
    """정상 통과한 한 줄을 만들고, 바꿀 칸만 덮어쓴다"""
    row = {
        "id": "answered-07", "run": 1, "error": "",
        "expected": "answered", "status": "answered", "status_ok": True,
        "has_sources": True, "safe_answer": False, "seconds": 1.0,
        "banned_found": [],
        "required_missing": False,
    }
    return {**row, **changes}


# ── print_report ──────────────────────────────────────
def test_print_report_shows_banned(capsys):
    """금지 표현이 나온 줄은 [틀린 줄]에 찍힌다 (status가 맞아도)"""
    print_report([make_row(banned_found=["보내 주"])])

    out = capsys.readouterr().out
    assert "answered-07 #1: 금지 표현 ['보내 주']" in out
    assert "없음 ✅" not in out


def test_print_report_no_problem(capsys):
    """status가 맞고 금지 표현도 없으면 '없음 ✅'"""
    print_report([make_row()])

    out = capsys.readouterr().out
    assert "없음 ✅" in out
    assert "금지 표현" not in out


def test_print_report_shows_required_missing(capsys):
    """꼭 있어야 할 말(required_any)이 하나도 없으면 [틀린 줄]에 찍힌다 (#81)"""
    print_report([make_row(required_missing=True)])

    out = capsys.readouterr().out
    assert "answered-07 #1: 필수 표현 없음" in out
    assert "없음 ✅" not in out


def test_required_missing_when_none_found():
    assert is_required_missing("기준일을 확인할 수 없어요", ["11월 30일", "11.30"]) is True


def test_required_ok_when_one_found():
    assert is_required_missing("2026년 11월 30일에 주주면 받아요", ["11월 30일", "11.30"]) is False


def test_required_skipped_when_empty():
    """required_any가 없는 케이스(refused 등)는 검사하지 않는다"""
    assert is_required_missing("아무 답", []) is False


def test_find_banned_common_markdown():
    """케이스에 banned가 없어도 공통 금지 표현(**)은 잡는다 (#89)"""
    assert find_banned("기준일은 **2026년 11월 30일**이에요", []) == ["**"]


def test_find_banned_case_words():
    """케이스별 금지 표현도 그대로 잡는다 (#77)"""
    assert find_banned("원문을 보내 주시면 풀어 드릴게요", ["보내 주"]) == ["보내 주"]


def test_find_banned_none():
    assert find_banned("기준일은 2026년 11월 30일이에요", ["보내 주"]) == []

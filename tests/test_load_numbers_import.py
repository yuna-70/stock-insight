"""scripts.load_numbers를 -m으로 실행할 때의 import 회귀 테스트."""

import importlib
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent


def test_load_numbers_module_importable():
    """scripts.load_numbers가 패키지 경로로 import 되어야 한다 (#25)."""
    module = importlib.import_module("scripts.load_numbers")
    assert callable(module.fetch_table_rows)
    assert callable(module.parse_earnings)


def test_load_numbers_runs_with_dash_m():
    """python -m scripts.load_numbers 실행이 ModuleNotFoundError 없이 시작된다."""
    result = subprocess.run(
        [sys.executable, "-m", "scripts.load_numbers"],
        cwd=REPO_ROOT,
        capture_output=True,
        text=True,
        timeout=60,
    )
    assert "ModuleNotFoundError" not in result.stderr
    assert "No module named 'explore_numbers'" not in result.stderr

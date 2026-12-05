"""
현재 FastAPI 앱의 OpenAPI 명세를 yaml 파일로 뽑는다

specs/api/openapi.yaml의 시작점을 만들 때 쓴다.
실행: python -m scripts.export_openapi  (backend/ 폴더에서)
"""

from pathlib import Path

import yaml

from app.main import app

# ── 설정 ─────────────────────────────────────────
# 터미널 위치가 아니라 이 파일 위치를 기준으로 경로를 잡는다
ROOT_DIR = Path(__file__).resolve().parents[2]   # backend/scripts/ → backend/ → 저장소 맨 위
OUTPUT = ROOT_DIR / "specs" / "api" / "openapi.yaml"


def export_openapi() -> Path:
    """FastAPI가 만든 명세를 yaml로 저장하고, 저장한 경로를 돌려준다."""
    spec = app.openapi()   # /docs가 읽는 것과 같은 명세 (dict)
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)

    # allow_unicode: 한글을 \uXXXX로 바꾸지 않고 그대로 쓴다
    # sort_keys=False: 키를 정렬하지 않는다 → API 순서가 그대로, 다시 돌려도 같은 파일
    with OUTPUT.open("w", encoding="utf-8") as f:
        yaml.dump(spec, f, allow_unicode=True, sort_keys=False)
    return OUTPUT


if __name__ == "__main__":
    path = export_openapi()
    print(f"저장: {path}")
    print(f"API {len(app.openapi()['paths'])}개")
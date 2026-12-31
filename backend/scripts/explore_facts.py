"""
비실적 공시(배당 결정 등) 원문 탐색 스크립트

공시 원문(document.xml)의 표를 줄 단위로 찍어서
어떤 항목이 어떤 모양으로 들어 있는지 확인한다. (DB에는 쓰지 않는다)

실행: python -m scripts.explore_facts 공시번호 [공시번호 ...]  (backend/ 폴더에서)
"""

import os
import sys

from dotenv import load_dotenv

from scripts.explore_numbers import fetch_table_rows


load_dotenv()
API_KEY = os.getenv("DART_API_KEY")
if not API_KEY:
    raise SystemExit(".env에서 DART_API_KEY를 찾을 수 없습니다.")


def main():
    rcept_nos = sys.argv[1:]
    if not rcept_nos:
        raise SystemExit("공시번호를 하나 이상 넣어 주세요.")

    for rcept_no in rcept_nos:
        print(f"\n===== {rcept_no} =====")
        rows = fetch_table_rows(API_KEY, rcept_no)
        for i, row in enumerate(rows):
            print(i, row)


if __name__ == "__main__":
    main()
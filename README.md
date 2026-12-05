# stock-insight

DART 실적 공시를 숫자로 정리하고, LLM이 그 숫자만 가지고 짧게 요약해 주는 공시 분석 서비스입니다.

## 만든 이유

주식을 하면서 공시를 직접 읽어 보려 했지만 쉽지 않았습니다.
공시는 길고 표가 복잡한 데다 '영업(잠정)실적', '기재정정' 같은 용어가 많습니다. 같은 매출액이라도 회사마다 단위(백만원, 억원, 조원)가 달라서 숫자를 그대로 비교하기도 힘들었습니다.

stock-insight는 공시 원문을 열지 않아도 어떤 내용인지 파악할 수 있게 하는 것을 목표로 합니다.

## 핵심 설계: 숫자는 코드가, 해석은 LLM이

LLM은 문장은 자연스럽게 쓰지만 숫자를 바꾸거나 직접 계산하다가 틀릴 수 있어서 역할을 나눴습니다.

1. **숫자 정리**: 공시 원문 표를 코드로 파싱하고, 단위를 억원으로 통일해 저장
2. **요약**: LLM에는 저장된 숫자만 전달하고, 단위 변환이나 계산은 하지 않도록 지시
3. **검증**: 요약 속 숫자를 입력 숫자와 집합으로 비교해, 입력에 없는 숫자가 하나라도 있으면 저장하지 않음

구조, 데이터 모델, API, LLM 설계는 [기술 설계서](docs/design.md)에 정리했습니다.

## 결과

| 항목 | 내용 |
|---|---|
| 수집 | 상장사 약 4,000곳 (2026-11-25 기준 4,021곳), 공시 95건 (삼성전자·SK하이닉스, 2026.08.25 ~ 11.25) |
| 파싱 | 실적 숫자 200줄, 단위 3종(백만원·억원·조원)을 억원으로 통일 |
| 요약 검증 | 프롬프트 v1 → v2 수정 후 첫 실행 통과 3/4 → 4/4 |
| 반복 평가 | 함정 공시 4건 × 3회 = 12회, 숫자 검증과 채점 기준 7개 모두 통과 |
| 테스트 | pytest 53개 (파싱, 분류, 요약 검증, API, 채점) |

## 트러블슈팅

| 문제 | 해결 | 결과 |
|---|---|---|
| [공시마다 금액 단위가 달라 숫자가 틀리게 저장될 수 있음](https://github.com/yuna-70/stock-insight/issues/19) | 표의 '단위' 칸을 읽어 억원으로 변환, 처음 보는 단위는 에러 | 단위 3종 통일 |
| [주주환원 공시가 너무 넓게 분류됨](https://github.com/yuna-70/stock-insight/issues/17) | 단어가 아니라 공시의 목적으로 분류 기준 변경 | 8건 → 3건, 회귀 테스트 추가 |
| [감소율을 맞게 쓴 요약이 숫자 검증에서 떨어짐](https://github.com/yuna-70/stock-insight/issues/21) | 숫자 검증은 부호 없이 비교, 증감 방향은 채점 기준으로 분리 | 3/4 → 4/4 |

각 링크에 재현 단계, 원인, 해결 과정과 관련 커밋이 있습니다.

## 빠른 시작

```bash

# 0. 백엔드 폴더로 이동 (아래 명령은 모두 backend/에서 실행)
cd backend

# 1. 패키지 설치
pip install -r requirements.txt

# 2. .env 작성 (backend/.env.example 참고, backend/.env로 저장)

# 3. DB 실행 및 테이블 생성
docker run -d --name stock-insight-db -e POSTGRES_PASSWORD=<비밀번호> -e POSTGRES_DB=stock_insight -p 5432:5432 postgres:16
docker exec -i stock-insight-db psql -U postgres -d stock_insight < sql/schema.sql

# 4. 데이터 적재 (순서대로 실행)
python -m scripts.load_corps
python -m scripts.load_disclosures
python -m scripts.load_numbers
python -m scripts.load_summaries

# 5. 서버 실행 후 http://127.0.0.1:8000/docs 접속
uvicorn app.main:app --reload
```

```bash
# 테스트, 요약 평가 (backend/에서)
pytest
python -m scripts.evaluate_summaries
```

## API

| Method | URL | 설명 |
|---|---|---|
| GET | `/stocks` | 공시를 모으고 있는 종목 목록 |
| GET | `/stocks/{stock_code}/disclosures` | 종목별 공시 목록 (`type`, `start`, `end`로 필터) |
| GET | `/disclosures/recent` | 지원 종목 전체의 최근 공시와 최근 7일 공시 수 |
| GET | `/disclosures/{rcept_no}` | 공시 상세 (파싱한 숫자, 요약, 근거) |
| GET | `/health` | 서버 상태 확인 |

요청·응답 예시는 서버 실행 후 `/docs` 또는 [기술 설계서 7장](docs/design.md#7-api-명세)에서 볼 수 있습니다.

## 구조

```
OpenDART API
   ↓ load_corps         상장사 목록 저장
   ↓ load_disclosures   공시 목록 저장, 제목으로 유형 분류
   ↓ load_numbers       실적 공시 표 파싱, 단위 억원 통일
   ↓ load_summaries     LLM 요약 → 숫자 검증 통과한 것만 저장
PostgreSQL
   ↓
FastAPI              공시 목록 / 공시 상세 조회
```

```
stock-insight/
├── backend/
│   ├── app/
│   │   ├── api/           # API 라우터
│   │   ├── services/      # 조회 로직 (SQL)
│   │   ├── llm/           # 요약, 숫자 검증, 채점 기준
│   │   ├── db.py
│   │   └── main.py
│   ├── scripts/           # 수집·적재·평가 스크립트
│   ├── sql/schema.sql     # 테이블 정의
│   └── tests/             # pytest
├── frontend/              # 화면 (Vite + React)
├── specs/                 # 화면 명세 · API 계약 · Storybook
└── docs/
    ├── design.md          # 기술 설계서
    └── eval/              # 프롬프트 버전별 평가 결과
```

## 기술 스택

| 구분 | 기술 |
|---|---|
| Language | Python |
| 수집 | OpenDART API, requests, BeautifulSoup |
| DB | PostgreSQL 16 (Docker), psycopg3 |
| API | FastAPI, uvicorn |
| LLM | PydanticAI (OpenAI), 구조화 출력 |
| Test | pytest, FastAPI TestClient |

## 문서와 진행 상황

| 문서 | 내용 |
|---|---|
| [기술 설계서](docs/design.md) | 구조, 데이터 흐름, 데이터 모델, API, LLM 설계, 예외 처리, 대안 검토 |
| [프로젝트 보드 · 버전별](https://github.com/users/yuna-70/projects/1/views/1) | 버전별로 묶은 작업 목록 |
| [프로젝트 보드 · 진행 상황](https://github.com/users/yuna-70/projects/1/views/2) | 할 일 / 진행 중 / 완료 칸반 |
| [마일스톤](https://github.com/yuna-70/stock-insight/milestones) | 버전별 목표와 완료 기준 |
| [결정 기록](docs/decisions.md) | 고민했던 것들과 그렇게 정한 이유 |

현재 v1.0(공시 요약 MVP)을 마쳤고, v1.1 기반 정리 → v1.2 API 정리 → v1.3 화면 → v1.4 배포 순서로 진행하고 있습니다.

## 한계

- 대상 기업이 2곳이고, 요약은 실적 공시만 지원합니다.
- 요약 평가 세트가 공시 4건으로 작습니다.
- 아직 배포하지 않았고 로컬에서 실행합니다.

다음 계획은 [마일스톤](https://github.com/yuna-70/stock-insight/milestones)에서 볼 수 있습니다.

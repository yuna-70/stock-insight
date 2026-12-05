# stock-insight 기술 설계서

| 항목 | 내용 |
|---|---|
| 작성자 | 강유나 |
| 상태 | v1.0 완료 · v1.1~v1.4 진행 중 |
| 최종 수정 | 2026-12-04 |
| 관련 문서 | [README](../README.md) · [결정 기록](decisions.md) · [평가 결과](eval/) |

## 요약

- DART 실적 공시의 숫자를 코드로 추출해 억원으로 통일하고, LLM은 그 숫자만 받아 요약합니다.
- 요약에 입력에 없는 숫자가 하나라도 있으면 저장하지 않습니다.
- 무거운 작업(DART 호출, 파싱, LLM 요약)은 수집 단계에서 미리 끝내고, API는 DB에서 꺼내기만 합니다.
- 함정 공시 4건 × 3회 반복 평가에서 채점 기준 7개를 모두 통과했습니다 (12/12).
- 다음은 API 응답 모양 확정(v1.2) → React 화면(v1.3) → 배포(v1.4)입니다.

---

## 1. 배경

실적 공시는 표가 길고 '영업(잠정)실적', '기재정정' 같은 용어가 많아서 바로 읽기 어렵습니다. 회사마다 금액 단위도 백만원, 억원, 조원으로 달라서 숫자를 비교하기도 어렵습니다.

LLM에게 원문을 그대로 요약시키면 문장은 자연스럽지만, 숫자를 바꾸거나 계산하다 틀릴 수 있습니다. 사용자는 그걸 알아챌 방법이 없기 때문에, 숫자를 다루는 일과 문장을 쓰는 일을 나누기로 했습니다.

## 2. 목표 / 비목표

| 목표 | 비목표 |
|---|---|
| 실적 숫자를 코드로 정확하게 추출하고 억원으로 통일 | 매수·매도 추천, 주가 전망 |
| 추출한 숫자만으로 LLM 요약 생성 (목록용 한 줄 + 상세 3~4문장) | 실시간 시세 (이용 계약 필요, v3.0에서 검토) |
| 입력에 없는 숫자가 들어간 요약은 저장하지 않음 | 요청 시점의 실시간 요약 생성 |
| 공시 목록과 상세를 API로 제공 | 공시 용어 풀이 화면 (요약이 이미 쉬운 말로 풀어 줌) |

## 3. 현재 범위 (v1.0)

| 항목 | 값 |
|---|---|
| 대상 회사 | 삼성전자, SK하이닉스 |
| 수집 기간 | 2026-08-25 ~ 2026-11-25 |
| 요약 대상 | 실적 공시 (`영업(잠정)실적`) |
| 데이터 규모 | 상장사 4,021곳 · 공시 95건 · 실적 숫자 200개 |

두 회사만으로도 억원·백만원·조원 세 가지 단위와 정정 공시를 모두 다룰 수 있어서, 범위를 넓히기 전에 정확도부터 확인하기로 했습니다.

---

## 4. 전체 구조

### 4.1 현재 (v1.0)

```mermaid
flowchart LR
    subgraph collect["수집 파이프라인 (스크립트, 미리 실행)"]
        A[load_corps] --> B[load_disclosures]
        B --> C[load_numbers]
        C --> D[load_summaries]
    end
    DART[(OpenDART API)] --> A
    DART --> B
    DART --> C
    LLM[(LLM API)] <--> D
    A --> DB[(PostgreSQL)]
    B --> DB
    C --> DB
    D --> DB
    DB --> API[FastAPI]
    API --> U[사용자 / API 클라이언트]
```

수집 스크립트 네 개를 순서대로 실행하면 DB가 채워지고, FastAPI는 그 DB만 읽습니다. API 요청 중에는 DART나 LLM을 호출하지 않습니다.

### 4.2 다음 (v1.3~v1.4)

```mermaid
flowchart LR
    U[브라우저] --> FE[React + Vite<br/>Vercel]
    FE -- JSON / HTTPS --> API[FastAPI<br/>Render]
    API --> DB[(PostgreSQL)]
    SCH[스케줄러<br/>하루 1회] --> P[수집 파이프라인]
    P --> DB
```

- 화면은 React로 분리하고, 백엔드는 JSON API만 제공합니다.
- 프론트엔드와 백엔드의 주소가 달라지므로 CORS 설정이 필요합니다.
- 수집 파이프라인은 그대로 두고 스케줄러로 하루 한 번 실행합니다.

### 4.3 코드 구조

| 경로 | 역할 |
|---|---|
| `backend/app/main.py` | FastAPI 앱 생성, 라우터 연결, `/health` |
| `backend/app/api/` | 요청 주소와 상태코드 처리 |
| `backend/app/services/` | SQL 실행, 응답 모양 조립 (FastAPI에 의존하지 않음) |
| `backend/app/db.py` | DB 연결 함수 |
| `backend/app/llm/summarizer.py` | LLM 입력 생성, 요약 호출, 숫자 검증 |
| `backend/app/llm/grading.py` | 요약 채점 기준 7개 |
| `backend/scripts/load_*.py` | 수집 파이프라인 4단계 |
| `backend/scripts/explore_numbers.py` | 실적 표 파싱 함수 |
| `backend/scripts/evaluate_summaries.py` | 반복 평가 |
| `backend/sql/schema.sql` | 테이블 정의 |

`api`와 `services`를 나눈 덕분에 API 테스트에서 서비스 함수만 바꿔 끼워 DB 없이 테스트할 수 있습니다. 또 요약 스크립트가 API의 `get_disclosure`를 그대로 쓰기 때문에, LLM에 들어가는 숫자와 사용자가 보는 숫자가 항상 같습니다.

---

## 5. 데이터 흐름

### 5.1 수집

| 순서 | 스크립트 | 입력 | 처리 | 결과 |
|---|---|---|---|---|
| 1 | `load_corps` | `corpCode.xml` (ZIP) | 종목코드가 있는 상장사만 저장 | `corps` 4,021행 |
| 2 | `load_disclosures` | `list.json` | 마지막 페이지까지 수집, 제목으로 유형 분류 | `disclosures` 95행 |
| 3 | `load_numbers` | `document.xml` | 실적 표 파싱, 금액을 억원으로 변환 | `disclosure_numbers` 200행 |
| 4 | `load_summaries` | DB의 숫자 | LLM 요약 → 숫자 검증 → 통과한 것만 저장 | `summaries` |

- **여러 번 실행해도 결과가 같음**: 회사·공시는 `ON CONFLICT`로 갱신, 숫자는 공시마다 지우고 다시 넣기, UNIQUE 제약으로 한 번 더 방어
- **모으기와 저장 분리**: DART·LLM 호출로 먼저 다 모은 뒤 트랜잭션 하나로 저장. 느린 응답을 기다리는 동안 DB 연결을 잡지 않고, 중간에 실패해도 반쯤 저장된 상태가 남지 않음
- **이미 요약한 공시는 건너뜀**: 같은 모델·프롬프트 버전으로 만든 요약이 있으면 생략, `--force`로 다시 생성

### 5.2 요청

```mermaid
sequenceDiagram
    participant C as 클라이언트
    participant A as api/disclosures.py
    participant S as services/disclosure_service.py
    participant D as PostgreSQL
    C->>A: GET /disclosures/{rcept_no}
    A->>S: get_disclosure(rcept_no)
    S->>D: 공시 + 회사명 (JOIN)
    S->>D: 파싱 숫자
    S->>D: 최신 요약 (DISTINCT ON)
    S-->>A: dict 또는 None
    A-->>C: 200 JSON / 404
```

요약을 요청 시점에 만들지 않는 이유는 세 가지입니다. 응답이 몇 초씩 걸리고, 같은 공시를 볼 때마다 비용이 들고, 검증을 통과한 요약만 골라 보여 줄 수 없기 때문입니다.

### 5.3 공시 유형 분류

| 유형 | 제목에 포함된 단어 |
|---|---|
| 실적 | `영업(잠정)실적` |
| 회사계획 | `장래사업` |
| 주주환원 | `배당결정`, `자기주식취득결정`, `자기주식소각결정` |
| 기타 | 위에 해당하지 않음 |

처음에는 '배당', '자기주식'만 보고 분류해서 주주환원이 8건 나왔는데, 그중 5건은 배당 절차 안내나 자기주식 처분 공시였습니다. 단어가 아니라 공시의 목적으로 기준을 바꿔 3건이 됐고, 잘못 분류됐던 5건은 테스트로 남겼습니다. ([#17](https://github.com/yuna-70/stock-insight/issues/17))

---

## 6. 데이터 모델

```mermaid
erDiagram
    corps ||--o{ disclosures : has
    disclosures ||--o{ disclosure_numbers : has
    disclosures ||--o{ summaries : has
    corps {
        varchar corp_code PK "DART 회사 고유번호 (8자리)"
        varchar stock_code "종목코드 (6자리)"
        varchar corp_name "회사명"
    }
    disclosures {
        varchar rcept_no PK "접수번호 (14자리)"
        varchar corp_code FK "회사 고유번호"
        varchar report_nm "공시 제목"
        date rcept_dt "접수일"
        varchar type "공시 유형 (실적·회사계획·주주환원·기타)"
    }
    disclosure_numbers {
        serial id PK "일련번호"
        varchar rcept_no FK "접수번호"
        varchar item "항목 (매출액·영업이익 등)"
        varchar scope "당해실적 / 누계실적"
        varchar period "당기·전기·전년동기 등"
        numeric value "금액 또는 증감률 (없으면 NULL)"
        varchar unit "억원 / %"
    }
    summaries {
        serial id PK "일련번호"
        varchar rcept_no FK "접수번호"
        varchar short_summary "목록용 한 줄 요약"
        text summary "상세 요약"
        jsonb evidence "근거 문장 목록"
        varchar model "요약에 쓴 모델"
        varchar prompt_version "프롬프트 버전"
        timestamp created_at "요약 만든 시각"
    }
```

| 결정 | 이유 |
|---|---|
| 코드값(`corp_code`, `stock_code`, `rcept_no`)은 VARCHAR | `00126380`처럼 앞자리 0 보존 |
| 회사명은 `corps`에만 저장 | 사명이 바뀌어도 한 곳만 수정 |
| `rcept_dt`는 DATE | 기간 조회를 정확하게 |
| 원문의 `-`는 NULL | `-`(값 없음)와 0(0원)은 다른 의미 |
| `value`는 NUMERIC | 단위 변환 시 소수 오차 방지 |
| `UNIQUE (rcept_no, item, scope, period)` | 같은 숫자 중복 저장 방지 |
| `evidence`는 JSONB | 개수가 정해지지 않은 근거 목록 |
| `UNIQUE (rcept_no, model, prompt_version)` | 같은 조건이면 덮어쓰고, 모델·프롬프트가 바뀌면 새로 쌓아 비교 |

숫자는 항목마다 컬럼을 만드는 대신 숫자 하나를 한 줄로 저장했습니다. 항목별 컬럼 방식은 공시 종류가 늘어날 때마다 테이블을 바꿔야 하기 때문입니다. 대신 응답을 만들 때 원문 표 모양으로 다시 묶습니다 (공시 한 건 50줄 → 10줄).

---

## 7. API 명세

### 7.1 엔드포인트

| 메서드 | 경로 | 설명 |
|---|---|---|
| GET | `/stocks` | 지원 종목 목록 (홈 · 검색) |
| GET | `/stocks/{stock_code}/disclosures` | 종목의 공시 목록 |
| GET | `/disclosures/recent` | 지원 종목 전체의 최근 공시와 이번 주 건수 (홈) |
| GET | `/disclosures/{rcept_no}` | 공시 상세 (숫자 표, 요약, 근거) |
| GET | `/health` | 서버 상태 확인 |

최신 명세는 서버의 `/docs`에서 볼 수 있습니다. 칸 이름과 설명은 `backend/app/schemas.py`의 응답 모델이 원본이고, 아래 표는 그 내용을 옮긴 것입니다.

### 7.2 공시 목록

`GET /stocks/{stock_code}/disclosures` · 응답 모델 `DisclosureList`

| 파라미터 | 위치 | 기본값 | 설명 |
|---|---|---|---|
| `stock_code` | path | | 종목코드 6자리 |
| `type` | query | 실적·회사계획·주주환원 | 공시 유형 (기본: 기타 제외). 실적 · 회사계획 · 주주환원 · 기타 중 하나 |
| `start` | query | `end` − 90일 | `YYYY-MM-DD` |
| `end` | query | 오늘 | `YYYY-MM-DD` |

```json
{
  "stock_code": "005930",
  "corp_name": "삼성전자",
  "disclosures": [
    {
      "rcept_no": "20261029800087",
      "rcept_dt": "2026-10-29",
      "report_nm": "연결재무제표기준영업(잠정)실적(공정공시)",
      "type": "실적",
      "dart_url": "https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261029800087",
      "summary": "매출 1,952,532억원·영업이익 1,074,405억원, 전년 대비 급증"
    }
  ]
}
```

| 필드 | 타입 | 설명 |
|---|---|---|
| `stock_code` | string | 종목코드 6자리 |
| `corp_name` | string | 회사명 |
| `disclosures` | DisclosureItem[] | 최신순 공시 목록. 0건이면 빈 목록 |

**DisclosureItem** (목록 안의 공시 하나)

| 필드 | 타입 | 설명 |
|---|---|---|
| `rcept_no` | string | DART 접수번호 14자리 |
| `rcept_dt` | date | 접수일 |
| `report_nm` | string | 공시 제목 |
| `type` | string | 공시 유형. 실적 · 회사계획 · 주주환원 · 기타 중 하나 |
| `dart_url` | string | DART 원문 링크 |
| `summary` | string \| null | 목록용 한 줄 요약. 아직 없으면 null |

| 상태 | 조건 |
|---|---|
| 200 | 정상 (기간 내 0건이어도 빈 목록으로 200) |
| 404 | 없는 종목코드 |
| 422 | 날짜 형식 오류, 정해진 값이 아닌 `type` |

### 7.3 공시 상세

`GET /disclosures/{rcept_no}` · 응답 모델 `DisclosureDetail`

```json
{
  "rcept_no": "20261029800087",
  "rcept_dt": "2026-10-29",
  "report_nm": "연결재무제표기준영업(잠정)실적(공정공시)",
  "type": "실적",
  "dart_url": "https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261029800087",
  "corp_name": "삼성전자",
  "numbers": [
    {
      "item": "매출액",
      "scope": "누계실적",
      "unit": "억원",
      "current": 5006261,
      "previous": null,
      "previous_change_pct": null,
      "year_ago": 2397686,
      "year_ago_change_pct": 108.8
    }
  ],
  "summary": "상세용 3~4문장 요약 (없으면 null)",
  "evidence": ["5,006,261억원", "108.80%"],
  "summary_info": {
    "model": "요약에 쓴 모델 이름",
    "prompt_version": "v2",
    "created_at": "2026-11-28T12:30:04"
  },
  "disclaimer": "투자 권유가 아니며, 판단의 근거는 원문 공시를 확인하세요."
}
```

| 필드 | 타입 | 설명 |
|---|---|---|
| `rcept_no` | string | DART 접수번호 14자리 |
| `rcept_dt` | date | 접수일 |
| `report_nm` | string | 공시 제목 |
| `type` | string | 공시 유형. 실적 · 회사계획 · 주주환원 · 기타 중 하나 |
| `dart_url` | string | DART 원문 링크 |
| `corp_name` | string | 회사명 |
| `numbers` | NumberRow[] | 실적 표. 실적이 아닌 공시는 빈 목록 |
| `summary` | string \| null | 상세 요약 3~4문장. 없거나 숫자 검증에 실패하면 null |
| `evidence` | string[] | 요약에 쓴 숫자를 원문 그대로 옮긴 근거 |
| `summary_info` | SummaryInfo \| null | 요약을 만든 모델 · 프롬프트 버전 · 시각 |
| `disclaimer` | string | 투자 권유가 아니라는 안내 문구 |

**NumberRow** (실적 표의 한 줄. 돈은 억원, 증감률은 %)

| 필드 | 타입 | 설명 |
|---|---|---|
| `item` | string | 항목 (매출액, 영업이익 등) |
| `scope` | string | 당해실적 또는 누계실적 |
| `unit` | string | 금액 단위. 항상 억원 |
| `current` | number \| null | **당기** 금액 |
| `previous` | number \| null | **전기** 금액 |
| `previous_change_pct` | number \| null | **전기대비** 증감률(%). 음수면 감소 |
| `year_ago` | number \| null | **전년동기** 금액 |
| `year_ago_change_pct` | number \| null | **전년동기대비** 증감률(%). 음수면 감소 |

원문에 `-`(값 없음)로 적힌 칸은 null입니다. 0과 뜻이 달라서 0으로 채우지 않습니다. 누계실적은 원문에 전기 값이 없어서 `previous`와 `previous_change_pct`가 null입니다.

**SummaryInfo**

| 필드 | 타입 | 설명 |
|---|---|---|
| `model` | string | 요약을 만든 LLM 모델 이름 |
| `prompt_version` | string | 프롬프트 버전 (v1, v2 ...) |
| `created_at` | datetime | 요약을 만든 시각 (지금은 시간대 표시 없는 UTC, #8에서 정리 예정) |

| 상황 | 응답 |
|---|---|
| 실적이 아닌 공시 | `numbers`는 빈 목록 |
| 요약이 없거나 검증 실패 | `summary`, `summary_info`는 null, `evidence`는 빈 목록 |
| 없는 접수번호 | 404 |

모든 상세 응답에는 DART 원문 링크와 안내 문구가 들어갑니다.

### 7.4 지원 종목

`GET /stocks` · 응답 모델 `StockList`

`corps`에는 상장사가 4,000곳 넘게 있지만, 공시를 모으고 있는 종목만 돌려줍니다 (공시가 하나라도 있는 회사).

```json
{
  "stocks": [
    { "stock_code": "000660", "corp_name": "SK하이닉스" },
    { "stock_code": "005930", "corp_name": "삼성전자" }
  ]
}
```

| 필드 | 타입 | 설명 |
|---|---|---|
| `stocks` | StockItem[] | 공시를 모으고 있는 종목. 종목코드 순 |
| `stocks[].stock_code` | string | 종목코드 6자리 |
| `stocks[].corp_name` | string | 회사명 |

| 상태 | 조건 |
|---|---|
| 200 | 정상 (0개여도 빈 목록으로 200) |

### 7.5 최근 공시 (홈)

`GET /disclosures/recent` · 응답 모델 `RecentDisclosureList`

| 파라미터 | 위치 | 기본값 | 설명 |
|---|---|---|---|
| `limit` | query | 5 | 몇 건 가져올지. 1~20 |
| `type` | query | 실적·회사계획·주주환원 | 공시 유형. 실적 · 회사계획 · 주주환원 · 기타 중 하나 |

지원 종목 전체에서 최근 90일 공시를 최신순으로 `limit`건 돌려줍니다. 목록은 `limit`건만 오기 때문에 이번 주 건수는 서버가 따로 세서 `week_count`로 줍니다.

```json
{
  "week_count": 3,
  "disclosures": [
    {
      "rcept_no": "20261029800087",
      "rcept_dt": "2026-10-29",
      "report_nm": "연결재무제표기준영업(잠정)실적(공정공시)",
      "type": "실적",
      "dart_url": "https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261029800087",
      "summary": "매출 1,952,532억원·영업이익 1,074,405억원, 전년 대비 급증",
      "corp_name": "삼성전자",
      "stock_code": "005930"
    }
  ]
}
```

| 필드 | 타입 | 설명 |
|---|---|---|
| `week_count` | integer | 최근 7일 공시 수. 없으면 0 |
| `disclosures` | RecentDisclosureItem[] | 지원 종목 전체의 최근 공시. 최신순 |

**RecentDisclosureItem**은 7.2의 DisclosureItem에 아래 두 칸이 더 붙습니다. 여러 종목이 섞여 나와서 카드마다 어느 회사인지 알아야 하기 때문입니다.

| 필드 | 타입 | 설명 |
|---|---|---|
| `corp_name` | string | 회사명 |
| `stock_code` | string | 종목코드 6자리 |

| 상태 | 조건 |
|---|---|
| 200 | 정상 (0건이어도 빈 목록으로 200) |
| 422 | `limit`이 1~20 밖, 정해진 값이 아닌 `type` |

`/disclosures/recent`는 라우터에서 `/disclosures/{rcept_no}`보다 위에 둡니다. 아래에 두면 `recent`를 접수번호로 읽어서 404가 납니다.

### 7.6 v1.2에서 바꿀 부분

| 변경 | 이유 | 상태 |
|---|---|---|
| Pydantic 응답 모델 추가 | 응답 모양을 코드로 확정하고 `/docs`에 정확히 표시. 프론트엔드의 기준이 됨 | 완료 ([#27](https://github.com/yuna-70/stock-insight/issues/27)) |
| 숫자 키를 영어로 변경 | 한글 키는 JavaScript에서 쓰기 불편함. DB는 한글 그대로 두고 응답을 만들 때 바꿈 | 완료 ([#27](https://github.com/yuna-70/stock-insight/issues/27)) |
| `type`을 정해진 네 값만 받기 | 지금은 없는 유형도 빈 목록(200)으로 응답함. 잘못된 값은 422로 | 완료 ([#29](https://github.com/yuna-70/stock-insight/issues/29)) |
| 여러 종목 최근 공시 API 추가 | 홈 화면에 필요. 지금은 종목 하나씩만 조회 가능. 홈 전용 `/home` 하나 대신, 다른 화면에서도 쓸 수 있는 `/stocks`와 `/disclosures/recent` 두 개로 나눔 | 완료 ([#31](https://github.com/yuna-70/stock-insight/issues/31)) |
| CORS 설정 | 화면(5173)과 API(8000)는 포트가 달라 브라우저가 다른 출처로 봄. 허용할 주소는 `.env`의 `CORS_ORIGINS`(쉼표로 여러 개)에서 읽고, 메서드는 GET만 허용. 지금은 `http://localhost:5173`, 배포하면 프론트엔드 주소를 추가 | 완료 ([#33](https://github.com/yuna-70/stock-insight/issues/33)) |

---

## 8. LLM 설계

### 8.1 입력

LLM에는 원문 대신 코드가 추출한 숫자만 줍니다. 이 입력 문자열이 검증할 때 정답지 역할도 합니다.

```
회사: 삼성전자
공시: 연결재무제표기준영업(잠정)실적(공정공시)
접수일: 2026-10-29

[실적 숫자] (돈은 억원)
매출액 / 당해실적: 당기 1,952,532억원, 전기 1,714,995억원, 전기대비 13.85%, 전년동기 860,617억원, 전년동기대비 126.88%
```

- 값이 없는 칸은 '없음'으로 표시
- 단위 변환으로 생긴 `.00`은 제거

### 8.2 시스템 프롬프트 규칙

1. 입력으로 받은 숫자만 사용한다.
2. 숫자는 입력에 적힌 그대로 쓰고, 단위를 바꾸거나 계산하지 않는다.
3. '없음'인 값은 언급하지 않는다.
4. 매수·매도 추천이나 주가 전망은 하지 않는다.

### 8.3 출력 (PydanticAI 구조화 출력)

| 필드 | 타입 | 규칙 |
|---|---|---|
| `short_summary` | str | 60자 이내, 목록용 한 문장 |
| `summary` | str | 상세용 3~4문장 |
| `evidence` | list[str] | 1개 이상, 요약에 쓴 숫자를 입력 그대로 |

형식을 어기면 PydanticAI가 다시 요청합니다.

### 8.4 숫자 검증

요약 세 칸(`short_summary`, `summary`, `evidence`)에서 숫자를 뽑아 입력의 숫자와 비교합니다. 입력에 없는 숫자가 하나라도 있으면 저장하지 않습니다.

비교는 문자열 검색이 아니라 집합으로 합니다. 문자열로 찾으면 `"1,952"`가 `"1,952,532억원"` 안에 있어서 통과하는데, 두 숫자는 천 배 차이가 납니다.

비교할 때 부호는 뺍니다. 처음에는 부호까지 비교했는데, 입력 `-58.7`을 '58.7% 감소'라고 맞게 쓴 요약이 떨어졌습니다. 검증 기준이 틀렸던 것이라, 숫자 검증은 크기만 보고 증감 방향은 채점 기준에서 따로 보도록 나눴습니다. ([#21](https://github.com/yuna-70/stock-insight/issues/21))

### 8.5 채점 기준

| 기준 | 확인 내용 |
|---|---|
| `numbers_exist` | 요약 속 숫자가 모두 입력에 있음 |
| `direction_correct` | 감소를 증가로, 증가를 감소로 쓰지 않음 |
| `evidence_covers` | 본문 숫자가 근거 목록에 모두 있음 |
| `length_ok` | 한 줄 요약 60자 이내, 상세 3~4문장 |
| `no_advice` | 매수·매도·추천·목표주가 등의 표현 없음 |
| `has_key_number` | 한 줄 요약에 숫자가 있음 |
| `clean_numbers` | `.00` 같은 불필요한 표기 없음 |

### 8.6 버전 관리

- 프롬프트나 입력 모양을 바꾸면 `PROMPT_VERSION`을 올림 (현재 v2)
- 요약마다 모델, 프롬프트 버전, 생성 시각을 저장
- API는 공시마다 가장 최근 요약을 반환

---

## 9. 예외 처리

수집 중 문제가 생기면 그 공시만 건너뛰고 나머지는 계속 진행합니다. 다만 숫자가 틀릴 수 있는 경우에는 저장하지 않습니다.

| 상황 | 처리 | 이유 |
|---|---|---|
| 처음 보는 금액 단위, 단위 칸 없음 | 에러를 내고 그 공시 건너뜀 | 단위를 모른 채 저장하면 최대 1만 배 틀린 숫자가 들어감 ([#19](https://github.com/yuna-70/stock-insight/issues/19)) |
| DART 응답이 ZIP이 아님 | 그 공시 건너뜀 | 키 오류 등 |
| `list.json` 상태가 `000`이 아님 | 그 회사 건너뜀 | `013`은 기간 내 공시 없음 |
| DART 응답 지연 | 10초 제한 | 무한 대기 방지 |
| LLM 호출 실패 | 그 공시 요약 건너뜀 | 나머지 요약은 계속 |
| 숫자 검증 실패 | 저장하지 않음 | 상세 화면에는 숫자 표와 원문 링크만 표시 |
| DB 연결 불가 | 5초 후 에러 | 컨테이너가 꺼져 있을 때 오래 멈추지 않도록 |
| 환경 변수 누락 | 서버 시작 시 바로 에러 | 요청이 들어온 뒤에야 알게 되는 것 방지 |

---

## 10. 보안 · 운영

### 10.1 현재

- DART 키, LLM 키, DB 주소는 `.env`에만 두고 `.gitignore`로 제외. 저장소에는 키 이름만 적은 `.env.example`
- SQL 값은 모두 `%s` 자리로 전달해 SQL 인젝션 방지. 목록 API의 조건 조립도 조건 문장은 코드에서 정한 것만 사용
- CORS는 `.env`의 `CORS_ORIGINS`에 적은 화면 주소만 허용하고 (`*` 사용 안 함), 메서드는 GET만 허용. 배포하면 프론트엔드 주소만 `.env`에 추가

### 10.2 v1.4 이후

| 항목 | 계획 |
|---|---|
| 배포 | 백엔드·DB: Render 등 / 프론트엔드: Vercel |
| 수집 자동화 | 하루 1회 스케줄러. 이미 요약한 공시는 건너뛰어 LLM 비용은 새 공시에만 발생 |
| DB 연결 | 사용자가 늘면 요청마다 연결하는 방식에서 커넥션 풀로 |
| 모니터링 | 에러 로그, 검증 실패 수, 요약 1건당 LLM 비용 |

### 10.3 데이터 이용

| 데이터 | 기준 |
|---|---|
| 공시 | OpenDART 이용약관 확인 후 사용 |
| 뉴스 (v2.0) | 제목·언론사·시간·링크만 저장. 본문 저장·요약 안 함 |
| 시세 (v3.0) | 이용 계약 또는 이용 조건 확인 후 사용 |

---

## 11. 대안 검토

| 항목 | 선택 | 검토한 대안 | 선택 이유 |
|---|---|---|---|
| 요약 시점 | 수집 시 생성·저장 | 요청 시 생성 | 응답 속도, 비용, 검증된 요약만 노출 |
| LLM 입력 | 추출한 숫자만 | 공시 원문 | 단위 착각·계산 실수 방지, 입력 비용 감소 |
| 숫자 검증 | 집합 비교 | 문자열 포함 검사 | 숫자 일부만 같은 경우를 잡기 위해 |
| 숫자 저장 | 숫자 하나당 한 줄 | 항목별 컬럼 | 항목이 늘어도 테이블 변경 불필요 |
| 금액 타입 | Decimal / NUMERIC | float | 소수 오차 방지 |
| 화면 | React(Vite) 분리 | FastAPI + Jinja2, Streamlit | 실제 서비스 구조, 백엔드를 순수 API로 유지 |
| 로그인 | 처음엔 없음 | 처음부터 필수 | 공시·뉴스는 공개 정보. 관심 종목 저장 시에만 요청 |

화면 방식은 고민이 가장 길었던 부분입니다. Jinja2는 지금 서버에 바로 붙일 수 있어 빠르고, Streamlit은 익숙하지만 모바일 화면처럼 만들기 어렵습니다. 프론트엔드와 백엔드를 나누면 배포가 두 개가 되고 CORS도 신경 써야 하지만, 백엔드를 순수 API로 유지할 수 있어서 이후 화면이 바뀌어도 백엔드를 그대로 쓸 수 있다고 판단했습니다.

---

## 12. 테스트 계획

### 12.1 현재 (pytest 53개)

| 파일 | 대상 | 방법 |
|---|---|---|
| `test_parsing.py` | 숫자 변환, 단위 찾기, 모르는 단위 에러, 합친 칸 처리, 조원 변환 | 원문 표를 직접 넣어 네트워크 없이 |
| `test_classify.py` | 공시 유형 분류, 잘못 분류됐던 5건 | `parametrize` 회귀 테스트 |
| `test_summarizer.py` | 숫자 추출, 검증 통과·실패, 부분 일치, 감소 표현 | LLM 없이 가짜 요약으로 |
| `test_grading.py` | 채점 기준별 통과·실패 | 기준마다 일부러 틀린 요약 |
| `test_api.py` | `/health`, 200, 404, 422 | 서비스 함수를 바꿔 끼워 DB 없이 |

### 12.2 LLM 반복 평가

- 함정 공시 4건 × 3회 = 12회 (억원 기본 / 조원 정정 / 백만원·감소율 / 정정과 같은 날 나온 공시)
- 결과: `docs/eval/eval_v2.csv`, 12회 모두 7개 기준 통과

### 12.3 앞으로

| 버전 | 추가할 테스트 |
|---|---|
| v1.1 | 빈 DB에서 README 순서대로 전체 실행 |
| v1.2 | 응답 모델, 새 API, 잘못된 `type` 422 |
| v1.4 | PR마다 pytest 자동 실행 (GitHub Actions) |
| v1.5 | 평가 세트를 공시 종류별로 확장 |

---

## 13. 리스크 · 한계

| 항목 | 영향 | 대응 |
|---|---|---|
| 평가 세트가 4건 | 품질을 넓게 보장하기 어려움 | v1.5에서 공시 종류별로 확장 |
| 입력에 없는 이유를 지어내는 문장 | 숫자 검증으로는 잡지 못함 | 프롬프트로 금지, 채점 기준 추가 검토 |
| 접수일의 숫자(`2026`, `10`, `29`)가 허용 목록에 포함 | 검증이 조금 느슨함 | 숫자 칸만 따로 추출하도록 개선 |
| 문장 수를 '다.'로 셈 | 말투가 바뀌면 부정확 | 문장 분리 방식 개선 |
| 파싱 함수가 `backend/scripts/explore_numbers.py`에 있음 | 서비스 코드와 탐색 코드가 섞임 | `backend/app/` 아래로 이동 (v1.5) |
| `created_at`이 TIMESTAMP | 서버 시간대가 바뀌면 혼동 | TIMESTAMPTZ로 변경 (v1.5) |
| 비동기 요약 중 DB 조회는 동기 | 동시 실행이 많아지면 대기 발생 | 현재 동시 3개라 영향 작음, 필요 시 비동기 연결로 |

## 14. 미결 사항

- [x] 상세 응답의 숫자 키를 영어로 바꿀지 → 영어로 결정 (current, previous, previous_change_pct, year_ago, year_ago_change_pct) (#27)
- [x] 여러 종목 최근 공시 API의 주소, 정렬 기준, 개수 → `GET /disclosures/recent`, 최신순, 기본 5건 · 최대 20건 (#31)
- [ ] 정정 공시와 원래 공시를 연결하는 기준 (v1.5)
- [ ] 스케줄러 실행 위치: 배포 서비스의 예약 실행 vs GitHub Actions (v1.4)

## 15. 변경 이력

| 날짜 | 내용 |
|---|---|
| 2026-12-01 | 최초 작성 (v1.0 기준, v1.1~v1.4 계획 포함) |
| 2026-12-04 | 7장: 응답 모델과 필드 표 추가, 숫자 키 영어로 변경 (#27) · 14장: 숫자 키 결정 |
| 2026-12-04 | 7장: `type` 파라미터를 정해진 네 값만 받도록 반영 (#29) |
| 2026-12-04 | 7장: 지원 종목(7.4) · 최근 공시(7.5) API 추가, 7.6 상태 수정 (#31) · 14장: 최근 공시 API 결정 |
| 2026-12-04 | 7.6 · 10장: CORS 설정 반영, 10.2 계획에서 10.1 현재로 옮김 (#33) |
| 2026-12-05 | 파일 경로를 backend/ 기준으로 수정, pytest 53개로 갱신 (#37) |

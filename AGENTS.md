# AGENTS.md — stock-insight 개발 및 스펙 작성 규칙

이 레포지토리는 **기획·디자인·API 계약(`specs/`)**, **BE(`backend/app/`)**, **FE(`frontend/`)**가 공존하는 모노레포입니다.

## 1. 아키텍처 및 의존성 경계 (필수)

- **순수 단방향 의존성**: `specs/` → `frontend/`, `specs/` → `backend/app/`
- `specs/`는 `frontend/`나 `backend/app/`을 절대 import하지 않습니다. (ESLint `no-restricted-imports`로 강제됨)
- `@stock-insight/specs/ui`는 `PageShell`과 도메인 섹션/블록 컴포넌트만 소유합니다.
  - 탭 전환·아코디언·바텀시트 등 순수 로컬 UI 상태는 허용합니다.
  - API 호출(`fetch`, `@tanstack/react-query`)과 라우터(`react-router-dom`) 의존성은 금지하며, 모든 데이터와 이벤트는 Props로 주입받습니다.
- `frontend/`는 `@stock-insight/specs/ui` 블록들을 조합해 섹션별 독립 쿼리·`Suspense`·라우팅·렌더링 최적화를 담당합니다.

## 2. Living Spec (`specs/`) 작성 규칙

- **화면 폴더명**: `specs/screens/S-XX-화면이름/` (한글 사용, 띄어쓰기는 `_`로 표기)
  - 예: `S-01-홈`, `S-02-종목_상세`, `S-03-공시_상세`, `S-04-AI_챗봇`, `S-05-소식`
- **화면 스펙(`spec.mdx`) 4블록 표준**:
  1. 화면 목적 & 비즈니스 규칙 (기획)
  2. 라이브 UI & 상태 시뮬레이터 (`<Canvas>` + `fixtures.ts`)
  3. UI 영역 ↔ API 데이터 매핑 표
  4. 엣지케이스 & QA 체크리스트
- **API 계약 SSOT**: `specs/api/openapi.yaml` (BE 오너: `@yuna-70`). FE 타입은 `pnpm gen:api`로 생성합니다.
- **디자인 공통 룰**: UI·화면 스펙 작성 및 개편 시 `specs/DESIGN.md`(Liquid Glass, Safe Area, 카드·리스트 계층, 독립 상태 등)를 반드시 먼저 읽고 따릅니다.

## 3. 브랜치 수명주기 (Spec First)

1. `main`에서 `epic/<feature>` 브랜치 생성 (최초 화면: 화면 단위 / 고도화: 기능 단위)
2. `spec/<feature>` → `epic/<feature>`: 스펙(`spec.mdx`, `@stock-insight/specs/ui`, `openapi.yaml`, `fixtures.ts`) PR 선행 리뷰·머지
3. `feat/be-<feature>`, `feat/fe-<feature>` → `epic/<feature>`: BE·FE 병렬 구현
4. `epic/<feature>` → `main`: 최종 반영 확인 후 머지

## 4. 작업 완료 전 필수 검증 명령어 (`specs/`·`frontend/` 변경 시)

```bash
pnpm lint
pnpm lint:css
pnpm format:check
pnpm typecheck
pnpm build:fe
pnpm build:specs
```

## 5. 처음 세팅 (로컬 개발 환경)

새 PC에서 처음 작업할 때 한 번만 하면 됩니다. 명령은 Windows PowerShell 기준이며, macOS에서 다른 부분은 따로 적었습니다.

### 5-1. 필요한 도구

| 도구           | 버전    | 기준 파일                         | 용도                  |
| -------------- | ------- | --------------------------------- | --------------------- |
| Git            | 최신    | —                                 | 공통                  |
| Node.js        | 26      | `.nvmrc`                          | `specs/`, `frontend/` |
| pnpm           | 12.26.0 | `package.json`의 `packageManager` | `specs/`, `frontend/` |
| Python (conda) | 3.12    | `backend/requirements.txt`        | `backend/`            |
| Docker Desktop | 최신    | —                                 | PostgreSQL 16         |

> 팀원끼리 버전을 맞추는 이유: 버전이 다르면 같은 코드도 설치 결과(`pnpm-lock.yaml`)나 빌드 결과가 달라져 "내 PC에서는 되는데" 문제가 생깁니다.

```powershell
node -v    # v26.x.x
pnpm -v    # 12.26.0
conda -V
docker -v
```

설치가 안 되어 있다면:

```powershell
# Node.js 26 (또는 https://nodejs.org 에서 26 버전 설치)
winget install OpenJS.NodeJS.LTS
# 설치 후 PowerShell을 껐다 다시 켠 뒤
npm install -g pnpm@12.26.0
```

### 5-2. 저장소 받기

```powershell
git clone https://github.com/yuna-70/stock-insight.git
cd stock-insight
```

- 줄바꿈은 `.gitattributes`로 LF로 통일되어 있습니다. 따로 설정하지 않아도 됩니다.

### 5-3. 스펙·프론트엔드 (`specs/`, `frontend/`)

저장소 맨 위에서 실행합니다.

```powershell
pnpm install          # 워크스페이스 전체 패키지 설치
pnpm dev:specs        # Storybook → http://localhost:6006
pnpm dev:fe           # 프론트엔드 → http://localhost:5173
pnpm gen:api          # openapi.yaml → FE 타입 생성
```

### 5-4. 백엔드 (`backend/`)

아래 명령은 모두 `backend/` 폴더에서 실행합니다 (`python -m`이 현재 폴더 기준으로 `app` 패키지를 찾기 때문).

```powershell
# 1. 가상환경 (처음 한 번)
conda create -n stock-insight python=3.12 -y
conda activate stock-insight

# 2. 패키지 설치
cd backend
pip install -r requirements.txt

# 3. 환경 변수: backend/.env.example을 복사해 backend/.env로 저장하고 값을 채움
Copy-Item .env.example .env       # macOS: cp .env.example .env
#    - DART_API_KEY, OPENAI_API_KEY는 각자 발급
#    - CORS_ORIGINS 기본값은 http://localhost:5173 (프론트 개발 서버)
#    - .env는 절대 커밋하지 않음 (.gitignore에 포함)

# 4. DB 실행 + 테이블 생성 (Docker Desktop을 먼저 켜 둠)
docker run -d --name stock-insight-db -e POSTGRES_PASSWORD=<비밀번호> -e POSTGRES_DB=stock_insight -p 5432:5432 postgres:16
Get-Content sql/schema.sql | docker exec -i stock-insight-db psql -U postgres -d stock_insight
#    macOS: docker exec -i stock-insight-db psql -U postgres -d stock_insight < sql/schema.sql

# 5. 데이터 적재 (순서대로)
python -m scripts.load_corps
python -m scripts.load_disclosures
python -m scripts.load_numbers
python -m scripts.load_summaries

# 6. 서버 실행 → http://127.0.0.1:8000/docs
uvicorn app.main:app --reload

# 7. 테스트
pytest
```

- 다음부터는 `docker start stock-insight-db` → `conda activate stock-insight` → `uvicorn ...`만 하면 됩니다.
- `schemas.py`를 고쳤다면 `python -m scripts.export_openapi`로 `specs/api/openapi.yaml`을 다시 만듭니다 (결정 16).

### 5-5. 세팅 확인

| 확인                       | 기대 결과                     |
| -------------------------- | ----------------------------- |
| `pnpm typecheck`           | 오류 없음                     |
| `pnpm dev:specs`           | Storybook에 S-01~ 화면이 보임 |
| `pytest` (`backend/`)      | 전부 통과                     |
| http://127.0.0.1:8000/docs | API 목록이 보임               |

### 5-6. 자주 나는 오류

| 증상                                             | 원인                                 | 해결                                                                  |
| ------------------------------------------------ | ------------------------------------ | --------------------------------------------------------------------- |
| `'pnpm' 용어가 ... 인식되지 않습니다`            | pnpm 미설치                          | 5-1의 `npm install -g pnpm@12.26.0`                                   |
| `npm`, `node`도 인식 안 됨                       | Node 미설치 또는 터미널 재시작 안 함 | Node 설치 후 PowerShell 다시 열기                                     |
| `이 시스템에서 스크립트를 실행할 수 없으므로...` | PowerShell 실행 정책                 | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` (한 번만)       |
| `conda` 인식 안 됨                               | conda가 PATH에 없음                  | Anaconda Prompt 사용 또는 `conda init powershell` 후 터미널 다시 열기 |
| `<` 연산자는 나중에 사용하도록 예약되어 있습니다 | PowerShell은 `<` 입력 리디렉션 없음  | 5-4의 `Get-Content ... \|` 방식 사용                                  |
| `ModuleNotFoundError: No module named 'app'`     | `backend/` 밖에서 실행               | `cd backend` 후 다시 실행                                             |
| `git push` 403                                   | 다른 GitHub 계정이 저장돼 있음       | `cmdkey /delete:git:https://github.com` 후 다시 push                  |
| `port 5432 is already allocated`                 | 다른 Postgres가 5432 사용 중         | 기존 컨테이너 `docker start stock-insight-db`로 재사용 또는 포트 변경 |

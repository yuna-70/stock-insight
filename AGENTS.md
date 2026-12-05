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
  - 예: `S-01-홈`, `S-02-종목_공시_목록`, `S-03-공시_상세`
- **화면 스펙(`spec.mdx`) 4블록 표준**:
  1. 화면 목적 & 비즈니스 규칙 (기획)
  2. 라이브 UI & 상태 시뮬레이터 (`<Canvas>` + `fixtures.ts`)
  3. UI 영역 ↔ API 데이터 매핑 표
  4. 엣지케이스 & QA 체크리스트
- **API 계약 SSOT**: `specs/api/openapi.yaml` (BE 오너: `@yuna-70`). FE 타입은 `pnpm gen:api`로 생성합니다.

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

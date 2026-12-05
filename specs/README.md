# stock-insight Living Spec 작성 가이드 (`@specs`)

이 디렉토리는 **기획 · 디자인 · UI 블록 · API 계약**의 단일 진실 공급원(SSOT)입니다.
`specs/`는 `frontend/`나 `backend/app/`을 절대 import하지 않으며, **`specs → frontend`, `specs → backend` 단방향 의존성**만 허용합니다.

## 1. 브랜치 수명주기 (엄격한 Spec First)

1. `main`에서 `epic/<feature>` 브랜치 생성
   - 최초 화면 생성(0 → 1): 화면 단위 (`epic/s01-home`, `epic/s03-detail`)
   - 기존 화면 고도화(1 → N): 기능 단위 (`epic/s03-correction`)
2. `spec/<feature>` → `epic/<feature>`: 스펙(`spec.mdx`, `openapi.yaml`, `@specs/ui`, `fixtures.ts`) PR 리뷰 및 머지
3. `feat/be-<feature>`, `feat/fe-<feature>` → `epic/<feature>`: BE·FE 병렬 구현
4. `epic/<feature>` → `main`: 최종 반영 확인 후 머지

## 2. 화면 폴더명 규칙 & `spec.mdx` 4블록 표준 포맷

- **폴더명 규칙**: `specs/screens/S-XX-화면이름/` (한글 사용, 띄어쓰기는 `_`로 표기)
  - 예: `S-01-홈`, `S-02-종목_공시_목록`, `S-03-공시_상세`

모든 `specs/screens/S-XX-*/spec.mdx`는 아래 4개 섹션을 포함합니다:

1. **화면 목적 & 비즈니스 규칙 (기획)**
2. **라이브 UI & 상태 시뮬레이터 (디자인)** — `<Canvas>`로 `@specs/ui` + `fixtures.ts` 상태 전환
3. **UI 영역 ↔ API 데이터 매핑 (FE·BE 공용 계약)**
4. **엣지케이스 & QA 체크리스트**

## 3. `@specs/ui` 작성 규칙

- `PageShell`과 도메인 섹션/블록 컴포넌트만 `@specs/ui`에 둡니다.
- 탭 전환·아코디언·바텀시트 열림 같은 **순수 로컬 UI 상태는 허용**하되, API 페칭(`fetch`, React Query)·라우터(`useNavigate`)·전역 상태는 금지합니다.
- 모든 데이터와 액션은 Props로 주입받습니다.

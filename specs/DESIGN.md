# DESIGN.md — stock-insight UI / 디자인 시스템 공통 룰

`specs/` 및 `frontend/`에서 신규 화면·컴포넌트를 작성하거나 기존 화면을 개편할 때 아래 규칙을 기본으로 따릅니다.

## 1. Liquid Glass 플로팅 크롬

- 모든 상세·서브 화면의 **상단 헤더**(`StockListHeader`, `DisclosureDetailHeader`, `ChatHeader`)와 **하단 플로팅 바**(`BottomNav`, `ChatInputBar`, `DartStickyCta`)는 공용 `.liquid-glass` 토큰(`specs/tokens/tokens.css`의 `--glass-bg`, `blur(12px) saturate(180%)`)을 사용합니다.
- 상단 헤더는 `pointer-events-none absolute inset-x-0 top-0 z-30` 플로팅 구조(`grid-cols-[1fr_auto_1fr]`: 좌측 원형 뒤로가기 `h-11 w-11`, 중앙 원형/필 `h-11`, 우측 액션)로 배치하며 불투명 배경·하단 보더(`border-b`)를 두지 않습니다.
- 종목 헤더(`StockListHeader`, `DisclosureDetailHeader`)의 중앙 종목 필은 `avatarColor`가 있을 때 원형 종목 로고(`CompanyAvatar`)를 유지하고, 배경에는 연하고 투명한 브랜드 틴트 유리(`color-mix(in srgb, avatarColor 14%, var(--glass-bg))`)를 적용합니다.
- 하단 플로팅 CTA·입력창도 불투명 배경·상단 보더(`border-t`) 없이 `.liquid-glass` 캡슐로 띄웁니다.

## 2. 모바일 웹뷰 Safe Area

- 상단 플로팅 헤더가 있는 화면(`S-02`, `S-03`, `S-04`)은 스크롤 콘텐츠 상단에 `pt-[calc(var(--safe-area-top)+68px)]`를 확보합니다.
- 상단 헤더가 없는 탭 루트 화면(`S-01`, `S-05`)은 스크롤 콘텐츠 상단에 `pt-[calc(var(--safe-area-top)+16px)]`를 적용합니다.
- 하단 플로팅 바(`BottomNav`, `DartStickyCta`, `ChatInputBar`)가 있는 화면은 스크롤 콘텐츠 하단에 `pb-24`를 확보합니다.

## 3. 카드 & 리스트 계층

- 본문 카드는 `bg-card` + 보더리스 소프트 그림자(`shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]`)를 기본으로 합니다.
- 피드·목록 섹션은 개별 카드 나열 대신 **단일 흰색 카드 내부 ROW** + 인셋 구분선(`mx-4 h-px bg-line/60`)을 사용합니다.
- 리스트 ROW의 종목명은 `font-semibold`, 핵심 요약 헤드라인은 `font-bold`, 우측 이동 아이콘(`ArrowUpRight` / `ChevronRight`)은 `h-4 w-4 text-faint`로 통일합니다.
- AI 추천 질문 진입점(`HomeAiPromptCard`, `S-02` 종목 질문 배너)은 일반 정보 카드와 구분되도록 연한 회색 유저 말풍선(`rounded-2xl rounded-br-xs bg-soft/65`) + `ArrowUpRight` 패턴을 사용합니다.

## 4. 섹션별 독립 상태

- API로 데이터를 받는 모든 섹션은 `default` / `loading`(스켈레톤) / `error`(+ 필요 시 `empty`) 상태를 독립적으로 지원합니다.
- 에러·로딩 시에도 고정 진입점(예: `HomeAiPromptCard` 상단 젤리 헤더)은 가리지 않고 유지합니다.

## 5. Storybook 프리뷰

- 모든 화면 Preview 스토리는 `MobilePreviewFrame`(`390×844`)으로 감싸고, 스토리 `name`은 한글로 작성합니다.
- Light / Dark 모드 모두 CSS 변수 토큰(`specs/tokens/tokens.css`) 기준으로 대비와 가독성이 유지되어야 합니다.

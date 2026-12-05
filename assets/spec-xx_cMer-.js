import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{u as c,M as r,C as d}from"./blocks-_jS_5DHm.js";import{Default as l,DarkMode as t,SearchDropdown as h,UnsupportedStock as x,NoSearchMatch as j,Loading as o,Empty as a,Error as m}from"./S01Home.stories-DXj-Kmch.js";import"./preload-helper-Dp1pzeXC.js";import"./iframe-B_ZSaMp4.js";import"./index-JxJNGMcR.js";import"./index-Djs0y0Lq.js";import"./cn-B7WOaLOm.js";import"./PageShell-Cjlp5i9R.js";import"./index-XjrMtP9w.js";import"./index-DBJyF35v.js";import"./index-BQx9JSZd.js";import"./createLucideIcon-Df5aB10t.js";import"./index-DJjYShj6.js";import"./index-IZLtMEHF.js";import"./index-D0N0Ylgg.js";import"./index-BYr0eTAm.js";import"./index-Bn3_ah0F.js";import"./chevron-right-DYVf9Njq.js";import"./index-DKtd4qTh.js";import"./index-Dd4DYPTQ.js";import"./index-Blvw1gwV.js";import"./index-CP3nfe0l.js";import"./index-Cw2Y0xlQ.js";import"./index-D7_d4nFu.js";import"./index-BjfDI_wv.js";import"./index-BaQRaoqf.js";import"./external-link-CnnVZfZx.js";import"./inbox-ChIDzu8d.js";import"./circle-alert-LGV2s78q.js";function n(i){const s={code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",input:"input",li:"li",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Screens/S-01 홈/Spec"}),`
`,e.jsxs(s.h1,{id:"s-01-홈-",children:["S-01 홈 (",e.jsx(s.code,{children:"/"}),")"]}),`
`,e.jsx(s.h2,{id:"1-화면-목적--비즈니스-규칙-기획",children:"1. 화면 목적 & 비즈니스 규칙 (기획)"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["서비스 진입점으로, 사용자가 ",e.jsx(s.strong,{children:"관심 종목을 빠르게 검색"}),"하거나 ",e.jsx(s.strong,{children:"최근 90일 내 올라온 주요 공시"}),"를 한눈에 확인하고 공시 상세(",e.jsx(s.code,{children:"S-03"}),") 또는 종목 공시 목록(",e.jsx(s.code,{children:"S-02"}),")으로 이동한다."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"URL 규칙"}),": ",e.jsx(s.code,{children:"/"})," (검색어는 URL 쿼리에 반영하지 않음)."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"헤더"}),": ",e.jsx(s.code,{children:"BrandSymbol"})," + ",e.jsx(s.code,{children:"stock-insight"})," 워드마크 + 마지막 수집 시각 배지(예: ",e.jsx(s.code,{children:"12.04 16:10 기준"}),"). 수집 시각 조회에 실패하거나 값이 없으면 배지를 숨긴다."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"종목 검색"}),":",`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"전체 상장사 대상으로 종목명·6자리 종목코드를 검색한다."}),`
`,e.jsxs(s.li,{children:["드롭다운 결과는 최대 5건까지 표시하며, ",e.jsx(s.strong,{children:"지원 종목을 우선 정렬"}),"하고 미지원 종목은 우측에 ",e.jsx(s.code,{children:"준비 중"})," 배지를 표기한다."]}),`
`,e.jsxs(s.li,{children:["미지원 종목 선택 시 별도 페이지 이동 없이 인라인 안내(",e.jsx(s.code,{children:'"{종목명}은/는 아직 준비 중이에요"'})," + 지원 종목 칩 + DART 원문 검색 링크)를 노출한다. (",e.jsx(s.code,{children:'"곧"'})," 등 기한 약속 표현 금지)"]}),`
`,e.jsxs(s.li,{children:["일치하는 종목이 없으면 ",e.jsx(s.code,{children:'"‘{query}’과/와 맞는 회사가 없어요"'}),"를 표시한다."]}),`
`]}),`
`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"최근 공시 피드"}),":",`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["최근 90일 내 주요 유형(",e.jsx(s.code,{children:"실적 · 회사계획 · 주주환원"}),") 공시 최대 5건을 최신순(동일 날짜는 ",e.jsx(s.code,{children:"rcept_no"})," 내림차순)으로 노출한다."]}),`
`,e.jsxs(s.li,{children:["정정 공시는 ",e.jsx(s.strong,{children:"최종본만 1건"})," 노출하고 ",e.jsx(s.code,{children:"정정"})," 배지를 붙이며, 보고서명의 ",e.jsx(s.code,{children:"[기재정정]"})," 접두사는 제거한다."]}),`
`,e.jsxs(s.li,{children:["섹션 헤더에 ",e.jsx(s.code,{children:'"이번 주 N건"'}),"을 표기하되, ",e.jsx(s.code,{children:"0"}),"건이면 숨긴다."]}),`
`,e.jsxs(s.li,{children:["AI 요약이 아직 없는(",e.jsx(s.code,{children:"summary === null"}),") 공시는 회색 ",e.jsx(s.code,{children:'"요약을 준비 중이에요"'}),"로 표시한다."]}),`
`]}),`
`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"지원 종목"}),": ",e.jsx(s.code,{children:"stock_code"})," 오름차순으로 높이 ",e.jsx(s.code,{children:"44px"})," 터치 타겟 칩을 노출한다. (피드 ",e.jsx(s.strong,{children:"오류 상태에서는 숨김"}),", ",e.jsx(s.strong,{children:"빈 상태에서는 유지"}),")"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"로딩·오류·면책"}),":",`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["로딩은 ",e.jsx(s.code,{children:"0.3s"})," 초과 시에만 스켈레톤 3개를 노출하고 최소 ",e.jsx(s.code,{children:"0.5s"})," 유지(스피너 금지), 요청 타임아웃 ",e.jsx(s.code,{children:"10s"}),"."]}),`
`,e.jsxs(s.li,{children:["하단에 고정 면책 문구(",e.jsx(s.code,{children:'"투자 권유가 아니며, 판단의 근거는 원문 공시를 확인하세요."'}),")와 Liquid Glass 5탭 ",e.jsx(s.code,{children:"BottomNav"}),"를 배치한다."]}),`
`]}),`
`]}),`
`]}),`
`,e.jsx(s.h2,{id:"2-라이브-ui--상태-시뮬레이터-디자인",children:"2. 라이브 UI & 상태 시뮬레이터 (디자인)"}),`
`,e.jsx(s.h3,{id:"기본-상태-light",children:"기본 상태 (Light)"}),`
`,e.jsx(d,{of:l}),`
`,e.jsx(s.h3,{id:"다크-모드-dark",children:"다크 모드 (Dark)"}),`
`,e.jsx(d,{of:t}),`
`,e.jsxs(s.h3,{id:"종목-검색--드롭다운-결과-지원-종목-우선--미지원-준비-중",children:["종목 검색 — 드롭다운 결과 (지원 종목 우선 · 미지원 ",e.jsx(s.code,{children:"준비 중"}),")"]}),`
`,e.jsx(d,{of:h}),`
`,e.jsx(s.h3,{id:"종목-검색--미지원-종목-인라인-안내",children:"종목 검색 — 미지원 종목 인라인 안내"}),`
`,e.jsx(d,{of:x}),`
`,e.jsx(s.h3,{id:"종목-검색--검색-결과-없음",children:"종목 검색 — 검색 결과 없음"}),`
`,e.jsx(d,{of:j}),`
`,e.jsx(s.h3,{id:"로딩-상태-스켈레톤-3개",children:"로딩 상태 (스켈레톤 3개)"}),`
`,e.jsx(d,{of:o}),`
`,e.jsx(s.h3,{id:"빈-상태-최근-90일-공시-0건--지원-종목-유지",children:"빈 상태 (최근 90일 공시 0건 · 지원 종목 유지)"}),`
`,e.jsx(d,{of:a}),`
`,e.jsx(s.h3,{id:"오류-상태-재시도-버튼--지원-종목-숨김",children:"오류 상태 (재시도 버튼 · 지원 종목 숨김)"}),`
`,e.jsx(d,{of:m}),`
`,e.jsx(s.h2,{id:"3-ui-영역--api-데이터-매핑-febe-공용-계약",children:"3. UI 영역 ↔ API 데이터 매핑 (FE·BE 공용 계약)"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"UI 영역"}),e.jsx(s.th,{children:"상태"}),e.jsx(s.th,{children:"API 엔드포인트 / 필드"}),e.jsx(s.th,{children:"Fallback / 비고"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"마지막 수집 시각"}),e.jsx(s.td,{children:"BE 협의"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"GET /system/last-updated"})," ",e.jsx(s.em,{children:"(신규 BE 과제 ①)"})]}),e.jsxs(s.td,{children:["응답 없거나 실패 시 배지 숨김, KST ",e.jsx(s.code,{children:"MM.DD HH:mm"})]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"종목 검색 결과"}),e.jsx(s.td,{children:"BE 협의"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"GET /stocks/search?q={query}&limit=5"})," ",e.jsx(s.em,{children:"(신규 BE 과제 ②)"})]}),e.jsxs(s.td,{children:["전체 상장사 대상, ",e.jsx(s.code,{children:"is_supported"})," 우선 정렬"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"최근 공시 목록"}),e.jsx(s.td,{children:"확정"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"GET /disclosures/recent?limit=5"})," (",e.jsx(s.code,{children:"items[]"}),")"]}),e.jsxs(s.td,{children:["최근 90일, 최대 5건, 최종본만 노출 ",e.jsx(s.em,{children:"(BE 과제 ③)"})]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"공시 유형 배지"}),e.jsx(s.td,{children:"확정"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"item.type_label"})," (",e.jsx(s.code,{children:"실적"})," · ",e.jsx(s.code,{children:"회사계획"})," · ",e.jsx(s.code,{children:"주주환원"}),")"]}),e.jsx(s.td,{children:e.jsx(s.code,{children:'Badge variant="type"'})})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"정정 공시 배지"}),e.jsx(s.td,{children:"BE 협의"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"item.is_correction"})," ",e.jsx(s.em,{children:"(BE 과제 ③)"})]}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"true"}),"이면 ",e.jsx(s.code,{children:'Badge variant="fix"'})," + ",e.jsx(s.code,{children:"[기재정정]"})," 제거"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"AI 한 줄 요약"}),e.jsx(s.td,{children:"확정"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"item.summary_line"})}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"null"}),"이면 ",e.jsx(s.code,{children:'"요약을 준비 중이에요"'})]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"이번 주 건수"}),e.jsx(s.td,{children:"확정"}),e.jsxs(s.td,{children:["최근 공시 목록 또는 응답 메타(",e.jsx(s.code,{children:"weekly_count"}),")"]}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"0"}),"이면 숨김"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"지원 종목 칩"}),e.jsx(s.td,{children:"확정"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"GET /stocks"})," (",e.jsx(s.code,{children:"stock_code"})," 오름차순)"]}),e.jsx(s.td,{children:"에러 상태에서는 섹션 숨김, 빈 상태에서는 유지"})]})]})]}),`
`,e.jsx(s.h2,{id:"4-엣지케이스--qa-체크리스트",children:"4. 엣지케이스 & QA 체크리스트"}),`
`,e.jsxs(s.ul,{className:"contains-task-list",children:[`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","검색창에 지원 종목(",e.jsx(s.code,{children:"삼성전자"}),")과 미지원 종목(",e.jsx(s.code,{children:"삼성SDI"}),")이 함께 검색될 때 지원 종목이 상단에 노출되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","미지원 종목 클릭 시 페이지 이동 없이 인라인 안내가 열리고, ",e.jsx(s.code,{children:'"곧"'})," 같은 기한 약속 표현이 없는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","미지원 종목 안내의 DART 링크가 새 탭(",e.jsx(s.code,{children:'target="_blank" rel="noopener noreferrer"'}),")으로 열리는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ",e.jsx(s.code,{children:"summary_line"}),"이 ",e.jsx(s.code,{children:"null"}),"인 공시 카드가 레이아웃 깨짐 없이 ",e.jsx(s.code,{children:'"요약을 준비 중이에요"'}),"를 표시하는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","정정 공시의 제목에서 ",e.jsx(s.code,{children:"[기재정정]"})," 접두사가 제거되고 ",e.jsx(s.code,{children:"정정"})," 배지가 함께 표시되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","이번 주 공시가 0건일 때 ",e.jsx(s.code,{children:'"이번 주 0건"'}),"이 아니라 숨김 처리되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","마지막 수집 시각 API가 실패해도 홈 전체가 에러 상태로 빠지지 않고 배지만 숨겨지는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","빈 상태에서는 지원 종목 칩이 유지되고, 오류 상태에서는 지원 종목 칩이 숨겨지는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","Light / Dark 모드 모두에서 대비와 Liquid Glass ",e.jsx(s.code,{children:"BottomNav"})," 가독성이 유지되는가?"]}),`
`]})]})}function Q(i={}){const{wrapper:s}={...c(),...i.components};return s?e.jsx(s,{...i,children:e.jsx(n,{...i})}):n(i)}export{Q as default};

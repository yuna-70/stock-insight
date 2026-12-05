import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{u as c,M as i,C as d}from"./blocks-_jS_5DHm.js";import{Default as l,DarkMode as h,NumbersTab as t,CorrectionSuperseded as x,CorrectionFinal as o,NoSummary as j,NoNumbersNonEarnings as m,NoNumbersEarnings as a,Loading as p,NotFound as u,Error as b}from"./S03Detail.stories-DE4C1RMq.js";import"./preload-helper-Dp1pzeXC.js";import"./iframe-B_ZSaMp4.js";import"./index-JxJNGMcR.js";import"./index-Djs0y0Lq.js";import"./cn-B7WOaLOm.js";import"./PageShell-Cjlp5i9R.js";import"./index-fY1b1fYN.js";import"./index-D0N0Ylgg.js";import"./index-BQx9JSZd.js";import"./index-BfvIM5My.js";import"./createLucideIcon-Df5aB10t.js";import"./index-Cw2Y0xlQ.js";import"./check-BJgSCW2h.js";import"./chevron-down-C1jJhsob.js";import"./index-Bt9NlFBw.js";import"./chevron-right-DYVf9Njq.js";import"./index-DaeJ4XkX.js";import"./external-link-CnnVZfZx.js";import"./index-DJjYShj6.js";import"./index-BYr0eTAm.js";import"./index-wQEHdbzZ.js";import"./index-Bn3_ah0F.js";import"./chevron-left-BllmzEIN.js";import"./index-D-d6i8v9.js";import"./formatAmount-DyBC4qU8.js";import"./index-DXUS5olW.js";import"./index-DKtd4qTh.js";import"./index-Dd4DYPTQ.js";import"./index-CP3nfe0l.js";import"./index-D7_d4nFu.js";import"./index-aIiAXNVW.js";import"./index-BU-4DvEY.js";import"./search-x-BZnVw5X3.js";import"./circle-alert-LGV2s78q.js";function r(n){const s={code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",input:"input",li:"li",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{title:"Screens/S-03 공시 상세/Spec"}),`
`,e.jsxs(s.h1,{id:"s-03-공시-상세-disclosuresrcept_no",children:["S-03 공시 상세 (",e.jsx(s.code,{children:"/disclosures/{rcept_no}"}),")"]}),`
`,e.jsx(s.h2,{id:"1-화면-목적--비즈니스-규칙-기획",children:"1. 화면 목적 & 비즈니스 규칙 (기획)"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["공시 1건의 ",e.jsx(s.strong,{children:"AI 요약"}),", ",e.jsx(s.strong,{children:"핵심 KPI 및 1년 전 대비 비교 차트"}),", ",e.jsx(s.strong,{children:"실적 숫자 표"}),"를 확인하고 필요 시 ",e.jsx(s.strong,{children:"DART 원문"}),"으로 이동한다."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"URL 규칙"}),": ",e.jsx(s.code,{children:"/disclosures/{rcept_no}?tab=numbers"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"tab"})," 생략 시 ",e.jsx(s.code,{children:"요약"}),", ",e.jsx(s.code,{children:"tab=numbers"}),"는 ",e.jsx(s.code,{children:"숫자 표"})," 탭 활성화."]}),`
`,e.jsxs(s.li,{children:["비실적 공시라도 ",e.jsx(s.code,{children:"요약"}),"·",e.jsx(s.code,{children:"숫자 표"})," 두 탭을 항상 노출한다(숫자 표 탭 진입 시 전용 빈 상태 안내)."]}),`
`]}),`
`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"정정 공시 배너 규칙"}),":",`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["정정 최종본: 상단에 차분한 안내 배너(",e.jsx(s.code,{children:'"{MM.DD}에 정정된 최종 공시예요"'}),")와 ",e.jsx(s.code,{children:"정정"})," 배지를 표시한다."]}),`
`,e.jsxs(s.li,{children:["정정된 과거 공시(v1.5): 상단에 노란 경고 배너(",e.jsx(s.code,{children:'"정정된 공시가 있어요 / {MM.DD}에 숫자를 고쳐 다시 냈어요 / 최신 보기 ›"'}),")를 표시한다."]}),`
`]}),`
`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"AI 요약 & 숫자 표기 규칙"}),":",`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["서버 숫자 검증을 통과한 요약(",e.jsx(s.code,{children:"summary !== null"}),")만 노출하며, ",e.jsx(s.code,{children:"null"}),"이면 회색 ",e.jsx(s.code,{children:'"요약을 준비 중이에요"'}),"를 표시한다. 클라이언트에서 숫자를 임의 변형하지 않는다."]}),`
`,e.jsxs(s.li,{children:["원문 근거(",e.jsx(s.code,{children:"evidence[]"}),")는 ",e.jsx(s.code,{children:"Collapsible"}),"(",e.jsx(s.code,{children:'"원문에서 확인하기"'}),")로 토글하며, 빈 배열이면 숨긴다."]}),`
`,e.jsxs(s.li,{children:["카드·차트 금액은 1조 이상 조·억 분리(",e.jsx(s.code,{children:"86조 412억원"}),"), 1조 미만 ",e.jsx(s.code,{children:"억원"}),", ",e.jsx(s.code,{children:".0"})," 제거."]}),`
`,e.jsxs(s.li,{children:["숫자 표는 ",e.jsx(s.code,{children:"억원"})," 단일 단위로 통일(",e.jsx(s.code,{children:'"단위 억원 · 증감은 1년 전 대비"'}),"), ",e.jsx(s.code,{children:"누계실적"})," 행이 없으면 ",e.jsx(s.code,{children:"이번 분기 / 올해 누적"})," 토글을 숨긴다."]}),`
`,e.jsxs(s.li,{children:["증감은 색상만으로 전달하지 않고 상승 빨강 ",e.jsx(s.code,{children:"▲"}),", 하락 파랑 ",e.jsx(s.code,{children:"▼"})," 기호를 함께 표기하며, ",e.jsx(s.code,{children:"null"})," 값은 ",e.jsx(s.code,{children:'"-"'}),"로 표시한다."]}),`
`]}),`
`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"하단 고정 CTA"}),": ",e.jsx(s.code,{children:'"DART 원문 보기 ↗"'})," 버튼은 새 탭(",e.jsx(s.code,{children:'target="_blank" rel="noopener noreferrer"'}),")으로 오픈한다."]}),`
`]}),`
`,e.jsx(s.h2,{id:"2-라이브-ui--상태-시뮬레이터-디자인",children:"2. 라이브 UI & 상태 시뮬레이터 (디자인)"}),`
`,e.jsx(s.h3,{id:"기본-상태--요약-탭-light",children:"기본 상태 — 요약 탭 (Light)"}),`
`,e.jsx(d,{of:l}),`
`,e.jsx(s.h3,{id:"다크-모드-dark",children:"다크 모드 (Dark)"}),`
`,e.jsx(d,{of:h}),`
`,e.jsxs(s.h3,{id:"숫자-표-탭-tabnumbers--이번-분기--올해-누적-토글",children:["숫자 표 탭 (",e.jsx(s.code,{children:"?tab=numbers"})," · 이번 분기 / 올해 누적 토글)"]}),`
`,e.jsx(d,{of:t}),`
`,e.jsx(s.h3,{id:"정정된-과거-공시-배너-v15-superseded",children:"정정된 과거 공시 배너 (v1.5 Superseded)"}),`
`,e.jsx(d,{of:x}),`
`,e.jsx(s.h3,{id:"정정-최종본-공시",children:"정정 최종본 공시"}),`
`,e.jsx(d,{of:o}),`
`,e.jsxs(s.h3,{id:"요약-없음-상태-summary-null",children:["요약 없음 상태 (",e.jsx(s.code,{children:"summary: null"}),")"]}),`
`,e.jsx(d,{of:j}),`
`,e.jsx(s.h3,{id:"숫자-표-없음--비실적-공시--실적-공시",children:"숫자 표 없음 — 비실적 공시 / 실적 공시"}),`
`,e.jsx(d,{of:m}),`
`,e.jsx(d,{of:a}),`
`,e.jsx(s.h3,{id:"로딩--404--오류-상태",children:"로딩 · 404 · 오류 상태"}),`
`,e.jsx(d,{of:p}),`
`,e.jsx(d,{of:u}),`
`,e.jsx(d,{of:b}),`
`,e.jsx(s.h2,{id:"3-ui-영역--api-데이터-매핑-febe-공용-계약",children:"3. UI 영역 ↔ API 데이터 매핑 (FE·BE 공용 계약)"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"UI 영역"}),e.jsx(s.th,{children:"상태"}),e.jsxs(s.th,{children:["API 필드 (",e.jsx(s.code,{children:"GET /disclosures/{rcept_no}"}),")"]}),e.jsx(s.th,{children:"Fallback / 비고"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"기업명·종목코드"}),e.jsx(s.td,{children:"BE 협의"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"corp_name"}),", ",e.jsx(s.code,{children:"stock_code"})," ",e.jsx(s.em,{children:"(신규 BE 과제 ⑥)"})]}),e.jsxs(s.td,{children:["헤더 ",e.jsx(s.code,{children:"44px"})," 아바타 + ",e.jsx(s.code,{children:'"{corp_name} {stock_code}"'})]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"공시 제목·날짜"}),e.jsx(s.td,{children:"확정"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"report_nm"}),", ",e.jsx(s.code,{children:"rcept_dt"})]}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"[기재정정]"})," 제거, ",e.jsx(s.code,{children:"YYYY.MM.DD"})]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"정정 공시 배너"}),e.jsx(s.td,{children:"BE 협의"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"is_correction"}),", ",e.jsx(s.code,{children:"latest_rcept_no"})," ",e.jsx(s.em,{children:"(BE 과제 ④)"})]}),e.jsx(s.td,{children:"과거 공시: 노란 경고 배너 / 최종본: 안내 배너"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"1줄 헤드라인"}),e.jsx(s.td,{children:"BE 협의"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"headline"})," / ",e.jsx(s.code,{children:"summary_line"})," ",e.jsx(s.em,{children:"(신규 BE 과제 ⑤)"})]}),e.jsxs(s.td,{children:["없으면 생략하고 ",e.jsx(s.code,{children:"summary"})," 본문만 노출"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"AI 요약 본문"}),e.jsx(s.td,{children:"확정"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"summary"})}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"null"}),"이면 ",e.jsx(s.code,{children:'"요약을 준비 중이에요"'})]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"원문 근거 문장"}),e.jsx(s.td,{children:"확정"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"evidence[]"})}),e.jsxs(s.td,{children:["빈 배열이면 ",e.jsx(s.code,{children:'"원문에서 확인하기"'})," 토글 숨김"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"KPI·YoY·숫자 표"}),e.jsx(s.td,{children:"확정"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"numbers[]"})," (",e.jsx(s.code,{children:"scope"}),": ",e.jsx(s.code,{children:"당해실적"})," / ",e.jsx(s.code,{children:"누계실적"}),")"]}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"null"})," 셀은 ",e.jsx(s.code,{children:'"-"'}),", ",e.jsx(s.code,{children:"누계실적"})," 없으면 토글 숨김"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"DART 원문 CTA"}),e.jsx(s.td,{children:"확정"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"dart_url"})}),e.jsx(s.td,{children:"하단 고정 버튼, 새 탭 오픈"})]})]})]}),`
`,e.jsx(s.h2,{id:"4-엣지케이스--qa-체크리스트",children:"4. 엣지케이스 & QA 체크리스트"}),`
`,e.jsxs(s.ul,{className:"contains-task-list",children:[`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ",e.jsx(s.code,{children:"summary"}),"가 ",e.jsx(s.code,{children:"null"}),"일 때 깨지지 않고 ",e.jsx(s.code,{children:'"요약을 준비 중이에요"'}),"가 표시되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ",e.jsx(s.code,{children:"evidence"}),"가 빈 배열일 때 ",e.jsx(s.code,{children:'"원문에서 확인하기"'})," 토글이 숨겨지는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ",e.jsx(s.code,{children:"numbers[]"}),"에 ",e.jsx(s.code,{children:"누계실적"})," 행이 없을 때 ",e.jsx(s.code,{children:"이번 분기 / 올해 누적"})," 토글이 자동으로 숨겨지는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","비실적 공시와 실적 공시의 숫자 표 빈 상태 안내 문구가 올바르게 분기되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","상승(",e.jsx(s.code,{children:"▲"}),")·하락(",e.jsx(s.code,{children:"▼"}),") 기호가 색상과 함께 표시되고 ",e.jsx(s.code,{children:"null"})," 값이 ",e.jsx(s.code,{children:'"-"'}),"로 처리되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","정정된 과거 공시(v1.5)에서 노란 경고 배너와 ",e.jsx(s.code,{children:"[최신 보기 ›]"}),"가 정상 표시되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","DART 원문 버튼이 ",e.jsx(s.code,{children:'target="_blank" rel="noopener noreferrer"'}),"로 새 탭 오픈되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","404 / 네트워크 오류 시 적절한 폴백 UI와 ",e.jsx(s.code,{children:"[홈으로]"})," / ",e.jsx(s.code,{children:"[다시 시도]"})," CTA가 노출되는가?"]}),`
`]})]})}function se(n={}){const{wrapper:s}={...c(),...n.components};return s?e.jsx(s,{...n,children:e.jsx(r,{...n})}):r(n)}export{se as default};

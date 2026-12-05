import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{u as n,M as r,C as d}from"./blocks-_jS_5DHm.js";import{Default as l,DarkMode as t,FilteredByEarnings as h,PeriodSheetOpen as x,Loading as o,EmptyAll as j,EmptyFiltered as m,NotFound as a,Error as p}from"./S02StockList.stories-C9w5-g8L.js";import"./preload-helper-Dp1pzeXC.js";import"./iframe-B_ZSaMp4.js";import"./index-JxJNGMcR.js";import"./index-Djs0y0Lq.js";import"./cn-B7WOaLOm.js";import"./PageShell-Cjlp5i9R.js";import"./index-DJjYShj6.js";import"./index-IZLtMEHF.js";import"./index-D0N0Ylgg.js";import"./index-BQx9JSZd.js";import"./index-BYr0eTAm.js";import"./index-Bn3_ah0F.js";import"./chevron-right-DYVf9Njq.js";import"./createLucideIcon-Df5aB10t.js";import"./index-DBBh7LqB.js";import"./index-DKtd4qTh.js";import"./index-Dd4DYPTQ.js";import"./index-D3DO50Lk.js";import"./index-3xM4dgBY.js";import"./index-CP3nfe0l.js";import"./index-Cw2Y0xlQ.js";import"./index-D7_d4nFu.js";import"./chevron-down-C1jJhsob.js";import"./check-BJgSCW2h.js";import"./index-XOZDtUwS.js";import"./chevron-left-BllmzEIN.js";import"./search-x-BZnVw5X3.js";import"./circle-alert-LGV2s78q.js";import"./inbox-ChIDzu8d.js";function c(i){const s={code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",input:"input",li:"li",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Screens/S-02 종목 공시 목록/Spec"}),`
`,e.jsxs(s.h1,{id:"s-02-종목-공시-목록-stocksstock_code",children:["S-02 종목 공시 목록 (",e.jsx(s.code,{children:"/stocks/{stock_code}"}),")"]}),`
`,e.jsx(s.h2,{id:"1-화면-목적--비즈니스-규칙-기획",children:"1. 화면 목적 & 비즈니스 규칙 (기획)"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["특정 종목의 공시를 ",e.jsx(s.strong,{children:"유형별·기간별로 필터링"}),"해 날짜 그룹 단위로 훑어보고, 공시 상세(",e.jsx(s.code,{children:"S-03"}),")로 이동한다."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"URL 규칙"}),": ",e.jsx(s.code,{children:"/stocks/{stock_code}?type=실적&period=3m"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"type"}),": 생략 시 ",e.jsx(s.code,{children:"전체"}),", 허용값 ",e.jsx(s.code,{children:"실적 | 회사계획 | 주주환원"})]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"period"}),": ",e.jsx(s.code,{children:"1m | 3m | 6m | 1y"}),", 기본값 ",e.jsx(s.code,{children:"3m"})]}),`
`,e.jsxs(s.li,{children:["존재하지 않거나 미지원 종목코드 진입 시 ",e.jsxs(s.strong,{children:["404(",e.jsx(s.code,{children:"S-04"}),")"]})," 상태를 표시한다."]}),`
`]}),`
`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"내비게이션 & 히스토리 규칙"}),":",`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["좌측 상단 뒤로가기(",e.jsx(s.code,{children:"44×44px"}),")는 앱 내 히스토리가 있으면 뒤로 이동하고, 외부 공유 링크로 직접 진입한 경우 ",e.jsx(s.code,{children:"/"}),"로 ",e.jsx(s.code,{children:"replace"})," 이동한다."]}),`
`,e.jsxs(s.li,{children:["유형 필터·기간 변경 시 URL 쿼리스트링은 ",e.jsx(s.code,{children:"replace"}),"로 갱신한다(히스토리 누적 금지)."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"S-03"}),"에서 돌아올 때 스크롤 위치·선택된 유형·기간을 유지한다."]}),`
`,e.jsx(s.li,{children:"기간 바텀시트가 열려 있을 때 브라우저/기기 뒤로가기는 화면 이탈이 아니라 시트만 닫는다."}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"S-04"}),"(404)의 ",e.jsx(s.code,{children:"[홈으로]"})," 버튼은 ",e.jsx(s.code,{children:"replace"}),"로 ",e.jsx(s.code,{children:"/"}),"로 이동한다."]}),`
`]}),`
`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"목록 & 페이지네이션 규칙"}),":",`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["날짜별 그룹 헤더(",e.jsx(s.code,{children:"오늘"}),", ",e.jsx(s.code,{children:"11.28"}),", ",e.jsx(s.code,{children:"10.29"}),", 전년도 ",e.jsx(s.code,{children:"25.10.29"}),") 아래에 종목명·아바타를 생략한 공시 카드를 노출한다."]}),`
`,e.jsxs(s.li,{children:["정정 공시는 최종본 1건만 노출하며 ",e.jsx(s.code,{children:"정정"})," 배지를 붙이고 ",e.jsx(s.code,{children:"[기재정정]"})," 접두사를 제거한다."]}),`
`,e.jsxs(s.li,{children:["무한 스크롤(",e.jsx(s.code,{children:"limit=20"}),", ",e.jsx(s.code,{children:"offset"}),")로 추가 로드하며, 마지막 페이지 도달 시 하단에 ",e.jsx(s.code,{children:'"더 이상 공시가 없어요"'}),"를 표시한다."]}),`
`]}),`
`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"빈 상태 CTA 규칙"}),":",`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"period !== '1y'"}),"일 때 공시가 0건이면 ",e.jsx(s.code,{children:"[최근 1년으로 보기]"})," CTA를 제공해 즉시 기간을 확장한다."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"period === '1y'"}),"에서 특정 유형이 0건이면 ",e.jsx(s.code,{children:"[전체 공시 보기]"})," CTA를 제공한다."]}),`
`]}),`
`]}),`
`]}),`
`,e.jsx(s.h2,{id:"2-라이브-ui--상태-시뮬레이터-디자인",children:"2. 라이브 UI & 상태 시뮬레이터 (디자인)"}),`
`,e.jsx(s.h3,{id:"기본-상태-light",children:"기본 상태 (Light)"}),`
`,e.jsx(d,{of:l}),`
`,e.jsx(s.h3,{id:"다크-모드-dark",children:"다크 모드 (Dark)"}),`
`,e.jsx(d,{of:t}),`
`,e.jsxs(s.h3,{id:"유형-필터-적용-type실적",children:["유형 필터 적용 (",e.jsx(s.code,{children:"type=실적"}),")"]}),`
`,e.jsx(d,{of:h}),`
`,e.jsxs(s.h3,{id:"기간-선택-바텀시트-1m--3m--6m--1y",children:["기간 선택 바텀시트 (",e.jsx(s.code,{children:"1m · 3m · 6m · 1y"}),")"]}),`
`,e.jsx(d,{of:x}),`
`,e.jsx(s.h3,{id:"로딩-상태-스켈레톤",children:"로딩 상태 (스켈레톤)"}),`
`,e.jsx(d,{of:o}),`
`,e.jsxs(s.h3,{id:"빈-상태--전체-0건-최근-1년으로-보기",children:["빈 상태 — 전체 0건 (",e.jsx(s.code,{children:"[최근 1년으로 보기]"}),")"]}),`
`,e.jsx(d,{of:j}),`
`,e.jsx(s.h3,{id:"빈-상태--유형-필터-0건",children:"빈 상태 — 유형 필터 0건"}),`
`,e.jsx(d,{of:m}),`
`,e.jsxs(s.h3,{id:"404-상태-s-04--찾을-수-없는-종목",children:["404 상태 (",e.jsx(s.code,{children:"S-04"})," — 찾을 수 없는 종목)"]}),`
`,e.jsx(d,{of:a}),`
`,e.jsxs(s.h3,{id:"오류-상태-다시-시도",children:["오류 상태 (",e.jsx(s.code,{children:"[다시 시도]"}),")"]}),`
`,e.jsx(d,{of:p}),`
`,e.jsx(s.h2,{id:"3-ui-영역--api-데이터-매핑-febe-공용-계약",children:"3. UI 영역 ↔ API 데이터 매핑 (FE·BE 공용 계약)"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"UI 영역"}),e.jsx(s.th,{children:"상태"}),e.jsx(s.th,{children:"API 엔드포인트 / 필드"}),e.jsx(s.th,{children:"Fallback / 비고"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"종목 헤더 정보"}),e.jsx(s.td,{children:"확정"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"GET /stocks/{stock_code}"})," (",e.jsx(s.code,{children:"corp_name"}),", ",e.jsx(s.code,{children:"stock_code"}),")"]}),e.jsxs(s.td,{children:["404 응답 시 ",e.jsx(s.code,{children:"S-04"})," 화면 표시"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"공시 목록 & 건수"}),e.jsx(s.td,{children:"BE 협의"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"GET /stocks/{stock_code}/disclosures?type=&period=3m&limit=20&offset=0"})}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"total"}),", ",e.jsx(s.code,{children:"items[]"})," 페이지네이션 ",e.jsx(s.em,{children:"(신규 BE 과제 ⑦)"})]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"공시 유형 배지"}),e.jsx(s.td,{children:"확정"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"item.type_label"})," (",e.jsx(s.code,{children:"실적"})," · ",e.jsx(s.code,{children:"회사계획"})," · ",e.jsx(s.code,{children:"주주환원"}),")"]}),e.jsx(s.td,{children:e.jsx(s.code,{children:'Badge variant="type"'})})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"정정 공시 배지"}),e.jsx(s.td,{children:"BE 협의"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"item.is_correction"})," ",e.jsx(s.em,{children:"(BE 과제 ③)"})]}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"true"}),"이면 ",e.jsx(s.code,{children:'Badge variant="fix"'})," + ",e.jsx(s.code,{children:"[기재정정]"})," 제거"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"AI 한 줄 요약"}),e.jsx(s.td,{children:"확정"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"item.summary_line"})}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"null"}),"이면 ",e.jsx(s.code,{children:'"요약을 준비 중이에요"'})]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"날짜 그룹 헤더"}),e.jsx(s.td,{children:"확정"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"item.rcept_dt"})," (KST 변환)"]}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"오늘"})," / ",e.jsx(s.code,{children:"어제"})," / ",e.jsx(s.code,{children:"MM.DD"})," / 전년도 ",e.jsx(s.code,{children:"YY.MM.DD"})]})]})]})]}),`
`,e.jsx(s.h2,{id:"4-엣지케이스--qa-체크리스트",children:"4. 엣지케이스 & QA 체크리스트"}),`
`,e.jsxs(s.ul,{className:"contains-task-list",children:[`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","유형 필터나 기간 변경 시 브라우저 히스토리가 쌓이지 않고 ",e.jsx(s.code,{children:"replace"}),"로 URL만 갱신되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ",e.jsx(s.code,{children:"S-03"})," 공시 상세로 진입 후 뒤로 돌아왔을 때 필터·기간·스크롤 위치가 유지되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","기간 바텀시트가 열려 있을 때 뒤로가기 시 시트만 닫히는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ",e.jsx(s.code,{children:"period"}),"가 ",e.jsx(s.code,{children:"1m"}),"/",e.jsx(s.code,{children:"3m"}),"/",e.jsx(s.code,{children:"6m"}),"이고 결과가 0건일 때 ",e.jsx(s.code,{children:"[최근 1년으로 보기]"})," CTA가 노출되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","존재하지 않는 ",e.jsx(s.code,{children:"stock_code"})," URL 직접 진입 시 ",e.jsx(s.code,{children:"S-04"})," 상태(",e.jsx(s.code,{children:'"찾을 수 없는 종목이에요"'})," + ",e.jsx(s.code,{children:"[홈으로]"}),")가 표시되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","무한 스크롤 마지막 페이지에서 ",e.jsx(s.code,{children:'"더 이상 공시가 없어요"'})," 문구가 중복 없이 1회 노출되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","Light / Dark 모드 모두에서 필터 필 활성/비활성 및 바텀시트 대비가 명확한가?"]}),`
`]})]})}function H(i={}){const{wrapper:s}={...n(),...i.components};return s?e.jsx(s,{...i,children:e.jsx(c,{...i})}):c(i)}export{H as default};

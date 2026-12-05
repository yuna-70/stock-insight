import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{u as r,M as c,C as i}from"./blocks-BZtS7SFw.js";import{Default as l,NoSummary as t}from"./S03Detail.stories-BZwaI07-.js";import"./preload-helper-Dp1pzeXC.js";import"./iframe-BHsQYIVa.js";import"./index-B8hBefhu.js";import"./index-DPQ0zDVV.js";import"./cn-B7WOaLOm.js";import"./createLucideIcon-Df3hiB1q.js";import"./chevron-up-BnQBtxXD.js";import"./chevron-down-Ba7Qxp-N.js";import"./index-BCbJYvAy.js";import"./index-CfVLlH6J.js";import"./index-y_w-ku0x.js";function n(d){const s={code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",input:"input",li:"li",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r(),...d.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Screens/S-03 공시 상세/Spec"}),`
`,e.jsxs(s.h1,{id:"s-03-공시-상세-disclosuresrcept_no",children:["S-03 공시 상세 (",e.jsx(s.code,{children:"/disclosures/{rcept_no}"}),")"]}),`
`,e.jsx(s.h2,{id:"1-화면-목적--비즈니스-규칙-기획",children:"1. 화면 목적 & 비즈니스 규칙 (기획)"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"공시 1건의 AI 요약과 원문 숫자를 대조 확인하고, 필요 시 DART 원문으로 이동한다."}),`
`,e.jsxs(s.li,{children:["서버 숫자 검증을 통과한 요약(",e.jsx(s.code,{children:"summary !== null"}),")만 노출한다."]}),`
`]}),`
`,e.jsx(s.h2,{id:"2-라이브-ui--상태-시뮬레이터-디자인",children:"2. 라이브 UI & 상태 시뮬레이터 (디자인)"}),`
`,e.jsx(s.h3,{id:"기본-상태-요약--원문-근거",children:"기본 상태 (요약 + 원문 근거)"}),`
`,e.jsx(i,{of:l}),`
`,e.jsxs(s.h3,{id:"요약-없음-상태-summary-null",children:["요약 없음 상태 (",e.jsx(s.code,{children:"summary: null"}),")"]}),`
`,e.jsx(i,{of:t}),`
`,e.jsx(s.h2,{id:"3-ui-영역--api-데이터-매핑-febe-공용-계약",children:"3. UI 영역 ↔ API 데이터 매핑 (FE·BE 공용 계약)"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"UI 영역"}),e.jsx(s.th,{children:"상태"}),e.jsxs(s.th,{children:["API 필드 (",e.jsx(s.code,{children:"GET /disclosures/{rcept_no}"}),")"]}),e.jsx(s.th,{children:"Fallback / 비고"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"AI 요약 본문"}),e.jsx(s.td,{children:"확정"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"DisclosureDetail.summary"})}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"null"}),"이면 ",e.jsx(s.code,{children:'"요약을 준비 중이에요."'})]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"원문 근거 문장"}),e.jsx(s.td,{children:"확정"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"DisclosureDetail.evidence[]"})}),e.jsx(s.td,{children:"빈 배열이면 근거 토글 숨김"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"실적 숫자 표"}),e.jsx(s.td,{children:"확정"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"DisclosureDetail.numbers[]"})}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"scope"}),"(",e.jsx(s.code,{children:"당해실적"}),"/",e.jsx(s.code,{children:"누계실적"}),")로 분기"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"DART 원문 링크"}),e.jsx(s.td,{children:"확정"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"DisclosureDetail.dart_url"})}),e.jsx(s.td,{children:"새 탭 오픈"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"정정 공시 배너"}),e.jsx(s.td,{children:"BE 협의"}),e.jsx(s.td,{children:e.jsxs(s.em,{children:["(추후 ",e.jsx(s.code,{children:"openapi.yaml"}),"에 추가 예정)"]})}),e.jsx(s.td,{children:"—"})]})]})]}),`
`,e.jsx(s.h2,{id:"4-엣지케이스--qa-체크리스트",children:"4. 엣지케이스 & QA 체크리스트"}),`
`,e.jsxs(s.ul,{className:"contains-task-list",children:[`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ",e.jsx(s.code,{children:"summary"}),"가 ",e.jsx(s.code,{children:"null"}),"일 때 깨지지 않고 안내 문구가 표시되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ",e.jsx(s.code,{children:"evidence"}),"가 빈 배열일 때 근거 버튼이 숨겨지는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","API 404 / 네트워크 오류 시 적절한 폴백 UI가 노출되는가?"]}),`
`]})]})}function A(d={}){const{wrapper:s}={...r(),...d.components};return s?e.jsx(s,{...d,children:e.jsx(n,{...d})}):n(d)}export{A as default};

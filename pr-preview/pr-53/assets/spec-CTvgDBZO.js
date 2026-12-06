import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{u as c,M as n}from"./blocks-C2h8h-6F.js";import{S as r}from"./SpecStoryCarousel-DXEXkzJP.js";import{Default as l,Loading as t,Empty as h,Error as x}from"./S01Home.stories-B06b2GFH.js";import"./preload-helper-Dp1pzeXC.js";import"./iframe-DwQxNkww.js";import"./index-B8lSuZCP.js";import"./index-nObTj3eP.js";import"./react-Jxo1X35i.js";import"./chevron-left-D62F71QN.js";import"./createLucideIcon-DQmU-g0D.js";import"./index-DCC7QGlE.js";import"./chevron-right-YDuKNSFd.js";import"./PageShell-12-eZ5mi.js";import"./cn-B7WOaLOm.js";import"./index-CpvZRKLK.js";import"./index-BUJDVkGf.js";import"./index-BQx9JSZd.js";import"./index-DJjYShj6.js";import"./index-0jUYsS1q.js";import"./index-D0N0Ylgg.js";import"./index-BYr0eTAm.js";import"./index-Bn3_ah0F.js";import"./index-DKtd4qTh.js";import"./index-Dd4DYPTQ.js";import"./index-BzvBwQet.js";import"./index-C5hywCiV.js";import"./index-DGU6fPel.js";import"./index-CA1dBEiK.js";import"./inbox-D8k9fmyv.js";import"./circle-alert-CtIFDl_X.js";function i(d){const s={code:"code",em:"em",h1:"h1",h2:"h2",input:"input",li:"li",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c(),...d.components};return e.jsxs(e.Fragment,{children:[e.jsx(n,{title:"Screens/S-01 홈/Spec"}),`
`,e.jsxs(s.h1,{id:"s-01-홈-",children:["S-01 홈 (",e.jsx(s.code,{children:"/"}),")"]}),`
`,e.jsx(s.h2,{id:"1-화면-목적--비즈니스-규칙-기획",children:"1. 화면 목적 & 비즈니스 규칙 (기획)"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["서비스 진입점으로, 초보 투자자가 **AI 추천 질문으로 바로 대화를 시작(",e.jsx(s.code,{children:"S-04"}),")**하거나 **최근 90일 내 올라온 주요 소식(공시 요약)**을 빠르게 훑고 상세(",e.jsx(s.code,{children:"S-03"}),") 또는 전체 목록으로 이동한다."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"URL 규칙"}),": ",e.jsx(s.code,{children:"/"})," (모바일 웹뷰 상단 ",e.jsx(s.code,{children:"safe-area"})," 반영, 별도 앱 헤더 없음)."]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["AI 추천 질문 (",e.jsx(s.code,{children:"HomeAiPromptCard"}),")"]}),":",`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["AI 닉네임(기본값 ",e.jsx(s.code,{children:"'젤리'"}),")을 사용해 ",e.jsx(s.code,{children:'"{닉네임}에게 바로 물어보세요"'}),"와 보조 문구(",e.jsx(s.code,{children:'"어려운 주식 {닉네임}(과/와) 함께 알아봐요"'}),")를 노출한다."]}),`
`,e.jsxs(s.li,{children:["상단 헤더 영역 탭 시 AI 챗봇(",e.jsx(s.code,{children:"S-04"}),") 빈 화면으로 이동하고, 추천 질문 3개 중 하나를 탭하면 해당 질문을 즉시 전송한 상태로 챗봇에 진입한다."]}),`
`,e.jsx(s.li,{children:"피드가 빈 상태·오류 상태일 때도 AI 추천 질문 섹션은 유지한다."}),`
`]}),`
`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"주요 소식 피드"}),":",`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["최근 90일 내 주요 유형(",e.jsx(s.code,{children:"실적 · 회사계획 · 주주환원"}),") 공시 중 최신 ",e.jsx(s.strong,{children:"최대 3건"}),"(동일 날짜는 ",e.jsx(s.code,{children:"rcept_no"})," 내림차순)을 ",e.jsx(s.strong,{children:"단일 흰색 카드 내부 ROW 리스트"}),"로 노출한다."]}),`
`,e.jsxs(s.li,{children:["정정 공시는 ",e.jsx(s.strong,{children:"최종본만 1건"})," 노출한다."]}),`
`,e.jsxs(s.li,{children:["홈 ROW는 초보 투자자 친화 구성을 위해 공시 유형·정정 배지와 원문 보고서명을 숨기고, ",e.jsxs(s.strong,{children:[e.jsx(s.code,{children:"[아바타] 종목명 · 날짜"})," → ",e.jsx(s.code,{children:"AI 한 줄 요약"})," → ",e.jsx(s.code,{children:"핵심 수치 하이라이트 칩"})]})," 3단과 우측 중앙 ",e.jsx(s.code,{children:">"})," 아이콘으로 구성한다."]}),`
`,e.jsxs(s.li,{children:["AI 요약이 아직 없는(",e.jsx(s.code,{children:"summary === null"}),") 공시는 보고서명과 함께 회색 ",e.jsx(s.code,{children:'"요약을 준비 중이에요"'}),"로 표시한다."]}),`
`,e.jsxs(s.li,{children:["3건 이후 더 많은 소식이 있으면 카드 하단 구분선 아래에 ",e.jsx(s.code,{children:"주요 소식 더보기"})," 푸터 버튼을 노출한다."]}),`
`]}),`
`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"로딩·오류·면책"}),":",`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["로딩은 ",e.jsx(s.code,{children:"0.3s"})," 초과 시에만 단일 카드 내부 스켈레톤 ROW 3개를 노출하고 최소 ",e.jsx(s.code,{children:"0.5s"})," 유지(스피너 금지), 요청 타임아웃 ",e.jsx(s.code,{children:"10s"}),"."]}),`
`,e.jsxs(s.li,{children:["하단에 고정 면책 문구(",e.jsx(s.code,{children:'"투자 권유가 아니며, 판단의 근거는 원문 공시를 확인하세요."'}),")와 Liquid Glass 5탭 ",e.jsx(s.code,{children:"BottomNav"}),"를 배치한다."]}),`
`]}),`
`]}),`
`]}),`
`,e.jsx(s.h2,{id:"2-라이브-ui--상태-시뮬레이터-디자인",children:"2. 라이브 UI & 상태 시뮬레이터 (디자인)"}),`
`,e.jsx(r,{cases:[{label:"기본 상태",of:l},{label:"로딩 상태",description:"0.3s 초과 시 단일 카드 내 스켈레톤 ROW 3개 노출 (스피너 금지)",of:t},{label:"빈 상태",description:"최근 90일 주요 소식 0건 · AI 추천 질문은 유지",of:h},{label:"오류 상태",description:"재시도 버튼 노출 · AI 추천 질문은 유지",of:x}]}),`
`,e.jsx(s.h2,{id:"3-ui-영역--api-데이터-매핑-febe-공용-계약",children:"3. UI 영역 ↔ API 데이터 매핑 (FE·BE 공용 계약)"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"UI 영역"}),e.jsx(s.th,{children:"상태"}),e.jsx(s.th,{children:"API 엔드포인트 / 필드"}),e.jsx(s.th,{children:"Fallback / 비고"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"AI 닉네임"}),e.jsx(s.td,{children:"확정"}),e.jsxs(s.td,{children:["사용자 설정 또는 기본값 ",e.jsx(s.code,{children:"'젤리'"})]}),e.jsxs(s.td,{children:["미지정 시 ",e.jsx(s.code,{children:"'젤리'"}),", 조사(",e.jsx(s.code,{children:"과/와"}),") 자동 처리"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"AI 추천 질문"}),e.jsx(s.td,{children:"BE 협의"}),e.jsxs(s.td,{children:["정적 추천 질문 또는 ",e.jsx(s.code,{children:"GET /chat/prompts"})]}),e.jsxs(s.td,{children:["3개 노출, 탭 시 ",e.jsx(s.code,{children:"S-04"}),"로 질문 즉시 전송"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"주요 소식 목록"}),e.jsx(s.td,{children:"확정"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"GET /disclosures/recent?limit=3"})," (",e.jsx(s.code,{children:"items[]"}),")"]}),e.jsxs(s.td,{children:["최근 90일, 최대 3건, 최종본만 노출 ",e.jsx(s.em,{children:"(BE 과제 ③)"})]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"종목명 · 아바타"}),e.jsx(s.td,{children:"확정"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"item.corp_name"}),", ",e.jsx(s.code,{children:"item.stock_code"})]}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"CompanyAvatar"})," 20px 원형 + 종목명 · ",e.jsx(s.code,{children:"dateLabel"})]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"AI 한 줄 요약"}),e.jsx(s.td,{children:"확정"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"item.summary_line"})}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"null"}),"이면 원문 제목 + ",e.jsx(s.code,{children:'"요약을 준비 중이에요"'})]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"핵심 수치 칩"}),e.jsx(s.td,{children:"BE 협의"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"item.highlights[]"})," (",e.jsx(s.code,{children:"label"}),", ",e.jsx(s.code,{children:"value"}),", ",e.jsx(s.code,{children:"tone"}),")"]}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"up"}),"/",e.jsx(s.code,{children:"down"}),"/",e.jsx(s.code,{children:"neutral"})," 톤 매핑, 없으면 영역 숨김"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"주요 소식 더보기"}),e.jsx(s.td,{children:"확정"}),e.jsxs(s.td,{children:["목록 총 개수 또는 ",e.jsx(s.code,{children:"has_more"})," (",e.jsx(s.code,{children:"hasMoreDisclosures"}),")"]}),e.jsx(s.td,{children:"3건 이후 소식이 있으면 카드 하단 푸터 버튼 노출"})]})]})]}),`
`,e.jsx(s.h2,{id:"4-엣지케이스--qa-체크리스트",children:"4. 엣지케이스 & QA 체크리스트"}),`
`,e.jsxs(s.ul,{className:"contains-task-list",children:[`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","AI 닉네임이 받침 유무에 따라 조사(",e.jsx(s.code,{children:"과/와"}),")가 자연스럽게 바뀌는가? (예: ",e.jsx(s.code,{children:"젤리와"}),", ",e.jsx(s.code,{children:"공시봇과"}),")"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","추천 질문 카드 탭 시 ",e.jsx(s.code,{children:"S-04"}),"로 이동하며 해당 질문이 즉시 전송되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","주요 소식이 3건을 초과할 때 홈에서는 최대 3건만 노출되고 하단 ",e.jsx(s.code,{children:"주요 소식 더보기"})," 버튼이 표시되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ",e.jsx(s.code,{children:"summary_line"}),"이 ",e.jsx(s.code,{children:"null"}),"인 소식 ROW가 레이아웃 깨짐 없이 ",e.jsx(s.code,{children:'"요약을 준비 중이에요"'}),"를 표시하는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ",e.jsx(s.code,{children:"highlights"}),"가 빈 배열인 항목도 여백 어긋남 없이 자연스럽게 렌더링되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","홈 피드가 빈 상태·오류 상태일 때도 상단 AI 추천 질문 섹션이 유지되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","모바일 웹뷰 상·하단 ",e.jsx(s.code,{children:"safe-area"}),"와 Light / Dark 모드에서 카드 대비 및 Liquid Glass ",e.jsx(s.code,{children:"BottomNav"})," 가독성이 유지되는가?"]}),`
`]})]})}function X(d={}){const{wrapper:s}={...c(),...d.components};return s?e.jsx(s,{...d,children:e.jsx(i,{...d})}):i(d)}export{X as default};

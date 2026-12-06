import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{u as d,M as r}from"./blocks-BZ0c21iG.js";import{S as c}from"./SpecStoryCarousel-DEr0z4st.js";import{Default as l,Loading as t,Empty as o,Error as h}from"./S05News.stories-DsnoGxZw.js";import"./preload-helper-Dp1pzeXC.js";import"./iframe-z-K3g0mo.js";import"./index-DI7clwe4.js";import"./index-Eh-84Kwp.js";import"./react-MwRauTzg.js";import"./chevron-left-03kFYn5L.js";import"./createLucideIcon-hPW3ohwn.js";import"./index-DRBuoC83.js";import"./chevron-right-DnBpWhYS.js";import"./PageShell-12-eZ5mi.js";import"./cn-B7WOaLOm.js";import"./index-D0N0Ylgg.js";import"./index-BQx9JSZd.js";import"./index-2k1kYhuK.js";import"./index-FFM2Fu60.js";import"./index-D4TMZpNS.js";import"./index-BYr0eTAm.js";import"./index-myIHPVuB.js";import"./index-BUJDVkGf.js";import"./heart-BgrKIzqq.js";import"./index-Bn3_ah0F.js";import"./index-DJjYShj6.js";import"./index-BGfMSF8P.js";import"./index-Dd4DYPTQ.js";import"./circle-alert-CsA9dhXw.js";import"./inbox-DIJlgCyz.js";import"./external-link-McXMQbD5.js";function n(i){const s={code:"code",em:"em",h1:"h1",h2:"h2",input:"input",li:"li",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...d(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(r,{title:"Screens/S-05 소식/Spec"}),`
`,e.jsxs(s.h1,{id:"s-05-소식-news",children:["S-05 소식 (",e.jsx(s.code,{children:"/news"}),")"]}),`
`,e.jsx(s.h2,{id:"1-화면-목적--비즈니스-규칙-기획",children:"1. 화면 목적 & 비즈니스 규칙 (기획)"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"BottomNav"}),"의 ",e.jsxs(s.strong,{children:[e.jsx(s.code,{children:"소식"})," 탭"]}),"이자 ",e.jsx(s.code,{children:"S-01 홈"}),"의 ",e.jsx(s.strong,{children:e.jsx(s.code,{children:"주요 소식 더보기"})})," 목적지 화면으로, 지원 종목 전체의 최신 ",e.jsx(s.strong,{children:"공시 요약과 주요 뉴스를 하나의 시간순 통합 피드"}),"로 모아 본다."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"URL 규칙"}),": ",e.jsx(s.code,{children:"/news?kind=disclosure"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"kind"}),": 생략 시 ",e.jsx(s.code,{children:"전체"}),", 허용값 ",e.jsx(s.code,{children:"disclosure | news"}),"."]}),`
`]}),`
`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"필터 & 통합 피드 규칙"}),":",`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["상단에 소식 종류 필터(",e.jsx(s.code,{children:"전체 · 공시 · 뉴스"}),") 1줄만 배치해 가볍게 전환한다(종목별 소식은 ",e.jsx(s.code,{children:"S-02 종목 상세"}),"에서 확인)."]}),`
`,e.jsxs(s.li,{children:["날짜 그룹 헤더 없이 카드 박스 없는 단일 플랫 ROW 리스트와 얇은 인셋 구분선으로 공시와 뉴스를 동일한 3단 리듬으로 노출한다.",`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"공시 행"}),": ",e.jsx(s.code,{children:"[아바타] 종목명 · 공시 유형 배지 · 날짜"})," → AI 한 줄 요약 → 핵심 수치 칩 + 우측 ",e.jsx(s.code,{children:">"})," (",e.jsx(s.code,{children:"S-03 공시 상세"})," 이동)"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"뉴스 행"}),": ",e.jsx(s.code,{children:"[겹친 아바타(최대 3개)] 첫 번째 종목 +N · 언론사 · 날짜"})," → 뉴스 제목 → 1줄 요약 + 우측 ",e.jsx(s.code,{children:"↗"})," (외부 기사 새 탭 오픈)"]}),`
`]}),`
`]}),`
`,e.jsxs(s.li,{children:["무한 스크롤(",e.jsx(s.code,{children:"limit=20"}),", ",e.jsx(s.code,{children:"offset"}),")로 추가 로드하고, 마지막 페이지 도달 시 ",e.jsx(s.code,{children:'"더 이상 소식이 없어요"'}),"를 표시한다."]}),`
`]}),`
`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"로딩·빈 상태·오류"}),":",`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"로딩 시 플랫 ROW 스켈레톤 4개를 노출한다."}),`
`,e.jsxs(s.li,{children:["필터 적용 결과가 0건이면 ",e.jsx(s.code,{children:"[전체 소식 보기]"})," CTA로 종목·종류 필터를 한 번에 초기화한다."]}),`
`,e.jsxs(s.li,{children:["하단에 고정 면책 문구와 ",e.jsx(s.code,{children:"BottomNav"}),"(",e.jsx(s.code,{children:'activeTab="news"'}),")를 배치한다."]}),`
`]}),`
`]}),`
`]}),`
`,e.jsx(s.h2,{id:"2-라이브-ui--상태-시뮬레이터-디자인",children:"2. 라이브 UI & 상태 시뮬레이터 (디자인)"}),`
`,e.jsx(c,{cases:[{label:"기본 상태 (통합 피드)",description:"공시 요약과 주요 뉴스를 날짜 그룹 없이 플랫 ROW로 통합 노출",of:l},{label:"로딩 상태",description:"플랫 ROW 스켈레톤 4개 노출",of:t},{label:"빈 상태",description:"조건 일치 0건 또는 최근 90일 소식 없음",of:o},{label:"오류 상태",description:"오류 강조 아이콘(tone=error)과 재시도 버튼 노출",of:h}]}),`
`,e.jsx(s.h2,{id:"3-ui-영역--api-데이터-매핑-febe-공용-계약",children:"3. UI 영역 ↔ API 데이터 매핑 (FE·BE 공용 계약)"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"UI 영역"}),e.jsx(s.th,{children:"상태"}),e.jsx(s.th,{children:"API 엔드포인트 / 필드"}),e.jsx(s.th,{children:"Fallback / 비고"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"공시 피드"}),e.jsx(s.td,{children:"확정"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"GET /disclosures/recent?limit=20"})," (",e.jsx(s.code,{children:"disclosures[]"}),")"]}),e.jsx(s.td,{children:"최근 90일 주요 공시 요약"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"뉴스 피드"}),e.jsx(s.td,{children:"BE 협의"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"GET /news/recent?limit=20"})," ",e.jsx(s.em,{children:"(v2 신규)"})]}),e.jsx(s.td,{children:"준비 전에는 공시 항목만 통합 피드에 노출"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"핵심 수치 칩"}),e.jsx(s.td,{children:"BE 협의"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"item.highlights[]"})," (원시 숫자: ",e.jsx(s.code,{children:"label"}),", ",e.jsx(s.code,{children:"amount_eok"})," 등, ",e.jsx(s.code,{children:"change_pct"}),")"]}),e.jsxs(s.td,{children:["FE ",e.jsx(s.code,{children:"formatHighlightMetric"})," 포맷팅(증감률 우선 ",e.jsx(s.code,{children:"+17.4%"}),", 비교값 없으면 ",e.jsx(s.code,{children:"7조"}),"), 실적·배당 위주"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"AI 한 줄 요약"}),e.jsx(s.td,{children:"확정"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"item.summary"})}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"null"}),"이면 원문 제목 + ",e.jsx(s.code,{children:'"요약을 준비 중이에요"'})]})]})]})]}),`
`,e.jsx(s.h2,{id:"4-엣지케이스--qa-체크리스트",children:"4. 엣지케이스 & QA 체크리스트"}),`
`,e.jsxs(s.ul,{className:"contains-task-list",children:[`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","홈(",e.jsx(s.code,{children:"S-01"}),")의 ",e.jsx(s.code,{children:"주요 소식 더보기"}),"와 ",e.jsx(s.code,{children:"BottomNav"}),"의 ",e.jsx(s.code,{children:"소식"})," 탭 모두 ",e.jsx(s.code,{children:"/news"}),"로 이동하는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","공시 행 탭 시 ",e.jsx(s.code,{children:"S-03 공시 상세"}),"로, 뉴스 행 탭 시 외부 기사가 새 탭(",e.jsx(s.code,{children:"noopener noreferrer"}),")으로 열리는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","종류 필터(",e.jsx(s.code,{children:"전체 · 공시 · 뉴스"}),") 적용 결과가 0건이면 ",e.jsx(s.code,{children:"[전체 소식 보기]"}),"로 초기화되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","Light / Dark 모드 모두에서 선택된 필터 칩 대비와 ",e.jsx(s.code,{children:"BottomNav"})," 가독성이 유지되는가?"]}),`
`]})]})}function G(i={}){const{wrapper:s}={...d(),...i.components};return s?e.jsx(s,{...i,children:e.jsx(n,{...i})}):n(i)}export{G as default};

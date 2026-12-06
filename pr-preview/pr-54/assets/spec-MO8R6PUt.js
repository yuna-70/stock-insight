import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{u as c,M as n}from"./blocks-BZ0c21iG.js";import{S as r}from"./SpecStoryCarousel-DEr0z4st.js";import{Default as l,NewsTab as t,NewsEmpty as o,FilteredByEarnings as h,Loading as x,EmptyAll as j,NotFound as p,Error as a}from"./S02StockDetail.stories-DixWSXDT.js";import"./preload-helper-Dp1pzeXC.js";import"./iframe-z-K3g0mo.js";import"./index-DI7clwe4.js";import"./index-Eh-84Kwp.js";import"./react-MwRauTzg.js";import"./chevron-left-03kFYn5L.js";import"./createLucideIcon-hPW3ohwn.js";import"./index-DRBuoC83.js";import"./chevron-right-DnBpWhYS.js";import"./PageShell-12-eZ5mi.js";import"./cn-B7WOaLOm.js";import"./index-BUJDVkGf.js";import"./index-BQx9JSZd.js";import"./index-2k1kYhuK.js";import"./index-FFM2Fu60.js";import"./index-D4TMZpNS.js";import"./index-BYr0eTAm.js";import"./index-B9_iXfAt.js";import"./index-DJjYShj6.js";import"./index-DRjga6pO.js";import"./index-D0N0Ylgg.js";import"./index-Bn3_ah0F.js";import"./index-DBBh7LqB.js";import"./index-BGfMSF8P.js";import"./index-Dd4DYPTQ.js";import"./index-C4G0SqJQ.js";import"./heart-BgrKIzqq.js";import"./search-x-CD6NPeOl.js";import"./circle-alert-CsA9dhXw.js";import"./rotate-cw-hnzRNykq.js";import"./calendar-Dgms-oDd.js";import"./arrow-up-right-B7X7eeYP.js";import"./inbox-DIJlgCyz.js";function i(d){const s={code:"code",em:"em",h1:"h1",h2:"h2",input:"input",li:"li",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c(),...d.components};return e.jsxs(e.Fragment,{children:[e.jsx(n,{title:"Screens/S-02 종목 상세/Spec"}),`
`,e.jsxs(s.h1,{id:"s-02-종목-상세-stocksstock_code",children:["S-02 종목 상세 (",e.jsx(s.code,{children:"/stocks/{stock_code}"}),")"]}),`
`,e.jsx(s.h2,{id:"1-화면-목적--비즈니스-규칙-기획",children:"1. 화면 목적 & 비즈니스 규칙 (기획)"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["특정 종목의 ",e.jsx(s.strong,{children:"공시"}),"와 **뉴스(v2)**를 탭으로 나누어 확인하고, 관심 종목 등록·AI 질문(",e.jsx(s.code,{children:"S-04"}),")·공시 상세(",e.jsx(s.code,{children:"S-03"}),")로 이어지는 종목 허브 화면이다."]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"URL 규칙"}),": ",e.jsx(s.code,{children:"/stocks/{stock_code}?tab=disclosures&type=실적"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"tab"}),": 생략 시 ",e.jsx(s.code,{children:"disclosures"}),"(",e.jsx(s.code,{children:"공시"}),"), ",e.jsx(s.code,{children:"news"}),"(",e.jsx(s.code,{children:"뉴스"}),")"]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.code,{children:"type"}),": 생략 시 ",e.jsx(s.code,{children:"전체"}),", 허용값 ",e.jsx(s.code,{children:"실적 | 회사계획 | 주주환원"})]}),`
`,e.jsxs(s.li,{children:["존재하지 않거나 미지원 종목코드 진입 시 ",e.jsx(s.strong,{children:"404"})," 상태를 표시한다."]}),`
`]}),`
`]}),`
`,e.jsxs(s.li,{children:[e.jsx(s.strong,{children:"종목 헤더 · 브리핑 카드 · AI 진입"}),":",`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["상단 헤더에 뒤로가기(",e.jsx(s.code,{children:"44×44px"}),"), 기업 아바타·종목명·6자리 종목코드(연한 브랜드 컬러 틴트 유리), 우측 관심 종목 하트 토글을 배치한다."]}),`
`,e.jsxs(s.li,{children:["헤더 바로 아래에 ",e.jsx(s.strong,{children:"종목 브리핑 카드"}),"(최근 분기 실적 스냅샷 + 최근 흐름 2줄 요약)를 두어 카드 탭 시 해당 실적 공시(",e.jsx(s.code,{children:"S-03"}),")로 이동한다. 예정된 실적 발표(",e.jsx(s.code,{children:"결산실적공시예고"}),")가 있으면 아래에 독립된 1줄 D-day 일정 배너로 표시한다."]}),`
`,e.jsxs(s.li,{children:["브리핑 카드 아래에 최신 소식 기반 AI 추천 질문 말풍선(",e.jsx(s.code,{children:"aiPrompt"}),", 없을 시 ",e.jsx(s.code,{children:'"요즘 {종목명} 어때?"'})," 폴백)을 두어 탭 한 번으로 해당 질문을 ",e.jsx(s.code,{children:"S-04 AI 챗봇"}),"에 바로 전달한다."]}),`
`]}),`
`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["공시 탭 (",e.jsx(s.code,{children:"disclosures"}),")"]}),":",`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["큰 타이틀 타이포 토글(",e.jsx(s.code,{children:"공시"})," · ",e.jsx(s.code,{children:"뉴스"}),") 아래에 유형 필터 칩을 두고, 카드 박스 없이 플랫 ROW 리스트(인셋 구분선)로 최신순 노출한다(각 ROW 우측에 ",e.jsx(s.code,{children:"오늘"}),", ",e.jsx(s.code,{children:"11.28"}),", 전년도 ",e.jsx(s.code,{children:"25.10.15"})," 표기)."]}),`
`,e.jsxs(s.li,{children:["정정 공시는 최종본 1건만 노출하며 ",e.jsx(s.code,{children:"정정"})," 배지를 붙이고 ",e.jsx(s.code,{children:"[기재정정]"})," 접두사를 제거한다."]}),`
`,e.jsxs(s.li,{children:["무한 스크롤(",e.jsx(s.code,{children:"limit=20"}),", ",e.jsx(s.code,{children:"offset"}),")로 과거 공시를 이어서 로드하며, 마지막 페이지 도달 시 ",e.jsx(s.code,{children:'"더 이상 공시가 없어요"'}),"를 표시한다."]}),`
`,e.jsxs(s.li,{children:["빈 상태 CTA: 특정 유형 필터에서 0건이면 ",e.jsx(s.code,{children:"[전체 공시 보기]"}),"를 제공한다."]}),`
`]}),`
`]}),`
`,e.jsxs(s.li,{children:[e.jsxs(s.strong,{children:["뉴스 탭 (",e.jsx(s.code,{children:"news"})," · v2 확장)"]}),":",`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["같은 날 여러 건이 몰리는 뉴스 특성에 맞춰 날짜 그룹(",e.jsx(s.code,{children:"오늘"}),", ",e.jsx(s.code,{children:"어제"})," 등)별 세로 타임라인(라인·도트 + 시각·언론사·제목·요약) 형태로 노출한다."]}),`
`,e.jsx(s.li,{children:"백엔드 뉴스 API 연동 전(v1)에는 빈 상태 안내를 표시한다."}),`
`]}),`
`]}),`
`]}),`
`,e.jsx(s.h2,{id:"2-라이브-ui--상태-시뮬레이터-디자인",children:"2. 라이브 UI & 상태 시뮬레이터 (디자인)"}),`
`,e.jsx(r,{cases:[{label:"기본 상태 (공시 탭)",of:l},{label:"뉴스 탭 (v2)",description:"종목 관련 뉴스 요약 리스트",of:t},{label:"뉴스 탭 (빈 상태)",description:"v1 또는 뉴스 0건 상태",of:o},{label:"공시 유형 필터 (실적)",description:"type=실적 필터가 적용된 상태",of:h},{label:"로딩 상태",description:"0.3s 초과 시 스켈레톤 3개 노출",of:x},{label:"빈 상태 (전체 0건)",description:"공시가 아직 없을 때 빈 상태 안내",of:j},{label:"찾을 수 없음 (404)",description:"잘못된 종목코드 진입 시 홈 이동",of:p},{label:"오류 상태",description:"재시도 버튼 노출",of:a}]}),`
`,e.jsx(s.h2,{id:"3-ui-영역--api-데이터-매핑-febe-공용-계약",children:"3. UI 영역 ↔ API 데이터 매핑 (FE·BE 공용 계약)"}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"UI 영역"}),e.jsx(s.th,{children:"상태"}),e.jsx(s.th,{children:"API 엔드포인트 / 필드"}),e.jsx(s.th,{children:"Fallback / 비고"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"종목 헤더"}),e.jsx(s.td,{children:"확정"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"GET /stocks/{stock_code}/disclosures"})," (",e.jsx(s.code,{children:"corp_name"}),", ",e.jsx(s.code,{children:"stock_code"}),")"]}),e.jsxs(s.td,{children:["404 시 ",e.jsx(s.code,{children:"notFound"})," 상태 전환"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"종목 브리핑"}),e.jsx(s.td,{children:"BE 협의"}),e.jsxs(s.td,{children:["최근 실적(",e.jsx(s.code,{children:"numbers"}),") + 최근 흐름 2줄 요약 + 다음 실적 예정(",e.jsx(s.code,{children:"결산실적공시예고"}),")"]}),e.jsx(s.td,{children:"미제공 항목은 숨김(부분 노출 가능)"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"AI 추천 질문"}),e.jsx(s.td,{children:"BE 협의"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"ai_prompt"})," (최신 소식 기반 1줄 질문)"]}),e.jsxs(s.td,{children:["미제공 시 ",e.jsx(s.code,{children:"요즘 {종목명} 어때?"})," 폴백"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"관심 종목 토글"}),e.jsx(s.td,{children:"BE 협의"}),e.jsx(s.td,{children:"추후 관심 종목 API (v1은 로컬 상태)"}),e.jsxs(s.td,{children:["우측 하트 버튼 (",e.jsx(s.code,{children:"aria-pressed"}),")"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"공시 목록"}),e.jsx(s.td,{children:"확정"}),e.jsx(s.td,{children:e.jsx(s.code,{children:"GET /stocks/{stock_code}/disclosures?type=&limit=20&offset="})}),e.jsx(s.td,{children:"최신순 무한 스크롤"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"핵심 수치 칩"}),e.jsx(s.td,{children:"BE 협의"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"item.highlights[]"})," (원시 숫자: ",e.jsx(s.code,{children:"label"}),", ",e.jsx(s.code,{children:"amount_eok"})," 등, ",e.jsx(s.code,{children:"change_pct"}),")"]}),e.jsxs(s.td,{children:["FE ",e.jsx(s.code,{children:"formatHighlightMetric"})," 포맷팅(증감률 우선 ",e.jsx(s.code,{children:"+17.4%"}),", 비교값 없으면 ",e.jsx(s.code,{children:"7조"}),"), 실적·배당 위주"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:"뉴스 목록"}),e.jsx(s.td,{children:"v2 예정"}),e.jsxs(s.td,{children:[e.jsx(s.code,{children:"GET /stocks/{stock_code}/news"})," ",e.jsx(s.em,{children:"(v2 신규)"})]}),e.jsxs(s.td,{children:["v1은 빈 상태(",e.jsx(s.code,{children:"아직 준비된 뉴스가 없어요"}),") 노출"]})]})]})]}),`
`,e.jsx(s.h2,{id:"4-엣지케이스--qa-체크리스트",children:"4. 엣지케이스 & QA 체크리스트"}),`
`,e.jsxs(s.ul,{className:"contains-task-list",children:[`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ",e.jsx(s.code,{children:"공시"})," ↔ ",e.jsx(s.code,{children:"뉴스"})," 탭 전환 시 각 탭의 필터·스크롤 상태가 깨지지 않는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","AI 추천 질문 배너 탭 시 해당 질문 문구가 ",e.jsx(s.code,{children:"S-04"}),"로 전달되는가? (",e.jsx(s.code,{children:"aiPrompt"})," 미제공 시 ",e.jsx(s.code,{children:"요즘 {종목명} 어때?"})," 폴백 노출)"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","존재하지 않는 종목코드(",e.jsx(s.code,{children:"/stocks/999999"}),") 진입 시 404 상태가 표시되고 ",e.jsx(s.code,{children:"[홈으로]"})," 버튼이 동작하는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","특정 유형 필터에서 공시 0건 시 ",e.jsx(s.code,{children:"[전체 공시 보기]"})," CTA가 노출되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","Light / Dark 모드 모두에서 대비와 단일 카드 ROW 구분선 가독성이 유지되는가?"]}),`
`]})]})}function Z(d={}){const{wrapper:s}={...c(),...d.components};return s?e.jsx(s,{...d,children:e.jsx(i,{...d})}):i(d)}export{Z as default};

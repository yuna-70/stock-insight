import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{u as c,M as n}from"./blocks-TOHEre9C.js";import{S as t}from"./SpecStoryCarousel-BAVFkNxP.js";import{Interactive as r,WithBadges as l}from"./index.stories-MhOCsOXA.js";import"./preload-helper-Dp1pzeXC.js";import"./iframe-ByDOF_9v.js";import"./index-706uhWo1.js";import"./index-k2yFj7OF.js";import"./react-DRJXsxE9.js";import"./chevron-left-DG_C1sv0.js";import"./createLucideIcon-CT82TOKl.js";import"./index-RGEwFcCG.js";import"./chevron-right-KKSQfMtH.js";import"./index-DTdkvhAF.js";import"./cn-B7WOaLOm.js";import"./index-BUJDVkGf.js";import"./index-BQx9JSZd.js";import"./heart-BmvbNfxd.js";function d(i){const s={code:"code",em:"em",h1:"h1",h2:"h2",input:"input",li:"li",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...c(),...i.components};return e.jsxs(e.Fragment,{children:[e.jsx(n,{title:"UI/Components/BottomNav/Spec"}),`
`,e.jsx(s.h1,{id:"bottomnav--liquid-glass-5탭-하단-내비바",children:"BottomNav — Liquid Glass 5탭 하단 내비바"}),`
`,e.jsx(s.h2,{id:"1-변경-배경--구성-원칙-기획디자인",children:"1. 변경 배경 & 구성 원칙 (기획·디자인)"}),`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["기존 4탭(",e.jsx(s.code,{children:"홈 · 뉴스 · 관심 · 더보기"}),")에서 중앙 브랜드 심볼 버튼을 추가한 ",e.jsxs(s.strong,{children:["5탭(",e.jsx(s.code,{children:"홈 · 뉴스 · 심볼 · 관심 · 더보기"}),")"]})," 구조로 개편한다."]}),`
`,e.jsxs(s.li,{children:["하단 고정 바를 화면 하단에서 띄운 ",e.jsx(s.strong,{children:"Liquid Glass 플로팅 캡슐"})," 스타일로 변경한다.",`
`,e.jsxs(s.ul,{children:[`
`,e.jsxs(s.li,{children:["반투명 유리 질감(",e.jsx(s.code,{children:"backdrop-filter: blur(22px) saturate(180%)"}),") + 상단 스페큘러 하이라이트 + 부드러운 그림자."]}),`
`,e.jsxs(s.li,{children:["활성 탭은 내부 반투명 필(",e.jsx(s.code,{children:"--glass-active-pill"}),")이 스프링 애니메이션으로 이동하며 강조된다(",e.jsx(s.code,{children:"prefers-reduced-motion"})," 시 즉시 전환)."]}),`
`,e.jsxs(s.li,{children:["중앙 ",e.jsx(s.strong,{children:"심볼"}),"은 텍스트 라벨 없는 **원형 브랜드 플로팅 버튼(",e.jsx(s.code,{children:"56×56px"}),")**으로 배치한다. 클릭 시 동작은 추후 연결 예정이며 현재는 ",e.jsx(s.code,{children:"onSymbolClick"})," 콜백만 제공한다."]}),`
`]}),`
`]}),`
`,e.jsxs(s.li,{children:["좌우 4개 탭 동작 규칙은 기존 내비게이션 정책을 유지한다:",`
`,e.jsxs(s.ul,{children:[`
`,e.jsx(s.li,{children:"다른 탭 클릭 → 해당 탭의 첫 화면으로 이동."}),`
`,e.jsx(s.li,{children:"현재 탭 재클릭 → 스크롤 최상단으로 이동."}),`
`]}),`
`]}),`
`]}),`
`,e.jsx(s.h2,{id:"2-라이브-ui--상태-시뮬레이터",children:"2. 라이브 UI & 상태 시뮬레이터"}),`
`,e.jsx(t,{cases:[{label:"기본 인터랙티브",description:"스크롤 투과 + 탭 전환 인터랙션",of:r},{label:"배지 포함 상태",description:"새 소식 알림 점 / 관심 종목 개수 배지",of:l}]}),`
`,e.jsxs(s.h2,{id:"3-props-계약-stock-insightspecsui",children:["3. Props 계약 (",e.jsx(s.code,{children:"@stock-insight/specs/ui"}),")"]}),`
`,e.jsxs(s.table,{children:[e.jsx(s.thead,{children:e.jsxs(s.tr,{children:[e.jsx(s.th,{children:"Prop"}),e.jsx(s.th,{children:"타입"}),e.jsx(s.th,{children:"기본값"}),e.jsx(s.th,{children:"설명"})]})}),e.jsxs(s.tbody,{children:[e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"activeTab"})}),e.jsx(s.td,{children:e.jsx(s.code,{children:"'home' | 'news' | 'watchlist' | 'more'"})}),e.jsx(s.td,{children:e.jsx(s.em,{children:"(필수)"})}),e.jsx(s.td,{children:"현재 활성 탭"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"onTabChange"})}),e.jsx(s.td,{children:e.jsx(s.code,{children:"(tab: BottomNavTab) => void"})}),e.jsx(s.td,{children:"—"}),e.jsx(s.td,{children:"좌우 4개 탭 클릭 콜백"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"onSymbolClick"})}),e.jsx(s.td,{children:e.jsx(s.code,{children:"() => void"})}),e.jsx(s.td,{children:"—"}),e.jsx(s.td,{children:"중앙 브랜드 심볼 버튼 클릭 콜백 (추후 연결)"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"symbolActive"})}),e.jsx(s.td,{children:e.jsx(s.code,{children:"boolean"})}),e.jsx(s.td,{children:e.jsx(s.code,{children:"false"})}),e.jsx(s.td,{children:"중앙 심볼 버튼 활성 링 표시 여부"})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"symbolLabel"})}),e.jsx(s.td,{children:e.jsx(s.code,{children:"string"})}),e.jsx(s.td,{children:e.jsx(s.code,{children:"'stock-insight 심볼'"})}),e.jsxs(s.td,{children:["중앙 심볼 버튼 ",e.jsx(s.code,{children:"aria-label"})]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"badges"})}),e.jsx(s.td,{children:e.jsx(s.code,{children:"Partial<Record<BottomNavTab, number | boolean>>"})}),e.jsx(s.td,{children:"—"}),e.jsxs(s.td,{children:["탭별 알림 점(",e.jsx(s.code,{children:"true"}),") 또는 숫자 배지(",e.jsx(s.code,{children:"> 0"}),")"]})]}),e.jsxs(s.tr,{children:[e.jsx(s.td,{children:e.jsx(s.code,{children:"position"})}),e.jsx(s.td,{children:e.jsx(s.code,{children:"'fixed' | 'sticky' | 'static'"})}),e.jsx(s.td,{children:e.jsx(s.code,{children:"'static'"})}),e.jsxs(s.td,{children:["프로덕션은 ",e.jsx(s.code,{children:"'fixed'"}),", 프리뷰는 ",e.jsx(s.code,{children:"'static'"})]})]})]})]}),`
`,e.jsx(s.h2,{id:"4-엣지케이스--qa-체크리스트",children:"4. 엣지케이스 & QA 체크리스트"}),`
`,e.jsxs(s.ul,{className:"contains-task-list",children:[`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ",e.jsx(s.code,{children:"320px"})," 최소 뷰포트에서도 5개 항목이 겹치지 않고 터치 영역을 확보하는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","iOS 안전 영역(",e.jsx(s.code,{children:"env(safe-area-inset-bottom)"}),")이 하단 여백에 반영되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","라이트·다크 모드 모두에서 뒤쪽 카드 콘텐츠가 투과되면서도 아이콘·라벨 가독성이 유지되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ",e.jsx(s.code,{children:"prefers-reduced-motion: reduce"})," 환경에서 활성 필 이동이 즉시 전환되는가?"]}),`
`,e.jsxs(s.li,{className:"task-list-item",children:[e.jsx(s.input,{type:"checkbox",disabled:!0})," ","키보드 포커스(",e.jsx(s.code,{children:"focus-visible"}),")와 ",e.jsx(s.code,{children:'aria-current="page"'}),"가 올바르게 동작하는가?"]}),`
`]})]})}function B(i={}){const{wrapper:s}={...c(),...i.components};return s?e.jsx(s,{...i,children:e.jsx(d,{...i})}):d(i)}export{B as default};

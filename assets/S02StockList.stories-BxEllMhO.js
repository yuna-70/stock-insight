import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{P as ie,M as ce}from"./PageShell-12-eZ5mi.js";import{r as F}from"./iframe-DwQxNkww.js";import"./cn-B7WOaLOm.js";import{D as de}from"./index-DJjYShj6.js";import{a as v,D as me}from"./index-0jUYsS1q.js";import{D as pe}from"./index-DBBh7LqB.js";import{S as C}from"./index-DKtd4qTh.js";import{g as ue,P as fe,a as xe}from"./index-XIrDoLZu.js";import{S as be}from"./index-B1I6HJtT.js";import"./index-C5hywCiV.js";import{S as ye}from"./search-x-axcEv794.js";import{C as ge}from"./circle-alert-CtIFDl_X.js";import{I as Le}from"./inbox-D8k9fmyv.js";import"./preload-helper-Dp1pzeXC.js";import"./index-D0N0Ylgg.js";import"./index-BQx9JSZd.js";import"./index-BYr0eTAm.js";import"./index-Bn3_ah0F.js";import"./chevron-right-YDuKNSFd.js";import"./createLucideIcon-DQmU-g0D.js";import"./index-Dd4DYPTQ.js";import"./index-CD05EyVF.js";import"./chevron-down-BwCn8zP4.js";import"./check-B6mA-uHw.js";import"./chevron-left-D62F71QN.js";import"./index-DGU6fPel.js";import"./index-B8lSuZCP.js";import"./index-nObTj3eP.js";import"./index-CA1dBEiK.js";const he={stockCode:"005930",corpName:"삼성전자",avatarLabel:"삼성",avatarColor:"#1b3a8c"},je=[{rceptNo:"20261204000412",typeLabel:"실적",isCorrection:!1,title:"연결재무제표기준영업(잠정)실적(공정공시)",summaryLine:"3분기 매출 79조 1,000억원(+17.4%), 영업이익 9조 1,800억원으로 전년 대비 큰 폭 증가",dateGroupLabel:"오늘",dateLabel:"12.04"},{rceptNo:"20261204000210",typeLabel:"회사계획",isCorrection:!0,title:"단일판매·공급계약 체결",summaryLine:"차세대 파운드리 공정 공급계약 금액 정정 반영, 총 계약 규모 2조 1,400억원",dateGroupLabel:"오늘",dateLabel:"12.04"},{rceptNo:"20261128000194",typeLabel:"주주환원",isCorrection:!1,title:"현금·현물배당 결정",summaryLine:"보통주 1주당 361원 분기배당 결정, 총 배당금 약 2조 4,521억원 규모",dateGroupLabel:"11.28",dateLabel:"11.28"},{rceptNo:"20261029000077",typeLabel:"주주환원",isCorrection:!1,title:"자기주식 취득 결정",summaryLine:null,dateGroupLabel:"10.29",dateLabel:"10.29"},{rceptNo:"20261015000051",typeLabel:"실적",isCorrection:!1,title:"분기보고서 (2026.09)",summaryLine:"DS 부문 메모리 수익성 회복과 MX 플래그십 판매 호조로 영업이익률 11.6% 기록",dateGroupLabel:"10.15",dateLabel:"10.15"}],c={stock:he,disclosures:je};function Ne(o){const l=[];for(const s of o){const d=l.find(m=>m.dateLabel===s.dateGroupLabel);d?d.items.push(s):l.push({dateLabel:s.dateGroupLabel,items:[s]})}return l}function Se({corpName:o,stockCode:l,avatarLabel:s,avatarColor:d,status:m="default",disclosures:k,defaultType:ee="all",defaultPeriod:ae="3m",isEndOfList:se=!0,showPeriodSheetPreview:te=!1,onBack:re,onGoHome:oe,onRetry:le,onSelectDisclosure:h}){const[n,P]=F.useState(ee),[t,j]=F.useState(ae),N=n==="all"?k:k.filter(i=>i.typeLabel===n),r=m==="default"&&N.length===0?"empty":m,ne=Ne(N),w=ue(t),S=r==="notFound";return e.jsxs("div",{className:"relative flex h-full flex-col overflow-hidden bg-bg text-ink",children:[e.jsx("div",{className:"no-scrollbar flex-1 overflow-y-auto",children:e.jsxs(ie,{className:"min-h-full space-y-4 pt-[calc(var(--safe-area-top)+16px)] pb-6",children:[e.jsx(be,{corpName:S?null:o,stockCode:S?null:l,avatarLabel:s,avatarColor:d,onBack:re}),S?e.jsx("div",{className:"pt-8",children:e.jsx(C,{icon:e.jsx(ye,{className:"h-5 w-5"}),title:"찾을 수 없는 종목이에요",description:"종목코드를 다시 확인하거나 홈에서 다른 종목을 검색해 보세요.",actionLabel:"홈으로",onAction:oe})}):e.jsxs(e.Fragment,{children:[e.jsx(pe,{value:n,onChange:P}),e.jsx(fe,{totalCount:r==="loading"?void 0:N.length,period:t,onPeriodChange:j}),r==="loading"&&e.jsxs("div",{className:"space-y-2.5","aria-busy":"true","aria-label":"공시 목록 불러오는 중",children:[e.jsx(v,{showCompany:!1}),e.jsx(v,{showCompany:!1}),e.jsx(v,{showCompany:!1})]}),r==="error"&&e.jsx(C,{icon:e.jsx(ge,{className:"h-5 w-5"}),title:"공시를 불러오지 못했어요",description:"네트워크 상태를 확인한 뒤 다시 시도해 주세요.",actionLabel:"다시 시도",onAction:le}),r==="empty"&&e.jsx(C,{icon:e.jsx(Le,{className:"h-5 w-5"}),title:n==="all"?`${w} 동안 올라온 공시가 없어요`:`${w} 동안 ‘${n}’ 공시가 없어요`,description:t!=="1y"?"조회 기간을 1년으로 넓혀서 찾아볼 수 있어요.":"다른 유형의 공시를 선택해 확인해 보세요.",actionLabel:t!=="1y"?"최근 1년으로 보기":"전체 공시 보기",onAction:()=>{t!=="1y"?j("1y"):P("all")}}),r==="default"&&e.jsxs("div",{className:"space-y-5",children:[ne.map(i=>e.jsxs("section",{className:"space-y-2",children:[e.jsx("h2",{className:"px-0.5 text-caption font-bold text-sub tabular-nums",children:i.dateLabel}),e.jsx("div",{className:"space-y-2.5",children:i.items.map(a=>e.jsx(me,{showCompany:!1,typeLabel:a.typeLabel,isCorrection:a.isCorrection,title:a.title,summaryLine:a.summaryLine,dateLabel:a.dateLabel,onClick:()=>h==null?void 0:h(a.rceptNo)},a.rceptNo))})]},i.dateLabel)),se&&e.jsx("p",{className:"py-2 text-center text-caption text-faint",children:"더 이상 공시가 없어요"})]})]}),e.jsx(de,{})]})}),te&&e.jsx("div",{className:"absolute inset-0 z-30 flex flex-col justify-end bg-black/45 backdrop-blur-[2px]",children:e.jsxs("div",{className:"flex flex-col rounded-t-xl border-t border-line bg-card pb-5 text-ink shadow-sheet",children:[e.jsx("div",{"aria-hidden":"true",className:"mx-auto mt-3 mb-2 h-1.5 w-10 shrink-0 rounded-full bg-track"}),e.jsxs("div",{className:"flex flex-col gap-1 px-5 pt-2 pb-3 text-left",children:[e.jsx("p",{className:"text-[17px] leading-snug font-bold text-ink",children:"조회 기간"}),e.jsx("p",{className:"text-[13px] leading-relaxed text-faint",children:"공시를 확인할 기간을 선택해 주세요."})]}),e.jsx(xe,{value:t,onSelect:j})]})})]})}const ea={title:"Screens/S-02 종목 공시 목록/Preview",component:Se,parameters:{layout:"centered"},decorators:[o=>e.jsx(ce,{children:e.jsx(o,{})})],args:{corpName:c.stock.corpName,stockCode:c.stock.stockCode,avatarLabel:c.stock.avatarLabel,avatarColor:c.stock.avatarColor,disclosures:c.disclosures,status:"default",defaultType:"all",defaultPeriod:"3m",isEndOfList:!0}},p={name:"기본 상태"},u={name:"유형 필터 (실적)",args:{defaultType:"실적"}},f={name:"기간 선택 시트",args:{showPeriodSheetPreview:!0}},x={name:"로딩 상태",args:{status:"loading"}},b={name:"빈 상태 (전체 0건)",args:{status:"empty",disclosures:[],defaultType:"all",defaultPeriod:"3m"}},y={name:"빈 상태 (필터 0건)",args:{status:"empty",disclosures:[],defaultType:"주주환원",defaultPeriod:"1m"}},g={name:"찾을 수 없음 (404)",args:{status:"notFound",disclosures:[]}},L={name:"오류 상태",args:{status:"error",disclosures:[]}},aa=["Default","FilteredByEarnings","PeriodSheetOpen","Loading","EmptyAll","EmptyFiltered","NotFound","Error"];var E,T,D;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`{
  name: '기본 상태',
}`,...(D=(T=p.parameters)==null?void 0:T.docs)==null?void 0:D.source}}};var G,A,O;u.parameters={...u.parameters,docs:{...(G=u.parameters)==null?void 0:G.docs,source:{originalSource:`{
  name: '유형 필터 (실적)',
  args: {
    defaultType: '실적',
  },
}`,...(O=(A=u.parameters)==null?void 0:A.docs)==null?void 0:O.source}}};var B,M,I;f.parameters={...f.parameters,docs:{...(B=f.parameters)==null?void 0:B.docs,source:{originalSource:`{
  name: '기간 선택 시트',
  args: {
    showPeriodSheetPreview: true,
  },
}`,...(I=(M=f.parameters)==null?void 0:M.docs)==null?void 0:I.source}}};var $,X,_;x.parameters={...x.parameters,docs:{...($=x.parameters)==null?void 0:$.docs,source:{originalSource:`{
  name: '로딩 상태',
  args: {
    status: 'loading',
  },
}`,...(_=(X=x.parameters)==null?void 0:X.docs)==null?void 0:_.source}}};var z,H,R;b.parameters={...b.parameters,docs:{...(z=b.parameters)==null?void 0:z.docs,source:{originalSource:`{
  name: '빈 상태 (전체 0건)',
  args: {
    status: 'empty',
    disclosures: [],
    defaultType: 'all',
    defaultPeriod: '3m',
  },
}`,...(R=(H=b.parameters)==null?void 0:H.docs)==null?void 0:R.source}}};var V,q,J;y.parameters={...y.parameters,docs:{...(V=y.parameters)==null?void 0:V.docs,source:{originalSource:`{
  name: '빈 상태 (필터 0건)',
  args: {
    status: 'empty',
    disclosures: [],
    defaultType: '주주환원',
    defaultPeriod: '1m',
  },
}`,...(J=(q=y.parameters)==null?void 0:q.docs)==null?void 0:J.source}}};var K,Q,U;g.parameters={...g.parameters,docs:{...(K=g.parameters)==null?void 0:K.docs,source:{originalSource:`{
  name: '찾을 수 없음 (404)',
  args: {
    status: 'notFound',
    disclosures: [],
  },
}`,...(U=(Q=g.parameters)==null?void 0:Q.docs)==null?void 0:U.source}}};var W,Y,Z;L.parameters={...L.parameters,docs:{...(W=L.parameters)==null?void 0:W.docs,source:{originalSource:`{
  name: '오류 상태',
  args: {
    status: 'error',
    disclosures: [],
  },
}`,...(Z=(Y=L.parameters)==null?void 0:Y.docs)==null?void 0:Z.source}}};export{p as Default,b as EmptyAll,y as EmptyFiltered,L as Error,u as FilteredByEarnings,x as Loading,g as NotFound,f as PeriodSheetOpen,aa as __namedExportsOrder,ea as default};

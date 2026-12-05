import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{r as E}from"./iframe-B_ZSaMp4.js";import"./cn-B7WOaLOm.js";import{P as me}from"./PageShell-Cjlp5i9R.js";import{D as ue}from"./index-DJjYShj6.js";import{a as v,D as xe}from"./index-IZLtMEHF.js";import{D as fe}from"./index-DBBh7LqB.js";import{S as C}from"./index-DKtd4qTh.js";import{g as be,P as ye,a as ge}from"./index-D3DO50Lk.js";import{S as he}from"./index-XOZDtUwS.js";import"./index-CP3nfe0l.js";import{S as Le}from"./search-x-BZnVw5X3.js";import{C as je}from"./circle-alert-LGV2s78q.js";import{I as Ne}from"./inbox-ChIDzu8d.js";import"./preload-helper-Dp1pzeXC.js";import"./index-D0N0Ylgg.js";import"./index-BQx9JSZd.js";import"./index-BYr0eTAm.js";import"./index-Bn3_ah0F.js";import"./chevron-right-DYVf9Njq.js";import"./createLucideIcon-Df5aB10t.js";import"./index-Dd4DYPTQ.js";import"./index-3xM4dgBY.js";import"./chevron-down-C1jJhsob.js";import"./check-BJgSCW2h.js";import"./chevron-left-BllmzEIN.js";import"./index-Cw2Y0xlQ.js";import"./index-JxJNGMcR.js";import"./index-Djs0y0Lq.js";import"./index-D7_d4nFu.js";const Se={stockCode:"005930",corpName:"삼성전자",avatarLabel:"삼성",avatarColor:"#1b3a8c"},ke=[{rceptNo:"20261204000412",typeLabel:"실적",isCorrection:!1,title:"연결재무제표기준영업(잠정)실적(공정공시)",summaryLine:"3분기 매출 79조 1,000억원(+17.4%), 영업이익 9조 1,800억원으로 전년 대비 큰 폭 증가",dateGroupLabel:"오늘",dateLabel:"12.04"},{rceptNo:"20261204000210",typeLabel:"회사계획",isCorrection:!0,title:"단일판매·공급계약 체결",summaryLine:"차세대 파운드리 공정 공급계약 금액 정정 반영, 총 계약 규모 2조 1,400억원",dateGroupLabel:"오늘",dateLabel:"12.04"},{rceptNo:"20261128000194",typeLabel:"주주환원",isCorrection:!1,title:"현금·현물배당 결정",summaryLine:"보통주 1주당 361원 분기배당 결정, 총 배당금 약 2조 4,521억원 규모",dateGroupLabel:"11.28",dateLabel:"11.28"},{rceptNo:"20261029000077",typeLabel:"주주환원",isCorrection:!1,title:"자기주식 취득 결정",summaryLine:null,dateGroupLabel:"10.29",dateLabel:"10.29"},{rceptNo:"20261015000051",typeLabel:"실적",isCorrection:!1,title:"분기보고서 (2026.09)",summaryLine:"DS 부문 메모리 수익성 회복과 MX 플래그십 판매 호조로 영업이익률 11.6% 기록",dateGroupLabel:"10.15",dateLabel:"10.15"}],n={stock:Se,disclosures:ke};function ve(a){const l=[];for(const r of a){const d=l.find(p=>p.dateLabel===r.dateGroupLabel);d?d.items.push(r):l.push({dateLabel:r.dateGroupLabel,items:[r]})}return l}function Ce({corpName:a,stockCode:l,avatarLabel:r,avatarColor:d,status:p="default",disclosures:P,defaultType:te="all",defaultPeriod:oe="3m",isEndOfList:le=!0,showPeriodSheetPreview:ie=!1,onBack:ce,onGoHome:ne,onRetry:de,onSelectDisclosure:j}){const[i,w]=E.useState(te),[t,N]=E.useState(oe),S=i==="all"?P:P.filter(c=>c.typeLabel===i),o=p==="default"&&S.length===0?"empty":p,pe=ve(S),F=be(t),k=o==="notFound";return e.jsxs("div",{className:"relative flex min-h-[760px] flex-col bg-bg text-ink",children:[e.jsxs(me,{className:"flex-1 space-y-4 py-4 pb-6",children:[e.jsx(he,{corpName:k?null:a,stockCode:k?null:l,avatarLabel:r,avatarColor:d,onBack:ce}),k?e.jsx("div",{className:"pt-8",children:e.jsx(C,{icon:e.jsx(Le,{className:"h-5 w-5"}),title:"찾을 수 없는 종목이에요",description:"종목코드를 다시 확인하거나 홈에서 다른 종목을 검색해 보세요.",actionLabel:"홈으로",onAction:ne})}):e.jsxs(e.Fragment,{children:[e.jsx(fe,{value:i,onChange:w}),e.jsx(ye,{totalCount:o==="loading"?void 0:S.length,period:t,onPeriodChange:N}),o==="loading"&&e.jsxs("div",{className:"space-y-2.5","aria-busy":"true","aria-label":"공시 목록 불러오는 중",children:[e.jsx(v,{showCompany:!1}),e.jsx(v,{showCompany:!1}),e.jsx(v,{showCompany:!1})]}),o==="error"&&e.jsx(C,{icon:e.jsx(je,{className:"h-5 w-5"}),title:"공시를 불러오지 못했어요",description:"네트워크 상태를 확인한 뒤 다시 시도해 주세요.",actionLabel:"다시 시도",onAction:de}),o==="empty"&&e.jsx(C,{icon:e.jsx(Ne,{className:"h-5 w-5"}),title:i==="all"?`${F} 동안 올라온 공시가 없어요`:`${F} 동안 ‘${i}’ 공시가 없어요`,description:t!=="1y"?"조회 기간을 1년으로 넓혀서 찾아볼 수 있어요.":"다른 유형의 공시를 선택해 확인해 보세요.",actionLabel:t!=="1y"?"최근 1년으로 보기":"전체 공시 보기",onAction:()=>{t!=="1y"?N("1y"):w("all")}}),o==="default"&&e.jsxs("div",{className:"space-y-5",children:[pe.map(c=>e.jsxs("section",{className:"space-y-2",children:[e.jsx("h2",{className:"px-0.5 text-caption font-bold text-sub tabular-nums",children:c.dateLabel}),e.jsx("div",{className:"space-y-2.5",children:c.items.map(s=>e.jsx(xe,{showCompany:!1,typeLabel:s.typeLabel,isCorrection:s.isCorrection,title:s.title,summaryLine:s.summaryLine,dateLabel:s.dateLabel,onClick:()=>j==null?void 0:j(s.rceptNo)},s.rceptNo))})]},c.dateLabel)),le&&e.jsx("p",{className:"py-2 text-center text-caption text-faint",children:"더 이상 공시가 없어요"})]})]}),e.jsx(ue,{})]}),ie&&e.jsx("div",{className:"absolute inset-0 z-30 flex flex-col justify-end bg-black/45 backdrop-blur-[2px]",children:e.jsxs("div",{className:"flex flex-col rounded-t-xl border-t border-line bg-card pb-5 text-ink shadow-sheet",children:[e.jsx("div",{"aria-hidden":"true",className:"mx-auto mt-3 mb-2 h-1.5 w-10 shrink-0 rounded-full bg-track"}),e.jsxs("div",{className:"flex flex-col gap-1 px-5 pt-2 pb-3 text-left",children:[e.jsx("p",{className:"text-[17px] leading-snug font-bold text-ink",children:"조회 기간"}),e.jsx("p",{className:"text-[13px] leading-relaxed text-faint",children:"공시를 확인할 기간을 선택해 주세요."})]}),e.jsx(ge,{value:t,onSelect:N})]})})]})}const ra={title:"Screens/S-02 종목 공시 목록/Preview",component:Ce,parameters:{layout:"centered"},decorators:[a=>e.jsx("div",{className:"w-[390px] overflow-hidden rounded-[28px] border border-line bg-bg shadow-float",children:e.jsx(a,{})})],args:{corpName:n.stock.corpName,stockCode:n.stock.stockCode,avatarLabel:n.stock.avatarLabel,avatarColor:n.stock.avatarColor,disclosures:n.disclosures,status:"default",defaultType:"all",defaultPeriod:"3m",isEndOfList:!0}},m={},u={decorators:[a=>e.jsx("div",{"data-theme":"dark",className:"dark",children:e.jsx(a,{})})]},x={args:{defaultType:"실적"}},f={args:{showPeriodSheetPreview:!0}},b={args:{status:"loading"}},y={args:{status:"empty",disclosures:[],defaultType:"all",defaultPeriod:"3m"}},g={args:{status:"empty",disclosures:[],defaultType:"주주환원",defaultPeriod:"1m"}},h={args:{status:"notFound",disclosures:[]}},L={args:{status:"error",disclosures:[]}},ta=["Default","DarkMode","FilteredByEarnings","PeriodSheetOpen","Loading","EmptyAll","EmptyFiltered","NotFound","Error"];var D,T,G;m.parameters={...m.parameters,docs:{...(D=m.parameters)==null?void 0:D.docs,source:{originalSource:"{}",...(G=(T=m.parameters)==null?void 0:T.docs)==null?void 0:G.source}}};var A,O,B;u.parameters={...u.parameters,docs:{...(A=u.parameters)==null?void 0:A.docs,source:{originalSource:`{
  decorators: [
    (Story) => (
      <div data-theme="dark" className="dark">
        <Story />
      </div>
    ),
  ],
}`,...(B=(O=u.parameters)==null?void 0:O.docs)==null?void 0:B.source}}};var M,I,$;x.parameters={...x.parameters,docs:{...(M=x.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    defaultType: '실적',
  },
}`,...($=(I=x.parameters)==null?void 0:I.docs)==null?void 0:$.source}}};var X,_,z;f.parameters={...f.parameters,docs:{...(X=f.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    showPeriodSheetPreview: true,
  },
}`,...(z=(_=f.parameters)==null?void 0:_.docs)==null?void 0:z.source}}};var H,R,V;b.parameters={...b.parameters,docs:{...(H=b.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    status: 'loading',
  },
}`,...(V=(R=b.parameters)==null?void 0:R.docs)==null?void 0:V.source}}};var q,J,K;y.parameters={...y.parameters,docs:{...(q=y.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    status: 'empty',
    disclosures: [],
    defaultType: 'all',
    defaultPeriod: '3m',
  },
}`,...(K=(J=y.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var Q,U,W;g.parameters={...g.parameters,docs:{...(Q=g.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  args: {
    status: 'empty',
    disclosures: [],
    defaultType: '주주환원',
    defaultPeriod: '1m',
  },
}`,...(W=(U=g.parameters)==null?void 0:U.docs)==null?void 0:W.source}}};var Y,Z,ee;h.parameters={...h.parameters,docs:{...(Y=h.parameters)==null?void 0:Y.docs,source:{originalSource:`{
  args: {
    status: 'notFound',
    disclosures: [],
  },
}`,...(ee=(Z=h.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var ae,se,re;L.parameters={...L.parameters,docs:{...(ae=L.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  args: {
    status: 'error',
    disclosures: [],
  },
}`,...(re=(se=L.parameters)==null?void 0:se.docs)==null?void 0:re.source}}};export{u as DarkMode,m as Default,y as EmptyAll,g as EmptyFiltered,L as Error,x as FilteredByEarnings,b as Loading,h as NotFound,f as PeriodSheetOpen,ta as __namedExportsOrder,ra as default};

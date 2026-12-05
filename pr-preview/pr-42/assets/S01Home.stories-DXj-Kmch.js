import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{r as se}from"./iframe-B_ZSaMp4.js";import"./cn-B7WOaLOm.js";import{P as te}from"./PageShell-Cjlp5i9R.js";import{B as oe}from"./index-XjrMtP9w.js";import{D as ce}from"./index-DJjYShj6.js";import{a as h,D as ne}from"./index-IZLtMEHF.js";import{S as N}from"./index-DKtd4qTh.js";import{H as ie}from"./index-Blvw1gwV.js";import"./index-CP3nfe0l.js";import{S as le}from"./index-BjfDI_wv.js";import{S as pe}from"./index-BaQRaoqf.js";import{I as de}from"./inbox-ChIDzu8d.js";import{C as me}from"./circle-alert-LGV2s78q.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DBJyF35v.js";import"./index-BQx9JSZd.js";import"./createLucideIcon-Df5aB10t.js";import"./index-D0N0Ylgg.js";import"./index-BYr0eTAm.js";import"./index-Bn3_ah0F.js";import"./chevron-right-DYVf9Njq.js";import"./index-Dd4DYPTQ.js";import"./index-Cw2Y0xlQ.js";import"./index-JxJNGMcR.js";import"./index-Djs0y0Lq.js";import"./index-D7_d4nFu.js";import"./external-link-CnnVZfZx.js";const q=[{stockCode:"000660",corpName:"SK하이닉스",avatarLabel:"SK",avatarColor:"#a61e34"},{stockCode:"005930",corpName:"삼성전자",avatarLabel:"삼성",avatarColor:"#1b3a8c"}],ue=[...q.map(r=>({...r,isSupported:!0})),{stockCode:"005380",corpName:"현대차",isSupported:!1},{stockCode:"006400",corpName:"삼성SDI",isSupported:!1},{stockCode:"035420",corpName:"NAVER",isSupported:!1},{stockCode:"035720",corpName:"카카오",isSupported:!1},{stockCode:"207940",corpName:"삼성바이오로직스",isSupported:!1}],fe=[{rceptNo:"20261204000412",corpName:"삼성전자",avatarLabel:"삼성",avatarColor:"#1b3a8c",typeLabel:"실적",isCorrection:!1,title:"연결재무제표기준영업(잠정)실적(공정공시)",summaryLine:"3분기 매출 79조 1,000억원(+17.4%), 영업이익 9조 1,800억원으로 전년 대비 큰 폭 증가",dateLabel:"오늘"},{rceptNo:"20261203000289",corpName:"SK하이닉스",avatarLabel:"SK",avatarColor:"#a61e34",typeLabel:"실적",isCorrection:!0,title:"영업(잠정)실적(공정공시)",summaryLine:"HBM3E 출하 확대 영향으로 영업이익 7조 300억원 기록, 역대 최대 분기 실적 달성",dateLabel:"어제"},{rceptNo:"20261128000194",corpName:"삼성전자",avatarLabel:"삼성",avatarColor:"#1b3a8c",typeLabel:"주주환원",isCorrection:!1,title:"현금·현물배당 결정",summaryLine:"보통주 1주당 361원 분기배당 결정, 총 배당금 약 2조 4,521억원 규모",dateLabel:"11.28"},{rceptNo:"20261119000105",corpName:"SK하이닉스",avatarLabel:"SK",avatarColor:"#a61e34",typeLabel:"회사계획",isCorrection:!1,title:"신규시설투자등",summaryLine:"청주 M15X 팹 장비 반입 및 인프라 구축에 5조 3,000억원 투자 결정",dateLabel:"11.19"},{rceptNo:"20261029000077",corpName:"삼성전자",avatarLabel:"삼성",avatarColor:"#1b3a8c",typeLabel:"주주환원",isCorrection:!1,title:"자기주식 취득 결정",summaryLine:null,dateLabel:"10.29"}],o={lastUpdatedLabel:"12.04 16:10 기준",weeklyCount:2,supportedStocks:q,searchCandidates:ue,recentDisclosures:fe};function xe({lastUpdatedLabel:r,status:s="default",disclosures:z,weeklyCount:y=0,supportedStocks:c,searchCandidates:G,defaultSearchQuery:J="",forceSearchDropdown:Y=!1,defaultUnsupportedStock:Z=null,showBottomNav:$=!0,onSelectDisclosure:b,onSelectStock:t,onRetry:ee}){const[ae,re]=se.useState("home");return e.jsxs("div",{className:"relative flex min-h-[760px] flex-col bg-bg text-ink",children:[e.jsxs(te,{className:"flex-1 space-y-6 py-4 pb-6",children:[e.jsx(ie,{lastUpdatedLabel:r}),e.jsx("section",{"aria-label":"종목 검색",children:e.jsx(le,{candidates:G,supportedStocks:c,defaultValue:J,forceDropdownOpen:Y,defaultUnsupportedStock:Z,onSelectSupported:a=>t==null?void 0:t(a.stockCode)})}),e.jsxs("section",{"aria-label":"최근 공시",className:"space-y-3",children:[e.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[e.jsxs("div",{className:"flex items-baseline gap-2",children:[e.jsx("h2",{className:"text-title font-bold text-ink",children:"최근 공시"}),s==="default"&&y>0&&e.jsxs("span",{className:"text-caption font-semibold text-sub tabular-nums",children:["이번 주 ",y,"건"]})]}),e.jsx("span",{className:"text-micro font-medium text-faint",children:"최근 90일"})]}),s==="loading"&&e.jsxs("div",{className:"space-y-2.5","aria-busy":"true","aria-label":"최근 공시 불러오는 중",children:[e.jsx(h,{}),e.jsx(h,{}),e.jsx(h,{})]}),s==="empty"&&e.jsx(N,{icon:e.jsx(de,{className:"h-5 w-5"}),title:"최근 90일 동안 올라온 공시가 없어요",description:"새로운 공시가 올라오면 이곳에 바로 정리해 드릴게요."}),s==="error"&&e.jsx(N,{icon:e.jsx(me,{className:"h-5 w-5"}),title:"공시를 불러오지 못했어요",description:"네트워크 상태를 확인한 뒤 다시 시도해 주세요.",actionLabel:"다시 시도",onAction:ee}),s==="default"&&e.jsx("div",{className:"space-y-2.5",children:z.slice(0,5).map(a=>e.jsx(ne,{corpName:a.corpName,avatarLabel:a.avatarLabel,avatarColor:a.avatarColor,typeLabel:a.typeLabel,isCorrection:a.isCorrection,title:a.title,summaryLine:a.summaryLine,dateLabel:a.dateLabel,onClick:()=>b==null?void 0:b(a.rceptNo)},a.rceptNo))})]}),s!=="error"&&c.length>0&&e.jsxs("section",{"aria-label":"지원 종목",className:"space-y-2.5",children:[e.jsxs("div",{className:"flex items-baseline justify-between gap-2",children:[e.jsx("h2",{className:"text-body font-bold text-ink",children:"지원 종목"}),e.jsxs("span",{className:"text-micro font-medium text-faint tabular-nums",children:[c.length,"개 종목"]})]}),e.jsx(pe,{stocks:c,onSelectStock:a=>t==null?void 0:t(a.stockCode)})]}),e.jsx(ce,{})]}),$&&e.jsx(oe,{activeTab:ae,onTabChange:re,position:"sticky"})]})}const We={title:"Screens/S-01 홈/Preview",component:xe,parameters:{layout:"centered"},decorators:[r=>e.jsx("div",{className:"w-[390px] overflow-hidden rounded-[28px] border border-line bg-bg shadow-float",children:e.jsx(r,{})})],args:{lastUpdatedLabel:o.lastUpdatedLabel,weeklyCount:o.weeklyCount,disclosures:o.recentDisclosures,supportedStocks:o.supportedStocks,searchCandidates:o.searchCandidates,status:"default",showBottomNav:!0}},n={},i={decorators:[r=>e.jsx("div",{"data-theme":"dark",className:"dark",children:e.jsx(r,{})})]},l={args:{defaultSearchQuery:"삼성",forceSearchDropdown:!0}},p={args:{defaultSearchQuery:"카카오",defaultUnsupportedStock:{stockCode:"035720",corpName:"카카오",isSupported:!1}}},d={args:{defaultSearchQuery:"테슬라",forceSearchDropdown:!0}},m={args:{status:"loading",weeklyCount:0}},u={args:{status:"empty",disclosures:[],weeklyCount:0}},f={args:{status:"error",disclosures:[],weeklyCount:0}},x={args:{lastUpdatedLabel:null}},_e=["Default","DarkMode","SearchDropdown","UnsupportedStock","NoSearchMatch","Loading","Empty","Error","WithoutTimestamp"];var C,S,g;n.parameters={...n.parameters,docs:{...(C=n.parameters)==null?void 0:C.docs,source:{originalSource:"{}",...(g=(S=n.parameters)==null?void 0:S.docs)==null?void 0:g.source}}};var L,j,v;i.parameters={...i.parameters,docs:{...(L=i.parameters)==null?void 0:L.docs,source:{originalSource:`{
  decorators: [
    (Story) => (
      <div data-theme="dark" className="dark">
        <Story />
      </div>
    ),
  ],
}`,...(v=(j=i.parameters)==null?void 0:j.docs)==null?void 0:v.source}}};var k,w,D;l.parameters={...l.parameters,docs:{...(k=l.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    defaultSearchQuery: '삼성',
    forceSearchDropdown: true,
  },
}`,...(D=(w=l.parameters)==null?void 0:w.docs)==null?void 0:D.source}}};var E,U,H;p.parameters={...p.parameters,docs:{...(E=p.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    defaultSearchQuery: '카카오',
    defaultUnsupportedStock: {
      stockCode: '035720',
      corpName: '카카오',
      isSupported: false,
    },
  },
}`,...(H=(U=p.parameters)==null?void 0:U.docs)==null?void 0:H.source}}};var K,M,Q;d.parameters={...d.parameters,docs:{...(K=d.parameters)==null?void 0:K.docs,source:{originalSource:`{
  args: {
    defaultSearchQuery: '테슬라',
    forceSearchDropdown: true,
  },
}`,...(Q=(M=d.parameters)==null?void 0:M.docs)==null?void 0:Q.source}}};var B,F,T;m.parameters={...m.parameters,docs:{...(B=m.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    status: 'loading',
    weeklyCount: 0,
  },
}`,...(T=(F=m.parameters)==null?void 0:F.docs)==null?void 0:T.source}}};var A,I,P;u.parameters={...u.parameters,docs:{...(A=u.parameters)==null?void 0:A.docs,source:{originalSource:`{
  args: {
    status: 'empty',
    disclosures: [],
    weeklyCount: 0,
  },
}`,...(P=(I=u.parameters)==null?void 0:I.docs)==null?void 0:P.source}}};var V,O,R;f.parameters={...f.parameters,docs:{...(V=f.parameters)==null?void 0:V.docs,source:{originalSource:`{
  args: {
    status: 'error',
    disclosures: [],
    weeklyCount: 0,
  },
}`,...(R=(O=f.parameters)==null?void 0:O.docs)==null?void 0:R.source}}};var W,_,X;x.parameters={...x.parameters,docs:{...(W=x.parameters)==null?void 0:W.docs,source:{originalSource:`{
  args: {
    lastUpdatedLabel: null,
  },
}`,...(X=(_=x.parameters)==null?void 0:_.docs)==null?void 0:X.source}}};export{i as DarkMode,n as Default,u as Empty,f as Error,m as Loading,d as NoSearchMatch,l as SearchDropdown,p as UnsupportedStock,x as WithoutTimestamp,_e as __namedExportsOrder,We as default};

import{j as a}from"./jsx-runtime-D_zvdyIk.js";import{D,a as n}from"./index-B1w-jsNj.js";import"./cn-B7WOaLOm.js";import"./index-D0N0Ylgg.js";import"./index-BQx9JSZd.js";import"./index-BYr0eTAm.js";import"./index-Bn3_ah0F.js";import"./chevron-right-KKSQfMtH.js";import"./createLucideIcon-CT82TOKl.js";import"./iframe-ByDOF_9v.js";import"./preload-helper-Dp1pzeXC.js";const _={title:"UI/Components/DisclosureCard",component:D,parameters:{layout:"centered"},decorators:[x=>a.jsx("div",{className:"w-[360px]",children:a.jsx(x,{})})]},e={args:{corpName:"삼성전자",avatarLabel:"삼성",avatarColor:"#1b3a8c",typeLabel:"실적",title:"연결재무제표기준영업(잠정)실적(공정공시)",summaryLine:"3분기 매출 79조 1,000억원(+17.4%), 영업이익 9조 1,800억원으로 전년 대비 큰 폭 증가",dateLabel:"오늘"}},r={args:{corpName:"SK하이닉스",avatarLabel:"SK",avatarColor:"#a61e34",typeLabel:"실적",isCorrection:!0,title:"영업(잠정)실적(공정공시)",summaryLine:"HBM3E 출하 확대 영향으로 영업이익 7조 300억원 기록, 역대 최대 분기 실적 달성",dateLabel:"어제"}},o={args:{corpName:"삼성전자",avatarLabel:"삼성",avatarColor:"#1b3a8c",typeLabel:"주주환원",title:"현금·현물배당 결정",summaryLine:null,dateLabel:"10.29"}},t={args:{showCompany:!1,typeLabel:"회사계획",title:"단일판매·공급계약 체결",summaryLine:"글로벌 고객사와 차세대 반도체 공급 계약 체결, 계약금액 1조 4,200억원 규모",dateLabel:"10.15"}},s={render:()=>a.jsxs("div",{className:"space-y-2.5",children:[a.jsx(n,{}),a.jsx(n,{})]})},I=["Default","Correction","NoSummary","WithoutCompany","LoadingSkeleton"];var m,l,c;e.parameters={...e.parameters,docs:{...(m=e.parameters)==null?void 0:m.docs,source:{originalSource:`{
  args: {
    corpName: '삼성전자',
    avatarLabel: '삼성',
    avatarColor: '#1b3a8c',
    typeLabel: '실적',
    title: '연결재무제표기준영업(잠정)실적(공정공시)',
    summaryLine:
      '3분기 매출 79조 1,000억원(+17.4%), 영업이익 9조 1,800억원으로 전년 대비 큰 폭 증가',
    dateLabel: '오늘',
  },
}`,...(c=(l=e.parameters)==null?void 0:l.docs)==null?void 0:c.source}}};var i,p,d;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    corpName: 'SK하이닉스',
    avatarLabel: 'SK',
    avatarColor: '#a61e34',
    typeLabel: '실적',
    isCorrection: true,
    title: '영업(잠정)실적(공정공시)',
    summaryLine: 'HBM3E 출하 확대 영향으로 영업이익 7조 300억원 기록, 역대 최대 분기 실적 달성',
    dateLabel: '어제',
  },
}`,...(d=(p=r.parameters)==null?void 0:p.docs)==null?void 0:d.source}}};var u,L,b;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    corpName: '삼성전자',
    avatarLabel: '삼성',
    avatarColor: '#1b3a8c',
    typeLabel: '주주환원',
    title: '현금·현물배당 결정',
    summaryLine: null,
    dateLabel: '10.29',
  },
}`,...(b=(L=o.parameters)==null?void 0:L.docs)==null?void 0:b.source}}};var y,C,v;t.parameters={...t.parameters,docs:{...(y=t.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    showCompany: false,
    typeLabel: '회사계획',
    title: '단일판매·공급계약 체결',
    summaryLine: '글로벌 고객사와 차세대 반도체 공급 계약 체결, 계약금액 1조 4,200억원 규모',
    dateLabel: '10.15',
  },
}`,...(v=(C=t.parameters)==null?void 0:C.docs)==null?void 0:v.source}}};var S,g,N;s.parameters={...s.parameters,docs:{...(S=s.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => (
    <div className="space-y-2.5">
      <DisclosureCardSkeleton />
      <DisclosureCardSkeleton />
    </div>
  ),
}`,...(N=(g=s.parameters)==null?void 0:g.docs)==null?void 0:N.source}}};export{r as Correction,e as Default,s as LoadingSkeleton,o as NoSummary,t as WithoutCompany,I as __namedExportsOrder,_ as default};

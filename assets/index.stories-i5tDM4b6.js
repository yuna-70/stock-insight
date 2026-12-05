import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{r as i}from"./iframe-B_ZSaMp4.js";import{B as w}from"./index-XjrMtP9w.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-B7WOaLOm.js";import"./index-DBJyF35v.js";import"./index-BQx9JSZd.js";import"./createLucideIcon-Df5aB10t.js";const A=[{code:"005930",corp:"삼성전자",avatarBg:"#1b3a8c",short:"삼성",type:"실적",date:"10.29",summary:"3분기 영업이익이 9조 1,834억원으로 1년 전보다 277.4% 늘었어요."},{code:"000660",corp:"SK하이닉스",avatarBg:"#a61e34",short:"SK",type:"실적",date:"10.24",summary:"HBM 수요 확대로 매출액 17조 5,731억원, 영업이익 7조 300억원을 기록했어요."},{code:"005930",corp:"삼성전자",avatarBg:"#1b3a8c",short:"삼성",type:"주주환원",date:"10.15",summary:"보통주 1주당 361원의 분기 현금배당을 결정했어요."},{code:"000660",corp:"SK하이닉스",avatarBg:"#a61e34",short:"SK",type:"회사계획",date:"09.30",summary:"청주 M15X 신규 팹 설비 투자에 5조 3,000억원을 집행할 계획이에요."}];function c({theme:o="light",initialTab:S="home",badges:k}){const[B,I]=i.useState(S),[T,d]=i.useState(!1),[C,l]=i.useState("홈 탭 선택됨");return e.jsxs("div",{"data-theme":o,className:"relative flex h-[540px] w-[390px] flex-col overflow-hidden rounded-[32px] border border-line bg-bg text-ink shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-line bg-card px-5 py-3.5",children:[e.jsx("span",{className:"text-[15px] font-bold tracking-tight",children:"stock-insight"}),e.jsx("span",{className:"rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand",children:C})]}),e.jsxs("div",{className:"flex-1 space-y-3 overflow-y-auto px-4 pt-4 pb-28",children:[e.jsxs("div",{className:"rounded-[18px] bg-brand-soft p-4",children:[e.jsx("p",{className:"text-xs font-bold text-brand",children:"Liquid Glass 하단 내비바 프리뷰"}),e.jsx("p",{className:"mt-1 text-sm leading-relaxed text-ink",children:"아래로 스크롤하면서 카드가 하단 내비바 뒤로 자연스럽게 비치는지 확인해 보세요."})]}),A.map((t,E)=>e.jsxs("article",{className:"rounded-[16px] border border-line bg-card p-4",children:[e.jsxs("div",{className:"flex items-center gap-2.5",children:[e.jsx("span",{style:{backgroundColor:t.avatarBg},className:"flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] text-xs font-bold text-white",children:t.short}),e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsxs("div",{className:"flex items-center gap-1.5",children:[e.jsx("span",{className:"truncate text-sm font-bold text-ink",children:t.corp}),e.jsx("span",{className:"rounded-[6px] bg-brand-soft px-1.5 py-0.5 text-[11px] font-bold text-brand",children:t.type})]}),e.jsx("span",{className:"text-xs text-faint",children:t.date})]})]}),e.jsx("p",{className:"mt-2.5 text-sm leading-relaxed text-sub",children:t.summary})]},`${t.code}-${E}`)),e.jsx("p",{className:"pt-2 text-center text-xs text-faint",children:"투자 권유가 아니며, 판단의 근거는 원문 공시를 확인하세요."})]}),e.jsx("div",{className:"pointer-events-none absolute inset-x-0 bottom-0",children:e.jsx(w,{activeTab:B,badges:k,symbolActive:T,onTabChange:t=>{d(!1),I(t),l(`${t} 탭 선택됨`)},onSymbolClick:()=>{d(t=>!t),l("중앙 심볼 클릭 (연결 예정)")}})})]})}const W={title:"UI/Components/BottomNav",component:w,parameters:{layout:"centered"},argTypes:{activeTab:{control:"inline-radio",options:["home","news","watchlist","more"]},position:{control:"inline-radio",options:["static","sticky","fixed"]}}},a={name:"라이트 모드 (인터랙티브)",render:()=>e.jsx(c,{theme:"light"})},s={name:"다크 모드 (인터랙티브)",render:()=>e.jsx(c,{theme:"dark"})},r={name:"배지 포함 상태",render:()=>e.jsx(c,{theme:"light",initialTab:"home",badges:{news:!0,watchlist:2}})},n={name:"단독 컴포넌트 (Controls)",args:{activeTab:"home",symbolActive:!1,badges:{news:!0,watchlist:2},position:"static"},decorators:[o=>e.jsx("div",{className:"w-[390px] rounded-3xl bg-gradient-to-br from-indigo-100 via-bg to-sky-100 p-4 pt-8",children:e.jsx(o,{})})]},q=["LightInteractive","DarkInteractive","WithBadges","StandaloneControls"];var m,p,x;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: '라이트 모드 (인터랙티브)',
  render: () => <InteractivePhoneFrame theme="light" />,
}`,...(x=(p=a.parameters)==null?void 0:p.docs)==null?void 0:x.source}}};var h,b,g;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: '다크 모드 (인터랙티브)',
  render: () => <InteractivePhoneFrame theme="dark" />,
}`,...(g=(b=s.parameters)==null?void 0:b.docs)==null?void 0:g.source}}};var u,v,f;r.parameters={...r.parameters,docs:{...(u=r.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: '배지 포함 상태',
  render: () => (
    <InteractivePhoneFrame theme="light" initialTab="home" badges={{ news: true, watchlist: 2 }} />
  ),
}`,...(f=(v=r.parameters)==null?void 0:v.docs)==null?void 0:f.source}}};var y,j,N;n.parameters={...n.parameters,docs:{...(y=n.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: '단독 컴포넌트 (Controls)',
  args: {
    activeTab: 'home',
    symbolActive: false,
    badges: { news: true, watchlist: 2 },
    position: 'static',
  },
  decorators: [
    (Story) => (
      <div className="w-[390px] rounded-3xl bg-gradient-to-br from-indigo-100 via-bg to-sky-100 p-4 pt-8">
        <Story />
      </div>
    ),
  ],
}`,...(N=(j=n.parameters)==null?void 0:j.docs)==null?void 0:N.source}}};export{s as DarkInteractive,a as LightInteractive,n as StandaloneControls,r as WithBadges,q as __namedExportsOrder,W as default};

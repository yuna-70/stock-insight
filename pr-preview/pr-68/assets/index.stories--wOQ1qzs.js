import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{r as w}from"./iframe-z-K3g0mo.js";import{c as n}from"./cn-B7WOaLOm.js";import{S as T}from"./index-BGfMSF8P.js";import{f as k,b as d}from"./formatAmount-Bu4YUkF2.js";import{F as C}from"./file-spreadsheet-DN-hpbdn.js";import"./preload-helper-Dp1pzeXC.js";import"./index-Dd4DYPTQ.js";import"./index-BQx9JSZd.js";import"./createLucideIcon-hPW3ohwn.js";function F({numbers:r,isEarnings:l=!0,defaultScope:N="당해실적",className:m}){const i=r.some(t=>t.scope==="누계실적"),[v,E]=w.useState(N==="누계실적"&&i?"누계실적":"당해실적");if(r.length===0)return e.jsx(T,{icon:e.jsx(C,{className:"h-5 w-5"}),title:l?"숫자 표를 불러오지 못했어요":"이 공시에는 실적 숫자 표가 없어요",description:l?"아래 DART 원문 보기에서 정확한 숫자를 확인해 주세요.":"요약과 DART 원문에서 주요 내용을 확인할 수 있어요.",className:n("border-0 bg-transparent",m)});const p=i?v:"당해실적",S=r.filter(t=>t.scope===p);return e.jsxs("div",{className:n("space-y-3",m),children:[i&&e.jsx("div",{role:"radiogroup","aria-label":"실적 집계 범위",className:"inline-grid w-full grid-cols-2 rounded-md bg-soft p-1",children:[{value:"당해실적",label:"이번 분기"},{value:"누계실적",label:"올해 누적"}].map(t=>{const a=p===t.value;return e.jsx("button",{type:"button",role:"radio","aria-checked":a,onClick:()=>E(t.value),className:n("h-9 cursor-pointer rounded-sm text-caption transition-all",a?"bg-card font-bold text-ink shadow-card":"font-medium text-sub hover:text-ink"),children:t.label},t.value)})}),e.jsx("p",{className:"text-right text-micro font-medium text-faint",children:"단위 억원 · 증감은 작년 대비"}),e.jsx("div",{className:"overflow-hidden rounded-lg bg-card shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]",children:e.jsxs("table",{className:"w-full border-collapse text-left",children:[e.jsx("thead",{children:e.jsxs("tr",{className:"border-b border-line bg-soft/60 text-micro font-semibold text-sub",children:[e.jsx("th",{className:"px-3.5 py-2.5",children:"항목"}),e.jsx("th",{className:"px-2.5 py-2.5 text-right",children:"이번"}),e.jsx("th",{className:"px-2.5 py-2.5 text-right",children:"작년"}),e.jsx("th",{className:"px-3.5 py-2.5 text-right",children:"증감"})]})}),e.jsx("tbody",{className:"divide-y divide-line text-caption",children:S.map(t=>{const a=k(t.year_ago_change_pct);return e.jsxs("tr",{children:[e.jsx("td",{className:"px-3.5 py-3 font-semibold text-ink",children:t.item}),e.jsx("td",{className:"px-2.5 py-3 text-right font-bold text-ink tabular-nums",children:d(t.current)}),e.jsx("td",{className:"px-2.5 py-3 text-right text-sub tabular-nums",children:d(t.year_ago)}),e.jsx("td",{className:n("px-3.5 py-3 text-right font-semibold whitespace-nowrap tabular-nums",a.direction==="up"&&"text-up",a.direction==="down"&&"text-down",a.direction==="flat"&&"text-faint"),children:a.text})]},`${t.scope}-${t.item}`)})})]})})]})}const q={title:"UI/Components/FinancialNumbersTable",component:F,parameters:{layout:"centered"},decorators:[r=>e.jsx("div",{className:"w-[360px]",children:e.jsx(r,{})})]},s={args:{numbers:[{item:"매출액",scope:"당해실적",current:860412,year_ago:790987,year_ago_change_pct:8.8},{item:"영업이익",scope:"당해실적",current:121580,year_ago:91834,year_ago_change_pct:32.4},{item:"당기순이익",scope:"당해실적",current:null,year_ago:null,year_ago_change_pct:null},{item:"매출액",scope:"누계실적",current:2341500,year_ago:2152300,year_ago_change_pct:8.8},{item:"영업이익",scope:"누계실적",current:298400,year_ago:231900,year_ago_change_pct:28.7}]}},c={args:{numbers:[],isEarnings:!1}},o={args:{numbers:[],isEarnings:!0}},z=["WithCumulativeToggle","EmptyNonEarnings","EmptyEarnings"];var u,g,x;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    numbers: [
      {
        item: '매출액',
        scope: '당해실적',
        current: 860412,
        year_ago: 790987,
        year_ago_change_pct: 8.8,
      },
      {
        item: '영업이익',
        scope: '당해실적',
        current: 121580,
        year_ago: 91834,
        year_ago_change_pct: 32.4,
      },
      {
        item: '당기순이익',
        scope: '당해실적',
        current: null,
        year_ago: null,
        year_ago_change_pct: null,
      },
      {
        item: '매출액',
        scope: '누계실적',
        current: 2341500,
        year_ago: 2152300,
        year_ago_change_pct: 8.8,
      },
      {
        item: '영업이익',
        scope: '누계실적',
        current: 298400,
        year_ago: 231900,
        year_ago_change_pct: 28.7,
      },
    ],
  },
}`,...(x=(g=s.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};var h,_,b;c.parameters={...c.parameters,docs:{...(h=c.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    numbers: [],
    isEarnings: false,
  },
}`,...(b=(_=c.parameters)==null?void 0:_.docs)==null?void 0:b.source}}};var y,f,j;o.parameters={...o.parameters,docs:{...(y=o.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    numbers: [],
    isEarnings: true,
  },
}`,...(j=(f=o.parameters)==null?void 0:f.docs)==null?void 0:j.source}}};export{o as EmptyEarnings,c as EmptyNonEarnings,s as WithCumulativeToggle,z as __namedExportsOrder,q as default};

import{j as a}from"./jsx-runtime-D_zvdyIk.js";import{F as l}from"./index-CEGUQ8KC.js";import"./iframe-DjJl8Zhi.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-B7WOaLOm.js";import"./index-DKtd4qTh.js";import"./index-Dd4DYPTQ.js";import"./index-BQx9JSZd.js";import"./formatAmount-DyBC4qU8.js";import"./createLucideIcon-uQO1YG6n.js";const v={title:"UI/Components/FinancialNumbersTable",component:l,parameters:{layout:"centered"},decorators:[_=>a.jsx("div",{className:"w-[360px]",children:a.jsx(_,{})})]},e={args:{numbers:[{item:"매출액",scope:"당해실적",current:860412,year_ago:790987,year_ago_change_pct:8.8},{item:"영업이익",scope:"당해실적",current:121580,year_ago:91834,year_ago_change_pct:32.4},{item:"당기순이익",scope:"당해실적",current:null,year_ago:null,year_ago_change_pct:null},{item:"매출액",scope:"누계실적",current:2341500,year_ago:2152300,year_ago_change_pct:8.8},{item:"영업이익",scope:"누계실적",current:298400,year_ago:231900,year_ago_change_pct:28.7}]}},r={args:{numbers:[],isEarnings:!1}},n={args:{numbers:[],isEarnings:!0}},C=["WithCumulativeToggle","EmptyNonEarnings","EmptyEarnings"];var s,o,t;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(t=(o=e.parameters)==null?void 0:o.docs)==null?void 0:t.source}}};var c,m,p;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    numbers: [],
    isEarnings: false,
  },
}`,...(p=(m=r.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var g,i,u;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    numbers: [],
    isEarnings: true,
  },
}`,...(u=(i=n.parameters)==null?void 0:i.docs)==null?void 0:u.source}}};export{n as EmptyEarnings,r as EmptyNonEarnings,e as WithCumulativeToggle,C as __namedExportsOrder,v as default};

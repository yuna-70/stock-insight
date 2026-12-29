import{j as r}from"./jsx-runtime-D_zvdyIk.js";import{K as v}from"./index-DxvaPA7b.js";import"./cn-B7WOaLOm.js";import"./formatAmount-y5xvBc7f.js";const g={title:"UI/Components/KeyFactList",component:v,parameters:{layout:"centered"},decorators:[u=>r.jsx("div",{className:"w-[360px]",children:r.jsx(u,{})})]},e={args:{facts:[{label:"배당 기준일",value:"2026-09-30"},{label:"시가배당률",value:"1.7%"},{label:"배당 구분",value:"분기배당"},{label:"배당 종류",value:"현금배당"},{label:"지급 예정일",value:"2026-11-27"}]}},a={args:{facts:[]}},j=["Dividend","Empty"];var s,t,o,l,n;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  args: {
    facts: [
      { label: '배당 기준일', value: '2026-09-30' },
      { label: '시가배당률', value: '1.7%' },
      { label: '배당 구분', value: '분기배당' },
      { label: '배당 종류', value: '현금배당' },
      { label: '지급 예정일', value: '2026-11-27' },
    ],
  },
}`,...(o=(t=e.parameters)==null?void 0:t.docs)==null?void 0:o.source},description:{story:"날짜(ISO)는 점으로, 날짜가 아닌 값은 그대로",...(n=(l=e.parameters)==null?void 0:l.docs)==null?void 0:n.description}}};var c,p,i,m,d;a.parameters={...a.parameters,docs:{...(c=a.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    facts: [],
  },
}`,...(i=(p=a.parameters)==null?void 0:p.docs)==null?void 0:i.source},description:{story:"빈 목록이면 아무것도 그리지 않는다",...(d=(m=a.parameters)==null?void 0:m.docs)==null?void 0:d.description}}};export{e as Dividend,a as Empty,j as __namedExportsOrder,g as default};

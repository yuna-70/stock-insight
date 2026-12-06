import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{c as p}from"./cn-B7WOaLOm.js";import{B as u}from"./index-BUJDVkGf.js";import"./index-BQx9JSZd.js";function t({lastUpdatedLabel:r,className:c}){return e.jsxs("header",{className:p("flex items-center justify-between gap-3 py-1",c),children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(u,{size:"sm"}),e.jsx("span",{className:"text-title font-bold tracking-tight text-ink",children:"stock-insight"})]}),r&&e.jsxs("span",{className:"inline-flex items-center gap-1.5 rounded-full bg-soft px-2.5 py-1 text-micro font-medium text-sub tabular-nums",children:[e.jsx("span",{"aria-hidden":"true",className:"h-1.5 w-1.5 rounded-full bg-ok"}),r]})]})}const h={title:"UI/Components/HomeHeader",component:t,parameters:{layout:"centered"}},s={render:()=>e.jsx("div",{className:"w-[360px] bg-bg p-4",children:e.jsx(t,{lastUpdatedLabel:"12.04 16:10 기준"})})},a={render:()=>e.jsx("div",{className:"w-[360px] bg-bg p-4",children:e.jsx(t,{lastUpdatedLabel:null})})},j=["Default","WithoutTimestamp"];var n,o,d;s.parameters={...s.parameters,docs:{...(n=s.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: () => (
    <div className="w-[360px] bg-bg p-4">
      <HomeHeader lastUpdatedLabel="12.04 16:10 기준" />
    </div>
  ),
}`,...(d=(o=s.parameters)==null?void 0:o.docs)==null?void 0:d.source}}};var m,i,l;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
  render: () => (
    <div className="w-[360px] bg-bg p-4">
      <HomeHeader lastUpdatedLabel={null} />
    </div>
  ),
}`,...(l=(i=a.parameters)==null?void 0:i.docs)==null?void 0:l.source}}};export{s as Default,a as WithoutTimestamp,j as __namedExportsOrder,h as default};

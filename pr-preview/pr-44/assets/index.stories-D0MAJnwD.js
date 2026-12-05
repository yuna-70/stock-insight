import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{B as r}from"./index-DBJyF35v.js";import"./index-BQx9JSZd.js";import"./cn-B7WOaLOm.js";const S={title:"UI/Primitives/BrandSymbol",component:r,parameters:{layout:"centered"},argTypes:{size:{control:"inline-radio",options:["sm","md","lg","xl"]}}},s={args:{size:"lg",alt:"stock-insight 심볼"}},a={name:"크기 모음 (라이트)",render:()=>e.jsxs("div",{"data-theme":"light",className:"flex items-center gap-4 rounded-[18px] border border-line bg-card p-6",children:[e.jsx(r,{size:"sm"}),e.jsx(r,{size:"md"}),e.jsx(r,{size:"lg"}),e.jsx(r,{size:"xl"})]})},n={name:"크기 모음 (다크)",render:()=>e.jsxs("div",{"data-theme":"dark",className:"flex items-center gap-4 rounded-[18px] border border-line bg-card p-6",children:[e.jsx(r,{size:"sm"}),e.jsx(r,{size:"md"}),e.jsx(r,{size:"lg"}),e.jsx(r,{size:"xl"})]})},h=["Default","SizesLight","SizesDark"];var d,o,i;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    alt: 'stock-insight 심볼',
  },
}`,...(i=(o=s.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};var t,m,l;a.parameters={...a.parameters,docs:{...(t=a.parameters)==null?void 0:t.docs,source:{originalSource:`{
  name: '크기 모음 (라이트)',
  render: () => (
    <div
      data-theme="light"
      className="flex items-center gap-4 rounded-[18px] border border-line bg-card p-6"
    >
      <BrandSymbol size="sm" />
      <BrandSymbol size="md" />
      <BrandSymbol size="lg" />
      <BrandSymbol size="xl" />
    </div>
  ),
}`,...(l=(m=a.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};var c,p,g;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: '크기 모음 (다크)',
  render: () => (
    <div
      data-theme="dark"
      className="flex items-center gap-4 rounded-[18px] border border-line bg-card p-6"
    >
      <BrandSymbol size="sm" />
      <BrandSymbol size="md" />
      <BrandSymbol size="lg" />
      <BrandSymbol size="xl" />
    </div>
  ),
}`,...(g=(p=n.parameters)==null?void 0:p.docs)==null?void 0:g.source}}};export{s as Default,n as SizesDark,a as SizesLight,h as __namedExportsOrder,S as default};

import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{B as r}from"./index-BUJDVkGf.js";import"./index-BQx9JSZd.js";import"./cn-B7WOaLOm.js";const N={title:"UI/Primitives/BrandSymbol",component:r,parameters:{layout:"centered"},argTypes:{size:{control:"inline-radio",options:["sm","md","lg","xl"]},pose:{control:"inline-radio",options:["idle","searching","reading","writing","error"]}}},s={args:{size:"lg",alt:"stock-insight 심볼"}},a={name:"크기 모음 (라이트)",render:()=>e.jsxs("div",{"data-theme":"light",className:"flex items-center gap-4 rounded-[18px] border border-line bg-card p-6",children:[e.jsx(r,{size:"sm"}),e.jsx(r,{size:"md"}),e.jsx(r,{size:"lg"}),e.jsx(r,{size:"xl"})]})},n={name:"크기 모음 (다크)",render:()=>e.jsxs("div",{"data-theme":"dark",className:"flex items-center gap-4 rounded-[18px] border border-line bg-card p-6",children:[e.jsx(r,{size:"sm"}),e.jsx(r,{size:"md"}),e.jsx(r,{size:"lg"}),e.jsx(r,{size:"xl"})]})},h=[{pose:"idle",label:"기본"},{pose:"searching",label:"공시 탐색"},{pose:"reading",label:"숫자 확인"},{pose:"writing",label:"쉬운 정리"},{pose:"error",label:"오류·슬픔"}],o={name:"표정·포즈 모음",render:()=>e.jsx("div",{className:"flex items-center gap-5 rounded-[18px] border border-line bg-card p-6",children:h.map(({pose:i,label:f})=>e.jsxs("div",{className:"flex flex-col items-center gap-2",children:[e.jsx(r,{size:"xl",pose:i}),e.jsx("span",{className:"text-micro font-medium text-sub",children:f})]},i))})},k=["Default","SizesLight","SizesDark","Poses"];var d,t,l;s.parameters={...s.parameters,docs:{...(d=s.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    size: 'lg',
    alt: 'stock-insight 심볼',
  },
}`,...(l=(t=s.parameters)==null?void 0:t.docs)==null?void 0:l.source}}};var m,c,p;a.parameters={...a.parameters,docs:{...(m=a.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(p=(c=a.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var x,g,b;n.parameters={...n.parameters,docs:{...(x=n.parameters)==null?void 0:x.docs,source:{originalSource:`{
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
}`,...(b=(g=n.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var u,z,S;o.parameters={...o.parameters,docs:{...(u=o.parameters)==null?void 0:u.docs,source:{originalSource:`{
  name: '표정·포즈 모음',
  render: () => (
    <div className="flex items-center gap-5 rounded-[18px] border border-line bg-card p-6">
      {ALL_POSES.map(({ pose, label }) => (
        <div key={pose} className="flex flex-col items-center gap-2">
          <BrandSymbol size="xl" pose={pose} />
          <span className="text-micro font-medium text-sub">{label}</span>
        </div>
      ))}
    </div>
  ),
}`,...(S=(z=o.parameters)==null?void 0:z.docs)==null?void 0:S.source}}};export{s as Default,o as Poses,n as SizesDark,a as SizesLight,k as __namedExportsOrder,N as default};

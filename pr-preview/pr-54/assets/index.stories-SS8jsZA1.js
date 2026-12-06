import{j as a}from"./jsx-runtime-D_zvdyIk.js";import{B as e}from"./index-D0N0Ylgg.js";import"./index-BQx9JSZd.js";import"./cn-B7WOaLOm.js";const h={title:"UI/Primitives/Badge",component:e,parameters:{layout:"centered"},argTypes:{variant:{control:"select",options:["type","fix","ok","up","down","warn","muted"]}}},r={args:{variant:"type",children:"실적"}},n={name:"전체 변형 (라이트)",render:()=>a.jsxs("div",{"data-theme":"light",className:"flex flex-wrap gap-2 rounded-[16px] border border-line bg-card p-5",children:[a.jsx(e,{variant:"type",children:"실적"}),a.jsx(e,{variant:"fix",children:"정정"}),a.jsx(e,{variant:"ok",children:"✓ 숫자 검증"}),a.jsx(e,{variant:"up",children:"▲ 8.8%"}),a.jsx(e,{variant:"down",children:"▼ 3.2%"}),a.jsx(e,{variant:"warn",children:"정정 전 공시"}),a.jsx(e,{variant:"muted",children:"준비 중"})]})},d={name:"전체 변형 (다크)",render:()=>a.jsxs("div",{"data-theme":"dark",className:"flex flex-wrap gap-2 rounded-[16px] border border-line bg-card p-5",children:[a.jsx(e,{variant:"type",children:"실적"}),a.jsx(e,{variant:"fix",children:"정정"}),a.jsx(e,{variant:"ok",children:"✓ 숫자 검증"}),a.jsx(e,{variant:"up",children:"▲ 8.8%"}),a.jsx(e,{variant:"down",children:"▼ 3.2%"}),a.jsx(e,{variant:"warn",children:"정정 전 공시"}),a.jsx(e,{variant:"muted",children:"준비 중"})]})},f=["Default","AllVariantsLight","AllVariantsDark"];var t,i,s;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    variant: 'type',
    children: '실적',
  },
}`,...(s=(i=r.parameters)==null?void 0:i.docs)==null?void 0:s.source}}};var o,l,c;n.parameters={...n.parameters,docs:{...(o=n.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: '전체 변형 (라이트)',
  render: () => (
    <div
      data-theme="light"
      className="flex flex-wrap gap-2 rounded-[16px] border border-line bg-card p-5"
    >
      <Badge variant="type">실적</Badge>
      <Badge variant="fix">정정</Badge>
      <Badge variant="ok">✓ 숫자 검증</Badge>
      <Badge variant="up">▲ 8.8%</Badge>
      <Badge variant="down">▼ 3.2%</Badge>
      <Badge variant="warn">정정 전 공시</Badge>
      <Badge variant="muted">준비 중</Badge>
    </div>
  ),
}`,...(c=(l=n.parameters)==null?void 0:l.docs)==null?void 0:c.source}}};var p,g,m;d.parameters={...d.parameters,docs:{...(p=d.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: '전체 변형 (다크)',
  render: () => (
    <div
      data-theme="dark"
      className="flex flex-wrap gap-2 rounded-[16px] border border-line bg-card p-5"
    >
      <Badge variant="type">실적</Badge>
      <Badge variant="fix">정정</Badge>
      <Badge variant="ok">✓ 숫자 검증</Badge>
      <Badge variant="up">▲ 8.8%</Badge>
      <Badge variant="down">▼ 3.2%</Badge>
      <Badge variant="warn">정정 전 공시</Badge>
      <Badge variant="muted">준비 중</Badge>
    </div>
  ),
}`,...(m=(g=d.parameters)==null?void 0:g.docs)==null?void 0:m.source}}};export{d as AllVariantsDark,n as AllVariantsLight,r as Default,f as __namedExportsOrder,h as default};

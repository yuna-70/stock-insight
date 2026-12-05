import{j as a}from"./jsx-runtime-D_zvdyIk.js";import{c as f}from"./index-BQx9JSZd.js";import{c as B}from"./cn-B7WOaLOm.js";const h=f("inline-flex items-center gap-1 rounded-xs px-[7px] py-[2px] text-micro font-bold whitespace-nowrap tabular-nums",{variants:{variant:{type:"bg-brand-soft text-brand",fix:"bg-soft text-sub",ok:"bg-ok-soft text-ok",up:"bg-up-soft text-up",down:"bg-down-soft text-down",warn:"bg-warn-soft text-warn",muted:"bg-soft text-faint"}},defaultVariants:{variant:"type"}});function e({className:m,variant:v,...u}){return a.jsx("span",{"data-slot":"badge",className:B(h({variant:v}),m),...u})}const k={title:"UI/Primitives/Badge",component:e,parameters:{layout:"centered"},argTypes:{variant:{control:"select",options:["type","fix","ok","up","down","warn","muted"]}}},r={args:{variant:"type",children:"실적"}},n={name:"전체 변형 (라이트)",render:()=>a.jsxs("div",{"data-theme":"light",className:"flex flex-wrap gap-2 rounded-[16px] border border-line bg-card p-5",children:[a.jsx(e,{variant:"type",children:"실적"}),a.jsx(e,{variant:"fix",children:"정정"}),a.jsx(e,{variant:"ok",children:"✓ 숫자 검증"}),a.jsx(e,{variant:"up",children:"▲ 8.8%"}),a.jsx(e,{variant:"down",children:"▼ 3.2%"}),a.jsx(e,{variant:"warn",children:"정정 전 공시"}),a.jsx(e,{variant:"muted",children:"준비 중"})]})},t={name:"전체 변형 (다크)",render:()=>a.jsxs("div",{"data-theme":"dark",className:"flex flex-wrap gap-2 rounded-[16px] border border-line bg-card p-5",children:[a.jsx(e,{variant:"type",children:"실적"}),a.jsx(e,{variant:"fix",children:"정정"}),a.jsx(e,{variant:"ok",children:"✓ 숫자 검증"}),a.jsx(e,{variant:"up",children:"▲ 8.8%"}),a.jsx(e,{variant:"down",children:"▼ 3.2%"}),a.jsx(e,{variant:"warn",children:"정정 전 공시"}),a.jsx(e,{variant:"muted",children:"준비 중"})]})},y=["Default","AllVariantsLight","AllVariantsDark"];var d,i,s;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    variant: 'type',
    children: '실적',
  },
}`,...(s=(i=r.parameters)==null?void 0:i.docs)==null?void 0:s.source}}};var o,c,p;n.parameters={...n.parameters,docs:{...(o=n.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(p=(c=n.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};var l,g,x;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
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
}`,...(x=(g=t.parameters)==null?void 0:g.docs)==null?void 0:x.source}}};export{t as AllVariantsDark,n as AllVariantsLight,r as Default,y as __namedExportsOrder,k as default};

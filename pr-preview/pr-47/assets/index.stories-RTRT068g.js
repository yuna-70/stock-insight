import{j as r}from"./jsx-runtime-D_zvdyIk.js";import{B as e}from"./index-Dd4DYPTQ.js";import{C as x}from"./chevron-left-BH6niiVa.js";import"./index-BQx9JSZd.js";import"./cn-B7WOaLOm.js";import"./createLucideIcon-XpxXa2BP.js";import"./iframe-Ddo5xGYT.js";import"./preload-helper-Dp1pzeXC.js";const B={title:"UI/Primitives/Button",component:e,parameters:{layout:"centered"},argTypes:{variant:{control:"select",options:["primary","secondary","outline","ghost"]},size:{control:"select",options:["default","sm","lg","icon"]},disabled:{control:"boolean"}}},a={args:{variant:"primary",size:"default",children:"DART 원문 보기 ↗"}};function h({theme:g}){return r.jsxs("div",{"data-theme":g,className:"flex w-[380px] flex-wrap items-center gap-2.5 rounded-lg border border-line bg-card p-5 text-ink",children:[r.jsx(e,{variant:"primary",children:"DART 원문 보기 ↗"}),r.jsx(e,{variant:"secondary",size:"sm",children:"최근 3개월"}),r.jsx(e,{variant:"outline",size:"sm",children:"다시 시도"}),r.jsx(e,{variant:"ghost",size:"icon","aria-label":"뒤로 가기",children:r.jsx(x,{className:"h-5 w-5"})})]})}const t={name:"변형 모음 (라이트)",render:()=>r.jsx(h,{theme:"light"})},s={name:"변형 모음 (다크)",render:()=>r.jsx(h,{theme:"dark"})},k=["Default","VariantsLight","VariantsDark"];var n,o,i;a.parameters={...a.parameters,docs:{...(n=a.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    size: 'default',
    children: 'DART 원문 보기 ↗',
  },
}`,...(i=(o=a.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};var m,c,d;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
  name: '변형 모음 (라이트)',
  render: () => <VariantsBoard theme="light" />,
}`,...(d=(c=t.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var l,p,u;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: '변형 모음 (다크)',
  render: () => <VariantsBoard theme="dark" />,
}`,...(u=(p=s.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};export{a as Default,s as VariantsDark,t as VariantsLight,k as __namedExportsOrder,B as default};

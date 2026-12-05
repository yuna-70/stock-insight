import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{B as r}from"./index-Dd4DYPTQ.js";import{c as x}from"./createLucideIcon-Df3hiB1q.js";import"./index-BQx9JSZd.js";import"./cn-B7WOaLOm.js";import"./iframe-BHsQYIVa.js";import"./preload-helper-Dp1pzeXC.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],v=x("chevron-left",f),B={title:"UI/Primitives/Button",component:r,parameters:{layout:"centered"},argTypes:{variant:{control:"select",options:["primary","secondary","outline","ghost"]},size:{control:"select",options:["default","sm","lg","icon"]},disabled:{control:"boolean"}}},a={args:{variant:"primary",size:"default",children:"DART 원문 보기 ↗"}};function h({theme:g}){return e.jsxs("div",{"data-theme":g,className:"flex w-[380px] flex-wrap items-center gap-2.5 rounded-lg border border-line bg-card p-5 text-ink",children:[e.jsx(r,{variant:"primary",children:"DART 원문 보기 ↗"}),e.jsx(r,{variant:"secondary",size:"sm",children:"최근 3개월"}),e.jsx(r,{variant:"outline",size:"sm",children:"다시 시도"}),e.jsx(r,{variant:"ghost",size:"icon","aria-label":"뒤로 가기",children:e.jsx(v,{className:"h-5 w-5"})})]})}const t={name:"변형 모음 (라이트)",render:()=>e.jsx(h,{theme:"light"})},s={name:"변형 모음 (다크)",render:()=>e.jsx(h,{theme:"dark"})},w=["Default","VariantsLight","VariantsDark"];var n,o,i;a.parameters={...a.parameters,docs:{...(n=a.parameters)==null?void 0:n.docs,source:{originalSource:`{
  args: {
    variant: 'primary',
    size: 'default',
    children: 'DART 원문 보기 ↗',
  },
}`,...(i=(o=a.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};var c,m,d;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  name: '변형 모음 (라이트)',
  render: () => <VariantsBoard theme="light" />,
}`,...(d=(m=t.parameters)==null?void 0:m.docs)==null?void 0:d.source}}};var l,p,u;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: '변형 모음 (다크)',
  render: () => <VariantsBoard theme="dark" />,
}`,...(u=(p=s.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};export{a as Default,s as VariantsDark,t as VariantsLight,w as __namedExportsOrder,B as default};

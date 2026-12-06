import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{c as o}from"./cn-B7WOaLOm.js";import{c as x}from"./createLucideIcon-tJrfzUKL.js";import{C as h}from"./chevron-right-ChQPfZck.js";import"./iframe-zcYrx5W3.js";import"./preload-helper-Dp1pzeXC.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],g=x("info",f);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],y=x("triangle-alert",j);function b({variant:t,correctionDateLabel:a,onViewLatest:u,className:n}){return t==="superseded"?e.jsxs("div",{role:"status",className:o("flex items-center justify-between gap-3 rounded-lg border border-warn/30 bg-warn-soft px-3.5 py-3 text-warn",n),children:[e.jsxs("div",{className:"flex min-w-0 items-start gap-2.5",children:[e.jsx(y,{className:"mt-0.5 h-4 w-4 shrink-0"}),e.jsxs("div",{className:"min-w-0 space-y-0.5",children:[e.jsx("p",{className:"text-caption font-bold",children:"정정된 공시가 있어요"}),e.jsxs("p",{className:"text-micro opacity-90",children:[a,"에 숫자를 고쳐 다시 냈어요"]})]})]}),e.jsxs("button",{type:"button",onClick:u,className:"inline-flex shrink-0 cursor-pointer items-center gap-0.5 rounded-sm px-2 py-1 text-caption font-bold transition-opacity hover:opacity-80",children:["최신 보기",e.jsx(h,{className:"h-3.5 w-3.5"})]})]}):e.jsxs("div",{role:"status",className:o("flex items-center gap-2 rounded-md border border-line bg-soft px-3.5 py-2.5 text-caption text-sub",n),children:[e.jsx(g,{className:"h-4 w-4 shrink-0 text-faint"}),e.jsxs("span",{children:[e.jsx("strong",{className:"font-semibold text-ink",children:a}),"에 정정된 최종 공시예요"]})]})}const L={title:"UI/Components/CorrectionBanner",component:b,parameters:{layout:"centered"},decorators:[t=>e.jsx("div",{className:"w-[360px]",children:e.jsx(t,{})})]},r={args:{variant:"superseded",correctionDateLabel:"11.02"}},s={args:{variant:"final",correctionDateLabel:"11.02"}},M=["Superseded","FinalVersion"];var i,c,d;r.parameters={...r.parameters,docs:{...(i=r.parameters)==null?void 0:i.docs,source:{originalSource:`{
  args: {
    variant: 'superseded',
    correctionDateLabel: '11.02',
  },
}`,...(d=(c=r.parameters)==null?void 0:c.docs)==null?void 0:d.source}}};var p,l,m;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    variant: 'final',
    correctionDateLabel: '11.02',
  },
}`,...(m=(l=s.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};export{s as FinalVersion,r as Superseded,M as __namedExportsOrder,L as default};

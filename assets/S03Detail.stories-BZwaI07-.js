import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{c as j}from"./cn-B7WOaLOm.js";import{r as v}from"./iframe-BHsQYIVa.js";import{c as x}from"./createLucideIcon-Df3hiB1q.js";import{C as N}from"./chevron-up-BnQBtxXD.js";import{C as S}from"./chevron-down-Ba7Qxp-N.js";import"./index-BCbJYvAy.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CfVLlH6J.js";import"./index-B8hBefhu.js";import"./index-DPQ0zDVV.js";import"./index-y_w-ku0x.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],k=x("circle-check",b);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],C=x("sparkles",w);function D({summary:s,evidence:i,isVerified:h,className:y}){const[n,f]=v.useState(!1);return e.jsxs("section",{className:j("space-y-3 rounded-2xl border border-neutral-200/80 bg-white p-4 shadow-xs",y),children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsxs("span",{className:"inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600",children:[e.jsx(C,{className:"h-3.5 w-3.5"}),"AI 공시 요약"]}),h&&e.jsxs("span",{className:"inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700",children:[e.jsx(k,{className:"h-3 w-3"}),"숫자 검증됨"]})]}),s?e.jsx("p",{className:"text-sm leading-relaxed text-neutral-800",children:s}):e.jsx("p",{className:"text-sm text-neutral-400",children:"요약을 준비 중이에요."}),i.length>0&&e.jsxs("div",{className:"pt-1",children:[e.jsxs("button",{type:"button",onClick:()=>f(m=>!m),className:"inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline",children:["DART 원문 근거 ",n?"접기":`확인 (${i.length})`,n?e.jsx(N,{className:"h-3.5 w-3.5"}):e.jsx(S,{className:"h-3.5 w-3.5"})]}),n&&e.jsx("ul",{className:"mt-2 space-y-1.5 rounded-xl bg-neutral-50 p-3 text-xs leading-relaxed text-neutral-600",children:i.map((m,g)=>e.jsxs("li",{className:"tabular-nums",children:["“",m,"”"]},g))})]})]})}const t={default:{summary:"3분기 매출액은 860,412억원으로 1년 전보다 8.8% 늘었고, 영업이익은 121,580억원으로 32.4% 증가했습니다.",evidence:["매출액: 당기 860,412억원 / 전년동기 790,987억원 (+8.8%)","영업이익: 당기 121,580억원 / 전년동기 91,834억원 (+32.4%)"]},noSummary:{summary:null,evidence:[]}},H={title:"Screens/S-03 공시 상세/AiSummaryCard",component:D,decorators:[s=>e.jsx("div",{className:"w-[360px]",children:e.jsx(s,{})})]},r={args:{summary:t.default.summary,evidence:t.default.evidence,isVerified:!0}},a={args:{summary:t.noSummary.summary,evidence:t.noSummary.evidence,isVerified:!1}},O=["Default","NoSummary"];var c,l,o;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    summary: disclosureDetailFixtures.default.summary,
    evidence: disclosureDetailFixtures.default.evidence,
    isVerified: true,
  },
}`,...(o=(l=r.parameters)==null?void 0:l.docs)==null?void 0:o.source}}};var d,u,p;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    summary: disclosureDetailFixtures.noSummary.summary,
    evidence: disclosureDetailFixtures.noSummary.evidence,
    isVerified: false,
  },
}`,...(p=(u=a.parameters)==null?void 0:u.docs)==null?void 0:p.source}}};export{r as Default,a as NoSummary,O as __namedExportsOrder,H as default};

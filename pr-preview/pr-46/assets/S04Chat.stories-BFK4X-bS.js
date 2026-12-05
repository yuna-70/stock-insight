import{j as e}from"./jsx-runtime-D_zvdyIk.js";import"./cn-B7WOaLOm.js";import{P as Y}from"./PageShell-Cjlp5i9R.js";import"./iframe-Ddo5xGYT.js";import{B as Z}from"./index-DBJyF35v.js";import{C as $}from"./index-nqLM-5LJ.js";import{C as ee}from"./index-B6UWBvI9.js";import{C as se}from"./index-C-_u5to5.js";import{C as re}from"./index-CRa0cGep.js";import{C as ae}from"./index-OHnbkEmj.js";import{D as te}from"./index-DJjYShj6.js";import{B as ne}from"./index-Dd4DYPTQ.js";import"./index-0udt0U8b.js";import{C as oe}from"./circle-alert-l_7jbug3.js";import{c as ie}from"./createLucideIcon-XpxXa2BP.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BQx9JSZd.js";import"./chevron-left-BH6niiVa.js";import"./chevron-right-vlsdMDsd.js";import"./index-CSAO8juu.js";import"./index-CAZb0HPk.js";import"./index-Y8mnMVcM.js";import"./index-D94dOimJ.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ce=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],me=ie("clock",ce),de=["삼성전자 요즘 어때?","SK하이닉스 돈 잘 벌어?","배당이 뭐야?"],x={id:"u-samsung",role:"user",content:"삼성전자 요즘 돈 잘 벌어?"},f={id:"a-samsung",role:"assistant",kind:"answered",content:`삼성전자는 10월 29일에 3분기 실적을 발표했어요.

장사해서 남긴 돈인 영업이익이 12조 1,580억원으로, 1년 전보다 32.4% 늘었어요. 매출도 86조 412억원으로 1년 전보다 8.8% 늘었고요.`,sources:[{rceptNo:"20261029800087",corpName:"삼성전자",reportName:"연결재무제표기준영업(잠정)실적(공정공시)",dateLabel:"2026.10.29"}]},le={id:"u-dividend",role:"user",content:"그럼 배당은?"},pe={id:"a-dividend",role:"assistant",kind:"answered",content:`삼성전자는 11월 28일에 보통주 1주당 361원을 분기 배당으로 주기로 했어요.

배당은 회사가 번 돈의 일부를 주주에게 나눠 주는 거예요.`,sources:[{rceptNo:"20261128000194",corpName:"삼성전자",reportName:"현금·현물배당 결정",dateLabel:"2026.11.28"}]},s={empty:[],thinking:[x],answered:[x,f],restored:[x,f,le,pe],clarify:[{id:"u-vague",role:"user",content:"요즘 실적 어때?"},{id:"a-vague",role:"assistant",kind:"clarify",content:"어느 회사가 궁금하세요? 아래에서 골라도 되고, 회사 이름을 직접 적어도 돼요.",suggestions:["삼성전자","SK하이닉스"]}],refused:[{id:"u-buy",role:"user",content:"삼성전자 지금 사도 돼?"},{id:"a-buy",role:"assistant",kind:"refused",content:"사고팔지는 제가 정해 드릴 수 없어요. 대신 판단에 도움이 되는 회사 소식은 찾아 드릴 수 있어요.",suggestions:["삼성전자 최근 실적 알려줘","삼성전자 최근 소식 알려줘"]}],unknownCompany:[{id:"u-hyundai",role:"user",content:"현대차 실적 어때?"},{id:"a-hyundai",role:"assistant",kind:"unknown_company",content:"현대차는 아직 자료를 모으지 않은 회사예요. 지금은 삼성전자와 SK하이닉스에 대해 물어볼 수 있어요.",suggestions:["삼성전자 실적 어때?","SK하이닉스 실적 어때?"]}]};function ue({messages:a,status:r="default",examples:q=[],thinkingLabel:G,onBack:J,onSend:u,onSelectSource:V,onRetry:W}){const X=a.length===0,g=r==="thinking"||r==="rateLimited";return e.jsxs("div",{className:"relative flex h-full flex-col overflow-hidden bg-bg text-ink",children:[e.jsx($,{onBack:J}),e.jsx("div",{className:"no-scrollbar flex-1 overflow-y-auto",children:e.jsxs(Y,{className:"min-h-full space-y-4 py-4",children:[X?e.jsxs("section",{className:"flex flex-col items-center px-2 pt-10 text-center",children:[e.jsx(Z,{size:"xl",className:"h-16 w-16"}),e.jsx("h2",{className:"mt-4 text-title font-bold text-ink",children:"무엇이 궁금하세요?"}),e.jsx("p",{className:"mt-2 max-w-[280px] text-caption text-sub",children:"회사가 직접 낸 공식 발표(공시)를 찾아서 쉬운 말로 알려드려요."}),e.jsx(re,{suggestions:q,onSelect:u,disabled:g,className:"mt-6 justify-center"})]}):e.jsx("ol",{className:"space-y-4","aria-label":"대화 내용",children:a.map(h=>e.jsx("li",{children:e.jsx(se,{message:h,onSelectSource:V,onSelectSuggestion:u,suggestionsDisabled:g})},h.id))}),r==="thinking"&&e.jsx(ae,{label:G}),r==="error"&&e.jsxs("div",{role:"alert",className:"flex items-center gap-3 rounded-lg border border-line bg-card px-3.5 py-3",children:[e.jsx(oe,{className:"h-5 w-5 shrink-0 text-sub","aria-hidden":"true"}),e.jsx("p",{className:"min-w-0 flex-1 text-caption text-sub",children:"답변을 가져오지 못했어요. 잠시 후 다시 시도해 주세요."}),e.jsx(ne,{variant:"secondary",size:"sm",onClick:W,children:"다시 시도"})]}),r==="rateLimited"&&e.jsxs("div",{role:"status",className:"flex items-center gap-3 rounded-lg border border-line bg-warn-soft px-3.5 py-3",children:[e.jsx(me,{className:"h-5 w-5 shrink-0 text-warn","aria-hidden":"true"}),e.jsx("p",{className:"min-w-0 flex-1 text-caption text-ink",children:"질문을 너무 많이 보냈어요. 잠시 후 다시 물어봐 주세요."})]}),e.jsx(te,{})]})}),e.jsx(ee,{onSend:u,disabled:g})]})}const Pe={title:"Screens/S-04 AI 챗봇/Preview",component:ue,parameters:{layout:"centered"},decorators:[a=>e.jsx("div",{className:"h-[844px] w-[390px] overflow-hidden rounded-[28px] border border-line bg-bg shadow-float",children:e.jsx(a,{})})],args:{messages:s.empty,examples:de,status:"default"}},t={},n={args:{messages:s.thinking,status:"thinking",thinkingLabel:"실적 공시 찾는 중이에요"}},o={args:{messages:s.answered}},i={args:{messages:s.restored}},c={args:{messages:s.clarify}},m={args:{messages:s.refused}},d={args:{messages:s.unknownCompany}},l={args:{messages:s.thinking,status:"error"}},p={args:{messages:s.answered,status:"rateLimited"}},Te=["Empty","Thinking","Answered","Restored","Clarify","Refused","UnknownCompany","Error","RateLimited"];var k,y,C;t.parameters={...t.parameters,docs:{...(k=t.parameters)==null?void 0:k.docs,source:{originalSource:"{}",...(C=(y=t.parameters)==null?void 0:y.docs)==null?void 0:C.source}}};var w,b,j;n.parameters={...n.parameters,docs:{...(w=n.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    messages: chatConversationFixtures.thinking,
    status: 'thinking',
    thinkingLabel: '실적 공시 찾는 중이에요',
  },
}`,...(j=(b=n.parameters)==null?void 0:b.docs)==null?void 0:j.source}}};var v,N,S;o.parameters={...o.parameters,docs:{...(v=o.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    messages: chatConversationFixtures.answered,
  },
}`,...(S=(N=o.parameters)==null?void 0:N.docs)==null?void 0:S.source}}};var L,F,E;i.parameters={...i.parameters,docs:{...(L=i.parameters)==null?void 0:L.docs,source:{originalSource:`{
  args: {
    messages: chatConversationFixtures.restored,
  },
}`,...(E=(F=i.parameters)==null?void 0:F.docs)==null?void 0:E.source}}};var R,A,B;c.parameters={...c.parameters,docs:{...(R=c.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    messages: chatConversationFixtures.clarify,
  },
}`,...(B=(A=c.parameters)==null?void 0:A.docs)==null?void 0:B.source}}};var _,K,D;m.parameters={...m.parameters,docs:{...(_=m.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    messages: chatConversationFixtures.refused,
  },
}`,...(D=(K=m.parameters)==null?void 0:K.docs)==null?void 0:D.source}}};var I,P,T;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    messages: chatConversationFixtures.unknownCompany,
  },
}`,...(T=(P=d.parameters)==null?void 0:P.docs)==null?void 0:T.source}}};var z,Q,U;l.parameters={...l.parameters,docs:{...(z=l.parameters)==null?void 0:z.docs,source:{originalSource:`{
  args: {
    messages: chatConversationFixtures.thinking,
    status: 'error',
  },
}`,...(U=(Q=l.parameters)==null?void 0:Q.docs)==null?void 0:U.source}}};var H,M,O;p.parameters={...p.parameters,docs:{...(H=p.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    messages: chatConversationFixtures.answered,
    status: 'rateLimited',
  },
}`,...(O=(M=p.parameters)==null?void 0:M.docs)==null?void 0:O.source}}};export{o as Answered,c as Clarify,t as Empty,l as Error,p as RateLimited,m as Refused,i as Restored,n as Thinking,d as UnknownCompany,Te as __namedExportsOrder,Pe as default};

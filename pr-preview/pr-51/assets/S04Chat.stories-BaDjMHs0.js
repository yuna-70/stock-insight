import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{P as $,M as ee}from"./PageShell-12-eZ5mi.js";import"./cn-B7WOaLOm.js";import{B as se}from"./index-Dd4DYPTQ.js";import"./index-CaBsrP3c.js";import"./iframe-zcYrx5W3.js";import{C as re}from"./index-C3t_0mh5.js";import{C as ae}from"./index-BR_uIY56.js";import{C as ne}from"./index-3ViFQbGj.js";import{C as te}from"./index-CRa0cGep.js";import{C as oe}from"./index-BXaETP0a.js";import{D as ie}from"./index-DJjYShj6.js";import{C as ce}from"./circle-alert-Cil0HVnK.js";import{c as me}from"./createLucideIcon-tJrfzUKL.js";import"./index-BQx9JSZd.js";import"./index-sGEiUg7P.js";import"./index-BLpDkIHA.js";import"./index-CmXUtLqf.js";import"./index-BRFVVIcQ.js";import"./preload-helper-Dp1pzeXC.js";import"./react-CRys0NqU.js";import"./index-BUJDVkGf.js";import"./chevron-left-BL3U54NM.js";import"./index-cNpkPO8c.js";import"./chevron-right-ChQPfZck.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const de=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],le=me("clock",de),pe=["삼성전자 요즘 어때?","SK하이닉스 돈 잘 벌어?","배당이 뭐야?"],x={id:"u-samsung",role:"user",content:"삼성전자 요즘 돈 잘 벌어?"},k={id:"a-samsung",role:"assistant",kind:"answered",content:`삼성전자는 10월 29일에 3분기 실적을 발표했어요.

장사해서 남긴 돈인 영업이익이 12조 1,580억원으로, 1년 전보다 32.4% 늘었어요. 매출도 86조 412억원으로 1년 전보다 8.8% 늘었고요.`,sources:[{rceptNo:"20261029800087",corpName:"삼성전자",reportName:"연결재무제표기준영업(잠정)실적(공정공시)",dateLabel:"2026.10.29"}]},ue={id:"u-dividend",role:"user",content:"그럼 배당은?"},ge={id:"a-dividend",role:"assistant",kind:"answered",content:`삼성전자는 11월 28일에 보통주 1주당 361원을 분기 배당으로 주기로 했어요.

배당은 회사가 번 돈의 일부를 주주에게 나눠 주는 거예요.`,sources:[{rceptNo:"20261128000194",corpName:"삼성전자",reportName:"현금·현물배당 결정",dateLabel:"2026.11.28"}]},xe={id:"u-hynix",role:"user",content:"SK하이닉스는 어때? 요즘 실적 좋았나?"},he={id:"a-hynix",role:"assistant",kind:"answered",content:`SK하이닉스는 12월 3일에 3분기 잠정 실적을 발표했어요.

영업이익이 7조 300억원으로 역대 최대 분기 실적을 기록했어요. AI 서버에 들어가는 HBM3E 메모리 판매가 크게 늘어난 영향이에요.`,sources:[{rceptNo:"20261203000289",corpName:"SK하이닉스",reportName:"영업(잠정)실적(공정공시)",dateLabel:"2026.12.03"}]},s={empty:[],thinking:[x],answered:[x,k],restored:[x,k,ue,ge,xe,he],clarify:[{id:"u-vague",role:"user",content:"요즘 실적 어때?"},{id:"a-vague",role:"assistant",kind:"clarify",content:"어느 회사가 궁금하세요? 아래에서 골라도 되고, 회사 이름을 직접 적어도 돼요.",suggestions:["삼성전자","SK하이닉스"]}],refused:[{id:"u-buy",role:"user",content:"삼성전자 지금 사도 돼?"},{id:"a-buy",role:"assistant",kind:"refused",content:"사고팔지는 제가 정해 드릴 수 없어요. 대신 판단에 도움이 되는 회사 소식은 찾아 드릴 수 있어요.",suggestions:["삼성전자 최근 실적 알려줘","삼성전자 최근 소식 알려줘"]}],unknownCompany:[{id:"u-hyundai",role:"user",content:"현대차 실적 어때?"},{id:"a-hyundai",role:"assistant",kind:"unknown_company",content:"현대차는 아직 자료를 모으지 않은 회사예요. 지금은 삼성전자와 SK하이닉스에 대해 물어볼 수 있어요.",suggestions:["삼성전자 실적 어때?","SK하이닉스 실적 어때?"]}]};function fe({assistantName:p,messages:h,status:r="default",examples:G=[],thinkingLabel:J,onBack:V,onSend:u,onSelectSource:W,onRetry:X}){const Y=h.length===0,g=r==="thinking"||r==="rateLimited",Z=r==="thinking"?"thinking":r==="error"||r==="rateLimited"?"error":"idle";return e.jsxs("div",{className:"relative flex h-full flex-col overflow-hidden bg-bg text-ink",children:[e.jsx("div",{className:"pointer-events-none absolute inset-x-0 top-0 z-30",children:e.jsx(re,{assistantName:p,mood:Z,onBack:V})}),e.jsx("div",{className:"no-scrollbar flex-1 overflow-y-auto",children:e.jsxs($,{className:"min-h-full space-y-4 pt-[calc(var(--safe-area-top)+80px)] pb-24",children:[Y?e.jsxs("section",{className:"flex flex-col items-center px-2 pt-14 text-center",children:[e.jsx("h2",{className:"text-title font-bold text-ink",children:"무엇이 궁금하세요?"}),e.jsx("p",{className:"mt-2 max-w-[280px] text-caption text-sub",children:"회사가 직접 낸 공식 발표(공시)를 찾아서 쉬운 말로 알려드려요."}),e.jsx(te,{suggestions:G,onSelect:u,disabled:g,className:"mt-6 justify-center"})]}):e.jsx("ol",{className:"space-y-4","aria-label":"대화 내용",children:h.map(f=>e.jsx("li",{children:e.jsx(ne,{message:f,onSelectSource:W,onSelectSuggestion:u,suggestionsDisabled:g})},f.id))}),r==="thinking"&&e.jsx(oe,{label:J}),r==="error"&&e.jsxs("div",{role:"alert",className:"flex items-center gap-3 rounded-lg border border-line bg-card px-3.5 py-3",children:[e.jsx(ce,{className:"h-5 w-5 shrink-0 text-sub","aria-hidden":"true"}),e.jsx("p",{className:"min-w-0 flex-1 text-caption text-sub",children:"답변을 가져오지 못했어요. 잠시 후 다시 시도해 주세요."}),e.jsx(se,{variant:"secondary",size:"sm",onClick:X,children:"다시 시도"})]}),r==="rateLimited"&&e.jsxs("div",{role:"status",className:"flex items-center gap-3 rounded-lg border border-line bg-warn-soft px-3.5 py-3",children:[e.jsx(le,{className:"h-5 w-5 shrink-0 text-warn","aria-hidden":"true"}),e.jsx("p",{className:"min-w-0 flex-1 text-caption text-ink",children:"질문을 너무 많이 보냈어요. 잠시 후 다시 물어봐 주세요."})]}),e.jsx(ie,{})]})}),e.jsx("div",{className:"pointer-events-none absolute inset-x-0 bottom-0 z-30",children:e.jsx(ae,{onSend:u,disabled:g})})]})}const Ue={title:"Screens/S-04 AI 챗봇/Preview",component:fe,parameters:{layout:"centered"},decorators:[p=>e.jsx(ee,{children:e.jsx(p,{})})],args:{messages:s.empty,examples:pe,status:"default"}},a={name:"처음 화면"},n={name:"생각 중",args:{messages:s.thinking,status:"thinking",thinkingLabel:"실적 공시 찾는 중이에요"}},t={name:"답변 + 근거",args:{messages:s.answered}},o={name:"복원된 대화",args:{messages:s.restored}},i={name:"되묻기",args:{messages:s.clarify}},c={name:"판단 거절",args:{messages:s.refused}},m={name:"모르는 회사",args:{messages:s.unknownCompany}},d={name:"오류",args:{messages:s.thinking,status:"error"}},l={name:"사용 제한",args:{messages:s.answered,status:"rateLimited"}},Oe=["Empty","Thinking","Answered","Restored","Clarify","Refused","UnknownCompany","Error","RateLimited"];var y,C,v;a.parameters={...a.parameters,docs:{...(y=a.parameters)==null?void 0:y.docs,source:{originalSource:`{
  name: '처음 화면',
}`,...(v=(C=a.parameters)==null?void 0:C.docs)==null?void 0:v.source}}};var b,w,j;n.parameters={...n.parameters,docs:{...(b=n.parameters)==null?void 0:b.docs,source:{originalSource:`{
  name: '생각 중',
  args: {
    messages: chatConversationFixtures.thinking,
    status: 'thinking',
    thinkingLabel: '실적 공시 찾는 중이에요',
  },
}`,...(j=(w=n.parameters)==null?void 0:w.docs)==null?void 0:j.source}}};var N,S,L;t.parameters={...t.parameters,docs:{...(N=t.parameters)==null?void 0:N.docs,source:{originalSource:`{
  name: '답변 + 근거',
  args: {
    messages: chatConversationFixtures.answered,
  },
}`,...(L=(S=t.parameters)==null?void 0:S.docs)==null?void 0:L.source}}};var F,E,A;o.parameters={...o.parameters,docs:{...(F=o.parameters)==null?void 0:F.docs,source:{originalSource:`{
  name: '복원된 대화',
  args: {
    messages: chatConversationFixtures.restored,
  },
}`,...(A=(E=o.parameters)==null?void 0:E.docs)==null?void 0:A.source}}};var K,R,M;i.parameters={...i.parameters,docs:{...(K=i.parameters)==null?void 0:K.docs,source:{originalSource:`{
  name: '되묻기',
  args: {
    messages: chatConversationFixtures.clarify,
  },
}`,...(M=(R=i.parameters)==null?void 0:R.docs)==null?void 0:M.source}}};var _,B,I;c.parameters={...c.parameters,docs:{...(_=c.parameters)==null?void 0:_.docs,source:{originalSource:`{
  name: '판단 거절',
  args: {
    messages: chatConversationFixtures.refused,
  },
}`,...(I=(B=c.parameters)==null?void 0:B.docs)==null?void 0:I.source}}};var P,z,D;m.parameters={...m.parameters,docs:{...(P=m.parameters)==null?void 0:P.docs,source:{originalSource:`{
  name: '모르는 회사',
  args: {
    messages: chatConversationFixtures.unknownCompany,
  },
}`,...(D=(z=m.parameters)==null?void 0:z.docs)==null?void 0:D.source}}};var Q,T,H;d.parameters={...d.parameters,docs:{...(Q=d.parameters)==null?void 0:Q.docs,source:{originalSource:`{
  name: '오류',
  args: {
    messages: chatConversationFixtures.thinking,
    status: 'error',
  },
}`,...(H=(T=d.parameters)==null?void 0:T.docs)==null?void 0:H.source}}};var U,O,q;l.parameters={...l.parameters,docs:{...(U=l.parameters)==null?void 0:U.docs,source:{originalSource:`{
  name: '사용 제한',
  args: {
    messages: chatConversationFixtures.answered,
    status: 'rateLimited',
  },
}`,...(q=(O=l.parameters)==null?void 0:O.docs)==null?void 0:q.source}}};export{t as Answered,i as Clarify,a as Empty,d as Error,l as RateLimited,c as Refused,o as Restored,n as Thinking,m as UnknownCompany,Oe as __namedExportsOrder,Ue as default};

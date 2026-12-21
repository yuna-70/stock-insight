import{j as o}from"./jsx-runtime-D_zvdyIk.js";import{H as S}from"./index-B-Yg9LFP.js";import"./cn-B7WOaLOm.js";import"./index-BUJDVkGf.js";import"./index-BQx9JSZd.js";import"./index-BYr0eTAm.js";import"./circle-alert-Cd3pPFC-.js";import"./createLucideIcon-CT82TOKl.js";import"./iframe-ByDOF_9v.js";import"./preload-helper-Dp1pzeXC.js";import"./rotate-cw-DQAWUb5m.js";import"./arrow-up-right-48B0JAkr.js";const L={title:"UI/Components/HomeAiPromptCard",component:S,parameters:{layout:"centered"},decorators:[N=>o.jsx("div",{className:"w-[360px] bg-bg p-3",children:o.jsx(N,{})})],args:{assistantName:"젤리",prompts:["삼성전자 이번 3분기 실적 어땠어?","SK하이닉스 영업이익이 얼마나 늘었어?","배당 결정 공시는 뭘 봐야 해?"]}},r={name:"기본 상태"},a={name:"닉네임 설정",args:{assistantName:"공시봇"}},e={name:"로딩 상태",args:{status:"loading"}},s={name:"오류 상태",args:{status:"error",onRetry:()=>{}}},P=["Default","WithNickname","Loading","Error"];var t,n,m;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
  name: '기본 상태',
}`,...(m=(n=r.parameters)==null?void 0:n.docs)==null?void 0:m.source}}};var p,i,c;a.parameters={...a.parameters,docs:{...(p=a.parameters)==null?void 0:p.docs,source:{originalSource:`{
  name: '닉네임 설정',
  args: {
    assistantName: '공시봇',
  },
}`,...(c=(i=a.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var d,u,g;e.parameters={...e.parameters,docs:{...(d=e.parameters)==null?void 0:d.docs,source:{originalSource:`{
  name: '로딩 상태',
  args: {
    status: 'loading',
  },
}`,...(g=(u=e.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};var l,x,f;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
  name: '오류 상태',
  args: {
    status: 'error',
    onRetry: () => undefined,
  },
}`,...(f=(x=s.parameters)==null?void 0:x.docs)==null?void 0:f.source}}};export{r as Default,s as Error,e as Loading,a as WithNickname,P as __namedExportsOrder,L as default};

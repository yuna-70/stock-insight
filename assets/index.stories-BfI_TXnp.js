import{j as n}from"./jsx-runtime-D_zvdyIk.js";import{C as l}from"./index-C-_u5to5.js";import"./cn-B7WOaLOm.js";import"./index-DBJyF35v.js";import"./index-BQx9JSZd.js";import"./index-CRa0cGep.js";import"./createLucideIcon-XpxXa2BP.js";import"./iframe-Ddo5xGYT.js";import"./preload-helper-Dp1pzeXC.js";import"./chevron-right-vlsdMDsd.js";const k={title:"UI/Components/ChatMessage",component:l,parameters:{layout:"centered"},decorators:[g=>n.jsx("div",{className:"w-[360px] bg-bg p-4",children:n.jsx(g,{})})]},e={args:{message:{id:"u1",role:"user",content:"삼성전자 요즘 돈 잘 벌어?"}}},s={args:{message:{id:"a1",role:"assistant",kind:"answered",content:`삼성전자는 10월 29일에 3분기 실적을 발표했어요.
장사해서 남긴 돈인 영업이익이 12조 1,580억원으로, 1년 전보다 32.4% 늘었어요.`,sources:[{rceptNo:"20261029800087",corpName:"삼성전자",reportName:"연결재무제표기준영업(잠정)실적(공정공시)",dateLabel:"2026.10.29"}]}}},r={args:{message:{id:"a2",role:"assistant",kind:"clarify",content:"어느 회사가 궁금하세요? 아래에서 골라도 되고, 회사 이름을 직접 적어도 돼요.",suggestions:["삼성전자","SK하이닉스"]}}},U=["UserQuestion","AnswerWithSources","Clarify"];var a,t,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  args: {
    message: {
      id: 'u1',
      role: 'user',
      content: '삼성전자 요즘 돈 잘 벌어?',
    },
  },
}`,...(o=(t=e.parameters)==null?void 0:t.docs)==null?void 0:o.source}}};var c,i,m;s.parameters={...s.parameters,docs:{...(c=s.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    message: {
      id: 'a1',
      role: 'assistant',
      kind: 'answered',
      content:
        '삼성전자는 10월 29일에 3분기 실적을 발표했어요.\\n장사해서 남긴 돈인 영업이익이 12조 1,580억원으로, 1년 전보다 32.4% 늘었어요.',
      sources: [
        {
          rceptNo: '20261029800087',
          corpName: '삼성전자',
          reportName: '연결재무제표기준영업(잠정)실적(공정공시)',
          dateLabel: '2026.10.29',
        },
      ],
    },
  },
}`,...(m=(i=s.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};var p,d,u;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    message: {
      id: 'a2',
      role: 'assistant',
      kind: 'clarify',
      content: '어느 회사가 궁금하세요? 아래에서 골라도 되고, 회사 이름을 직접 적어도 돼요.',
      suggestions: ['삼성전자', 'SK하이닉스'],
    },
  },
}`,...(u=(d=r.parameters)==null?void 0:d.docs)==null?void 0:u.source}}};export{s as AnswerWithSources,r as Clarify,e as UserQuestion,U as __namedExportsOrder,k as default};

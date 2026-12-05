import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{S as s}from"./index-DKtd4qTh.js";import{I as p}from"./inbox-BILYldYR.js";import{C as d}from"./circle-alert-l_7jbug3.js";import"./cn-B7WOaLOm.js";import"./index-Dd4DYPTQ.js";import"./index-BQx9JSZd.js";import"./createLucideIcon-XpxXa2BP.js";import"./iframe-Ddo5xGYT.js";import"./preload-helper-Dp1pzeXC.js";const f={title:"UI/Components/StateView",component:s,parameters:{layout:"centered"}},r={render:()=>e.jsx("div",{className:"w-[360px]",children:e.jsx(s,{icon:e.jsx(p,{className:"h-5 w-5"}),title:"최근 90일 동안 올라온 공시가 없어요",description:"새로운 공시가 올라오면 이곳에 바로 정리해 드릴게요."})})},t={render:()=>e.jsx("div",{className:"w-[360px]",children:e.jsx(s,{icon:e.jsx(d,{className:"h-5 w-5"}),title:"공시를 불러오지 못했어요",description:"잠시 후 다시 시도해 주세요.",actionLabel:"다시 시도"})})},b=["Empty","Error"];var o,a,n;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => (
    <div className="w-[360px]">
      <StateView
        icon={<Inbox className="h-5 w-5" />}
        title="최근 90일 동안 올라온 공시가 없어요"
        description="새로운 공시가 올라오면 이곳에 바로 정리해 드릴게요."
      />
    </div>
  ),
}`,...(n=(a=r.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};var i,c,m;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: () => (
    <div className="w-[360px]">
      <StateView
        icon={<AlertCircle className="h-5 w-5" />}
        title="공시를 불러오지 못했어요"
        description="잠시 후 다시 시도해 주세요."
        actionLabel="다시 시도"
      />
    </div>
  ),
}`,...(m=(c=t.parameters)==null?void 0:c.docs)==null?void 0:m.source}}};export{r as Empty,t as Error,b as __namedExportsOrder,f as default};

import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{r as k}from"./iframe-ByDOF_9v.js";import{c as z}from"./cn-B7WOaLOm.js";import{B as g}from"./index-D0N0Ylgg.js";import{S as G}from"./index-BaQRaoqf.js";import{c as L}from"./createLucideIcon-CT82TOKl.js";import{E as H}from"./external-link-Bt4lrSNu.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BQx9JSZd.js";import"./index-Bn3_ah0F.js";/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const J=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],Q=L("search",J);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Z=L("x",Y);function R(s){const a=s.trim();if(!a)return!1;const r=a.charCodeAt(a.length-1);return r<44032||r>55203?!1:(r-44032)%28!==0}function ee(s){return R(s)?"은":"는"}function te(s){return R(s)?"과":"와"}function se({candidates:s,supportedStocks:a=[],value:r,defaultValue:M="",forceDropdownOpen:x=!1,defaultUnsupportedStock:K=null,placeholder:V="종목명이나 종목코드를 검색해 보세요",onQueryChange:h,onSelectSupported:o,className:B}){const[F,W]=k.useState(M),[$,d]=k.useState(x),[n,S]=k.useState(K),N=r!==void 0?r:F,c=N.trim(),j=t=>{r===void 0&&W(t),S(null),h==null||h(t)},C=c?[...s].filter(t=>t.corpName.toLowerCase().includes(c.toLowerCase())||t.stockCode.includes(c)).sort((t,b)=>Number(b.isSupported)-Number(t.isSupported)).slice(0,5):[],q=!n&&c.length>0&&(x||$),X=t=>{if(t.isSupported){d(!1),S(null),o==null||o(t);return}d(!1),S(t)};return e.jsxs("div",{className:z("relative space-y-2.5",B),children:[e.jsxs("div",{className:"relative flex items-center",children:[e.jsx(Q,{"aria-hidden":"true",className:"pointer-events-none absolute left-3.5 h-4 w-4 text-faint"}),e.jsx("input",{type:"search",value:N,onChange:t=>j(t.target.value),onFocus:()=>d(!0),onBlur:()=>{x||setTimeout(()=>d(!1),120)},placeholder:V,"aria-label":"종목 검색",className:"h-11 w-full rounded-md border border-line bg-soft/70 pr-10 pl-10 text-body text-ink transition-colors placeholder:text-faint focus:border-primary focus:bg-card focus:outline-none [&::-webkit-search-cancel-button]:hidden"}),N.length>0&&e.jsx("button",{type:"button",onClick:()=>j(""),"aria-label":"검색어 지우기",className:"absolute right-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-faint hover:bg-track hover:text-ink",children:e.jsx(Z,{className:"h-4 w-4"})})]}),q&&e.jsx("div",{role:"listbox","aria-label":"종목 검색 결과",className:"overflow-hidden rounded-lg border border-line bg-card shadow-float",children:C.length>0?e.jsx("ul",{className:"divide-y divide-line",children:C.map(t=>e.jsx("li",{children:e.jsxs("button",{type:"button",role:"option","aria-selected":!1,onMouseDown:b=>b.preventDefault(),onClick:()=>X(t),className:"flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors hover:bg-soft/70",children:[e.jsxs("div",{className:"flex min-w-0 items-baseline gap-2",children:[e.jsx("span",{className:"truncate text-body font-semibold text-ink",children:t.corpName}),e.jsx("span",{className:"shrink-0 text-micro font-medium text-faint tabular-nums",children:t.stockCode})]}),!t.isSupported&&e.jsx(g,{variant:"muted",children:"준비 중"})]})},t.stockCode))}):e.jsxs("div",{className:"px-4 py-6 text-center",children:[e.jsxs("p",{className:"text-caption font-medium text-sub",children:["‘",c,"’",te(c)," 맞는 회사가 없어요"]}),e.jsx("p",{className:"mt-1 text-micro text-faint",children:"종목명 또는 6자리 종목코드를 확인해 주세요"})]})}),n&&e.jsxs("div",{className:"space-y-3 rounded-lg border border-line bg-card p-4 shadow-card",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex items-center justify-between gap-2",children:[e.jsxs("p",{className:"text-body font-semibold text-ink",children:[n.corpName,ee(n.corpName)," 아직 준비 중이에요"]}),e.jsx(g,{variant:"muted",children:"준비 중"})]}),e.jsx("p",{className:"text-caption text-sub",children:"지금은 아래 지원 종목의 공시 요약을 먼저 확인할 수 있어요."})]}),a.length>0&&e.jsx(G,{stocks:a,onSelectStock:t=>o==null?void 0:o({...t,isSupported:!0})}),e.jsx("div",{className:"border-t border-line pt-2.5",children:e.jsxs("a",{href:`https://dart.fss.or.kr/dsab007/main.do?textCrpNm=${encodeURIComponent(n.corpName)}`,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1.5 text-caption font-semibold text-ink underline-offset-4 hover:underline",children:["DART에서 ",n.corpName," 원문 공시 찾기",e.jsx(H,{className:"h-3.5 w-3.5 text-faint"})]})})]})]})}const i=[{stockCode:"005930",corpName:"삼성전자",isSupported:!0,avatarLabel:"삼성",avatarColor:"#1b3a8c"},{stockCode:"000660",corpName:"SK하이닉스",isSupported:!0,avatarLabel:"SK",avatarColor:"#a61e34"},{stockCode:"006400",corpName:"삼성SDI",isSupported:!1},{stockCode:"207940",corpName:"삼성바이오로직스",isSupported:!1},{stockCode:"035420",corpName:"NAVER",isSupported:!1},{stockCode:"035720",corpName:"카카오",isSupported:!1}],f=i.filter(s=>s.isSupported),me={title:"UI/Components/StockSearchBar",component:se,parameters:{layout:"centered"},decorators:[s=>e.jsx("div",{className:"w-[360px]",children:e.jsx(s,{})})]},l={args:{candidates:i,supportedStocks:f}},p={args:{candidates:i,supportedStocks:f,defaultValue:"삼성",forceDropdownOpen:!0}},u={args:{candidates:i,supportedStocks:f,defaultValue:"카카오",defaultUnsupportedStock:{stockCode:"035720",corpName:"카카오",isSupported:!1}}},m={args:{candidates:i,supportedStocks:f,defaultValue:"테슬라",forceDropdownOpen:!0}},fe=["Default","WithDropdownResults","UnsupportedInline","NoMatch"];var v,D,w;l.parameters={...l.parameters,docs:{...(v=l.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: {
    candidates: SAMPLE_CANDIDATES,
    supportedStocks: SUPPORTED_STOCKS,
  },
}`,...(w=(D=l.parameters)==null?void 0:D.docs)==null?void 0:w.source}}};var y,E,A;p.parameters={...p.parameters,docs:{...(y=p.parameters)==null?void 0:y.docs,source:{originalSource:`{
  args: {
    candidates: SAMPLE_CANDIDATES,
    supportedStocks: SUPPORTED_STOCKS,
    defaultValue: '삼성',
    forceDropdownOpen: true,
  },
}`,...(A=(E=p.parameters)==null?void 0:E.docs)==null?void 0:A.source}}};var T,_,P;u.parameters={...u.parameters,docs:{...(T=u.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    candidates: SAMPLE_CANDIDATES,
    supportedStocks: SUPPORTED_STOCKS,
    defaultValue: '카카오',
    defaultUnsupportedStock: { stockCode: '035720', corpName: '카카오', isSupported: false },
  },
}`,...(P=(_=u.parameters)==null?void 0:_.docs)==null?void 0:P.source}}};var I,O,U;m.parameters={...m.parameters,docs:{...(I=m.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    candidates: SAMPLE_CANDIDATES,
    supportedStocks: SUPPORTED_STOCKS,
    defaultValue: '테슬라',
    forceDropdownOpen: true,
  },
}`,...(U=(O=m.parameters)==null?void 0:O.docs)==null?void 0:U.source}}};export{l as Default,m as NoMatch,u as UnsupportedInline,p as WithDropdownResults,fe as __namedExportsOrder,me as default};

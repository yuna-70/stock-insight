import{j as c}from"./jsx-runtime-D_zvdyIk.js";import{S as N}from"./index-a4vJBEFJ.js";import"./iframe-Ddo5xGYT.js";import"./preload-helper-Dp1pzeXC.js";import"./cn-B7WOaLOm.js";import"./index-D0N0Ylgg.js";import"./index-BQx9JSZd.js";import"./index-BaQRaoqf.js";import"./index-Bn3_ah0F.js";import"./createLucideIcon-XpxXa2BP.js";import"./external-link-YPQFtiFM.js";const e=[{stockCode:"005930",corpName:"삼성전자",isSupported:!0,avatarLabel:"삼성",avatarColor:"#1b3a8c"},{stockCode:"000660",corpName:"SK하이닉스",isSupported:!0,avatarLabel:"SK",avatarColor:"#a61e34"},{stockCode:"006400",corpName:"삼성SDI",isSupported:!1},{stockCode:"207940",corpName:"삼성바이오로직스",isSupported:!1},{stockCode:"035420",corpName:"NAVER",isSupported:!1},{stockCode:"035720",corpName:"카카오",isSupported:!1}],s=e.filter(p=>p.isSupported),x={title:"UI/Components/StockSearchBar",component:N,parameters:{layout:"centered"},decorators:[p=>c.jsx("div",{className:"w-[360px]",children:c.jsx(p,{})})]},o={args:{candidates:e,supportedStocks:s}},r={args:{candidates:e,supportedStocks:s,defaultValue:"삼성",forceDropdownOpen:!0}},t={args:{candidates:e,supportedStocks:s,defaultValue:"카카오",defaultUnsupportedStock:{stockCode:"035720",corpName:"카카오",isSupported:!1}}},a={args:{candidates:e,supportedStocks:s,defaultValue:"테슬라",forceDropdownOpen:!0}},K=["Default","WithDropdownResults","UnsupportedInline","NoMatch"];var d,n,u;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    candidates: SAMPLE_CANDIDATES,
    supportedStocks: SUPPORTED_STOCKS,
  },
}`,...(u=(n=o.parameters)==null?void 0:n.docs)==null?void 0:u.source}}};var S,i,m;r.parameters={...r.parameters,docs:{...(S=r.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    candidates: SAMPLE_CANDIDATES,
    supportedStocks: SUPPORTED_STOCKS,
    defaultValue: '삼성',
    forceDropdownOpen: true,
  },
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};var l,f,D;t.parameters={...t.parameters,docs:{...(l=t.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    candidates: SAMPLE_CANDIDATES,
    supportedStocks: SUPPORTED_STOCKS,
    defaultValue: '카카오',
    defaultUnsupportedStock: { stockCode: '035720', corpName: '카카오', isSupported: false },
  },
}`,...(D=(f=t.parameters)==null?void 0:f.docs)==null?void 0:D.source}}};var C,k,E;a.parameters={...a.parameters,docs:{...(C=a.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    candidates: SAMPLE_CANDIDATES,
    supportedStocks: SUPPORTED_STOCKS,
    defaultValue: '테슬라',
    forceDropdownOpen: true,
  },
}`,...(E=(k=a.parameters)==null?void 0:k.docs)==null?void 0:E.source}}};export{o as Default,a as NoMatch,t as UnsupportedInline,r as WithDropdownResults,K as __namedExportsOrder,x as default};

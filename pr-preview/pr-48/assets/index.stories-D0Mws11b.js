import{j as r}from"./jsx-runtime-D_zvdyIk.js";import{r as k}from"./iframe-DwQxNkww.js";import{C as v}from"./index-u-9vOBZE.js";import"./preload-helper-Dp1pzeXC.js";import"./react-Jxo1X35i.js";import"./cn-B7WOaLOm.js";import"./index-BUJDVkGf.js";import"./index-BQx9JSZd.js";import"./chevron-left-D62F71QN.js";import"./createLucideIcon-DQmU-g0D.js";import"./index-DCC7QGlE.js";const O={title:"UI/Components/ChatHeader",component:v,parameters:{layout:"centered"},argTypes:{mood:{control:"inline-radio",options:["idle","thinking","error"]}},decorators:[s=>r.jsx("div",{className:"w-[390px] bg-bg py-2",children:r.jsx(s,{})})]},o={},t={args:{mood:"thinking"}},n={name:"Error",args:{mood:"error"}},a={name:"상태 전환 시뮬레이터",render:function(){const[i,C]=k.useState("idle"),j=["idle","thinking","error"];return r.jsxs("div",{className:"space-y-4",children:[r.jsx(v,{mood:i}),r.jsx("div",{className:"flex justify-center gap-2",children:j.map(e=>r.jsx("button",{type:"button",onClick:()=>C(e),className:`cursor-pointer rounded-full px-3 py-1 text-caption font-medium transition-colors ${i===e?"bg-primary text-primary-fg":"border border-line bg-card text-sub hover:bg-soft"}`,children:e},e))})]})}},R=["Default","Thinking","ErrorMood","Interactive"];var d,m,c;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:"{}",...(c=(m=o.parameters)==null?void 0:m.docs)==null?void 0:c.source}}};var p,u,l;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    mood: 'thinking',
  },
}`,...(l=(u=t.parameters)==null?void 0:u.docs)==null?void 0:l.source}}};var g,x,f;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  name: 'Error',
  args: {
    mood: 'error',
  },
}`,...(f=(x=n.parameters)==null?void 0:x.docs)==null?void 0:f.source}}};var h,b,y;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: '상태 전환 시뮬레이터',
  render: function InteractiveChatHeader() {
    const [mood, setMood] = useState<ChatHeaderMood>('idle');
    const moods: ChatHeaderMood[] = ['idle', 'thinking', 'error'];

    return (
      <div className="space-y-4">
        <ChatHeader mood={mood} />
        <div className="flex justify-center gap-2">
          {moods.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setMood(item)}
              className={\`cursor-pointer rounded-full px-3 py-1 text-caption font-medium transition-colors \${
                mood === item
                  ? 'bg-primary text-primary-fg'
                  : 'border border-line bg-card text-sub hover:bg-soft'
              }\`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    );
  },
}`,...(y=(b=a.parameters)==null?void 0:b.docs)==null?void 0:y.source}}};export{o as Default,n as ErrorMood,a as Interactive,t as Thinking,R as __namedExportsOrder,O as default};

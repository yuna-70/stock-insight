import{j as s}from"./jsx-runtime-D_zvdyIk.js";import{u as i,M as r}from"./blocks-TOHEre9C.js";import{S as c}from"./SpecStoryCarousel-BAVFkNxP.js";import{Empty as l,Thinking as t,Answered as h,Restored as x,Clarify as j,Refused as o,UnknownCompany as a,Error as p,RateLimited as m}from"./S04Chat.stories-DzRYyC9F.js";import"./preload-helper-Dp1pzeXC.js";import"./iframe-ByDOF_9v.js";import"./index-706uhWo1.js";import"./index-k2yFj7OF.js";import"./react-DRJXsxE9.js";import"./chevron-left-DG_C1sv0.js";import"./createLucideIcon-CT82TOKl.js";import"./index-RGEwFcCG.js";import"./chevron-right-KKSQfMtH.js";import"./PageShell-12-eZ5mi.js";import"./cn-B7WOaLOm.js";import"./index-Dd4DYPTQ.js";import"./index-BQx9JSZd.js";import"./index-DigX5s7w.js";import"./index-DaNEky7t.js";import"./index-qzPBhaSy.js";import"./index-BQ4HOp2P.js";import"./index-BUJDVkGf.js";import"./index-CQ-i0T_X.js";import"./index-CDKRJzd6.js";import"./index-CRa0cGep.js";import"./index-CecbxsA7.js";import"./index-DJjYShj6.js";import"./circle-alert-Cd3pPFC-.js";function n(d){const e={code:"code",em:"em",h1:"h1",h2:"h2",input:"input",li:"li",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i(),...d.components};return s.jsxs(s.Fragment,{children:[s.jsx(r,{title:"Screens/S-04 AI 챗봇/Spec"}),`
`,s.jsxs(e.h1,{id:"s-04-ai-챗봇-chat",children:["S-04 AI 챗봇 (",s.jsx(e.code,{children:"/chat"}),")"]}),`
`,s.jsx(e.h2,{id:"1-화면-목적--비즈니스-규칙-기획",children:"1. 화면 목적 & 비즈니스 규칙 (기획)"}),`
`,s.jsxs(e.ul,{children:[`
`,s.jsxs(e.li,{children:[s.jsx(e.strong,{children:"목적"}),": 주식 초보가 공시라는 단어를 몰라도 ",s.jsx(e.strong,{children:"쉬운 말로 회사에 대해 묻고"}),", AI가 공시를 대신 찾아 읽어 ",s.jsx(e.strong,{children:"근거와 함께 쉬운 말로"})," 답한다."]}),`
`,s.jsxs(e.li,{children:[s.jsx(e.strong,{children:"진입"}),": 하단 ",s.jsx(e.code,{children:"BottomNav"})," 가운데 브랜드 심볼(귀요미) 버튼. 어느 탭에서 눌러도 ",s.jsx(e.strong,{children:"같은 채팅 페이지 하나"}),"가 열린다.",`
`,s.jsxs(e.ul,{children:[`
`,s.jsxs(e.li,{children:[s.jsx(e.strong,{children:"가운데 젤리 버튼"}),": 보고 있던 화면의 문맥(종목·공시·뉴스)은 넘기지 않는다. 사용자가 회사 이름을 직접 말한다."]}),`
`,s.jsxs(e.li,{children:[s.jsx(e.strong,{children:"공시 상세(S-03) 질문 버튼"}),": 같은 채팅 페이지를 열고, 그 공시의 추천 질문(",s.jsx(e.code,{children:"ai_prompt"}),", 회사 이름 포함)으로 대화를 시작한다. ",s.jsx(e.code,{children:"/ask"}),"에 ",s.jsx(e.code,{children:"rcept_no"}),"를 같이 보내서 젤리가 그 공시를 먼저 보고 답한다."]}),`
`,s.jsx(e.li,{children:"두 입구 모두 대화 기록은 하나로 이어진다. (질문 글자에 회사 이름이 있어서 나중에 기록을 봐도 무슨 질문인지 알 수 있다)"}),`
`]}),`
`]}),`
`,s.jsxs(e.li,{children:[s.jsx(e.strong,{children:"내비게이션"}),":",`
`,s.jsxs(e.ul,{children:[`
`,s.jsxs(e.li,{children:["채팅 페이지에서는 하단 탭을 ",s.jsx(e.strong,{children:"숨긴다"}),". 왼쪽 위 ",s.jsx(e.code,{children:"뒤로 가기"}),"만 둔다."]}),`
`,s.jsxs(e.li,{children:[s.jsx(e.code,{children:"뒤로 가기"}),"는 ",s.jsx(e.strong,{children:"채팅을 열기 전 보던 화면"}),"으로 돌아간다 (브라우저 기록 기준, 기존 내비게이션 정책과 같음)."]}),`
`]}),`
`]}),`
`,s.jsxs(e.li,{children:[s.jsx(e.strong,{children:"대화 기록"}),": 나갔다가 다시 들어와도 대화가 ",s.jsx(e.strong,{children:"남는다"}),". 로그인이 없으므로 브라우저에 저장한다."]}),`
`,s.jsxs(e.li,{children:[s.jsx(e.strong,{children:"답변 원칙 (BE 에이전트 규칙)"}),":",`
`,s.jsxs(e.ul,{children:[`
`,s.jsxs(e.li,{children:["숫자는 LLM이 말하지 않고 ",s.jsx(e.strong,{children:"DB에서 도구로 가져온 값만"}),' 쓴다 ("숫자는 코드, 해석은 LLM").']}),`
`,s.jsxs(e.li,{children:["답에 쓴 공시는 ",s.jsx(e.code,{children:"sources[]"}),"로 ",s.jsx(e.strong,{children:"항상 근거를 붙인다"}),". 근거가 없으면 답하지 않는다."]}),`
`,s.jsxs(e.li,{children:['사고팔기 판단은 하지 않는다. "좋은 소식/나쁜 소식" 대신 ',s.jsx(e.strong,{children:'"늘었어요/줄었어요" 같은 사실 비교만'})," 쓴다."]}),`
`,s.jsx(e.li,{children:"말투는 해요체, 어려운 단어는 쉬운 말로 풀어 쓴다."}),`
`]}),`
`]}),`
`,s.jsxs(e.li,{children:[s.jsxs(e.strong,{children:["답변 종류 (",s.jsx(e.code,{children:"status"}),")"]}),":"]}),`
`]}),`
`,s.jsxs(e.table,{children:[s.jsx(e.thead,{children:s.jsxs(e.tr,{children:[s.jsx(e.th,{children:s.jsx(e.code,{children:"status"})}),s.jsx(e.th,{children:"언제"}),s.jsx(e.th,{children:"화면"})]})}),s.jsxs(e.tbody,{children:[s.jsxs(e.tr,{children:[s.jsx(e.td,{children:s.jsx(e.code,{children:"answered"})}),s.jsx(e.td,{children:"근거 공시를 찾아 답함"}),s.jsxs(e.td,{children:["답변 + ",s.jsx(e.code,{children:"근거 공시 n건"})," 카드"]})]}),s.jsxs(e.tr,{children:[s.jsx(e.td,{children:s.jsx(e.code,{children:"clarify"})}),s.jsx(e.td,{children:"회사·기간이 모호함"}),s.jsx(e.td,{children:"되묻기 + 고를 수 있는 추천 질문 칩"})]}),s.jsxs(e.tr,{children:[s.jsx(e.td,{children:s.jsx(e.code,{children:"refused"})}),s.jsx(e.td,{children:'사고팔기 판단 요청 ("지금 사도 돼?")'}),s.jsx(e.td,{children:"판단 거절 + 대신 볼 수 있는 질문 칩"})]}),s.jsxs(e.tr,{children:[s.jsx(e.td,{children:s.jsx(e.code,{children:"unknown_company"})}),s.jsx(e.td,{children:"자료를 모으지 않은 회사"}),s.jsx(e.td,{children:"지금 물어볼 수 있는 회사 안내 + 질문 칩"})]})]})]}),`
`,s.jsxs(e.ul,{children:[`
`,s.jsxs(e.li,{children:[s.jsx(e.strong,{children:"입력 규칙"}),": 질문은 1~300자. 앞뒤 공백은 지우고 보낸다. 한글 조합 중 ",s.jsx(e.code,{children:"Enter"}),"로는 보내지 않는다. 답변을 기다리는 중에는 입력과 추천 질문을 잠근다."]}),`
`]}),`
`,s.jsx(e.h2,{id:"2-라이브-ui--상태-시뮬레이터-디자인",children:"2. 라이브 UI & 상태 시뮬레이터 (디자인)"}),`
`,s.jsx(c,{cases:[{label:"처음 화면",description:"대화가 없을 때 · 인사 + 예시 질문 (문구 임시)",of:l},{label:"생각 중",description:"답변 대기 · 진행 문구 표시, 입력 잠금",of:t},{label:"답변 + 근거",description:"answered · 근거 공시 카드",of:h},{label:"복원된 대화",description:"다시 들어왔을 때 대화가 남아 있고 이어서 질문",of:x},{label:"되묻기",description:"clarify · 회사가 모호할 때",of:j},{label:"판단 거절",description:"refused · 사고팔기 질문",of:o},{label:"모르는 회사",description:"unknown_company · 자료를 모으지 않은 회사",of:a},{label:"오류",description:"네트워크·서버 오류 · 다시 시도",of:p},{label:"사용 제한",description:"429 · 질문 횟수 제한, 입력 잠금",of:m}]}),`
`,s.jsx(e.h2,{id:"3-ui-영역--api-데이터-매핑-febe-공용-계약",children:"3. UI 영역 ↔ API 데이터 매핑 (FE·BE 공용 계약)"}),`
`,s.jsxs(e.table,{children:[s.jsx(e.thead,{children:s.jsxs(e.tr,{children:[s.jsx(e.th,{children:"UI 영역"}),s.jsx(e.th,{children:"상태"}),s.jsxs(e.th,{children:["API 필드 (",s.jsx(e.code,{children:"POST /ask"}),")"]}),s.jsx(e.th,{children:"Fallback / 비고"})]})}),s.jsxs(e.tbody,{children:[s.jsxs(e.tr,{children:[s.jsx(e.td,{children:"질문 보내기"}),s.jsx(e.td,{children:"제안"}),s.jsxs(e.td,{children:["요청 ",s.jsx(e.code,{children:"question"})]}),s.jsx(e.td,{children:"1~300자, 앞뒤 공백 제거"})]}),s.jsxs(e.tr,{children:[s.jsx(e.td,{children:"이어서 묻기"}),s.jsx(e.td,{children:"제안"}),s.jsxs(e.td,{children:["요청 ",s.jsx(e.code,{children:"history[]"})," (",s.jsx(e.code,{children:"role"}),", ",s.jsx(e.code,{children:"content"}),")"]}),s.jsx(e.td,{children:"최근 몇 개만 보낼지 BE 협의 (비용)"})]}),s.jsxs(e.tr,{children:[s.jsx(e.td,{children:"공시에서 묻기"}),s.jsx(e.td,{children:"제안"}),s.jsxs(e.td,{children:["요청 ",s.jsx(e.code,{children:"rcept_no"})," (선택, 14자리)"]}),s.jsx(e.td,{children:"S-03 질문 버튼에서만 보냄, 가운데 버튼은 안 보냄"})]}),s.jsxs(e.tr,{children:[s.jsx(e.td,{children:"답변 말풍선"}),s.jsx(e.td,{children:"제안"}),s.jsxs(e.td,{children:["응답 ",s.jsx(e.code,{children:"answer"})]}),s.jsxs(e.td,{children:["줄바꿈(",s.jsx(e.code,{children:"\\n"}),") 유지"]})]}),s.jsxs(e.tr,{children:[s.jsx(e.td,{children:"답변 종류"}),s.jsx(e.td,{children:"제안"}),s.jsxs(e.td,{children:["응답 ",s.jsx(e.code,{children:"status"})]}),s.jsx(e.td,{children:"위 1절 표 참고"})]}),s.jsxs(e.tr,{children:[s.jsx(e.td,{children:"근거 공시 카드"}),s.jsx(e.td,{children:"제안"}),s.jsxs(e.td,{children:["응답 ",s.jsx(e.code,{children:"sources[]"})," (",s.jsx(e.code,{children:"rcept_no"}),", ",s.jsx(e.code,{children:"corp_name"}),", ",s.jsx(e.code,{children:"report_nm"}),", ",s.jsx(e.code,{children:"rcept_dt"}),")"]}),s.jsxs(e.td,{children:["빈 배열이면 카드 숨김, 날짜 ",s.jsx(e.code,{children:"YYYY.MM.DD"})]})]}),s.jsxs(e.tr,{children:[s.jsx(e.td,{children:"추천 질문 칩"}),s.jsx(e.td,{children:"제안"}),s.jsxs(e.td,{children:["응답 ",s.jsx(e.code,{children:"suggestions[]"})]}),s.jsx(e.td,{children:"빈 배열이면 숨김, 누르면 그대로 질문으로 전송"})]}),s.jsxs(e.tr,{children:[s.jsx(e.td,{children:"면책 문구"}),s.jsx(e.td,{children:"확정"}),s.jsxs(e.td,{children:["응답 ",s.jsx(e.code,{children:"disclaimer"})]}),s.jsxs(e.td,{children:["기본 문구 ",s.jsx(e.code,{children:"DEFAULT_DISCLAIMER_TEXT"})]})]}),s.jsxs(e.tr,{children:[s.jsx(e.td,{children:"사용 제한 안내"}),s.jsx(e.td,{children:"제안"}),s.jsxs(e.td,{children:["HTTP ",s.jsx(e.code,{children:"429"})]}),s.jsx(e.td,{children:"입력 잠금 + 안내 문구"})]}),s.jsxs(e.tr,{children:[s.jsx(e.td,{children:"오류 안내"}),s.jsx(e.td,{children:"제안"}),s.jsxs(e.td,{children:["네트워크 오류 · HTTP ",s.jsx(e.code,{children:"5xx"})]}),s.jsxs(e.td,{children:[s.jsx(e.code,{children:"다시 시도"})," = 마지막 질문 재전송"]})]}),s.jsxs(e.tr,{children:[s.jsx(e.td,{children:"생각 중 진행 문구"}),s.jsx(e.td,{children:"BE 협의"}),s.jsx(e.td,{children:s.jsx(e.em,{children:"(스트리밍 도입 시 진행 이벤트)"})}),s.jsxs(e.td,{children:["v1은 고정 문구 ",s.jsx(e.code,{children:'"공시 자료 찾는 중이에요"'})]})]})]})]}),`
`,s.jsx(e.h2,{id:"4-엣지케이스--qa-체크리스트",children:"4. 엣지케이스 & QA 체크리스트"}),`
`,s.jsxs(e.ul,{className:"contains-task-list",children:[`
`,s.jsxs(e.li,{className:"task-list-item",children:[s.jsx(e.input,{type:"checkbox",disabled:!0})," ","공시 상세(S-03) 질문 버튼을 누르면 같은 채팅 페이지가 열리고, ",s.jsx(e.code,{children:"ai_prompt"}),"로 대화가 시작되며 ",s.jsx(e.code,{children:"rcept_no"}),"가 같이 전송되는가? (가운데 버튼에서는 ",s.jsx(e.code,{children:"rcept_no"}),"를 보내지 않는가?)"]}),`
`,s.jsxs(e.li,{className:"task-list-item",children:[s.jsx(e.input,{type:"checkbox",disabled:!0})," ","어느 탭에서 귀요미를 눌러도 같은 채팅 페이지가 열리고, 하단 탭이 숨겨지는가?"]}),`
`,s.jsxs(e.li,{className:"task-list-item",children:[s.jsx(e.input,{type:"checkbox",disabled:!0})," ",s.jsx(e.code,{children:"뒤로 가기"}),"가 채팅을 열기 전 보던 화면으로 돌아가는가?"]}),`
`,s.jsxs(e.li,{className:"task-list-item",children:[s.jsx(e.input,{type:"checkbox",disabled:!0})," ","나갔다가 다시 들어왔을 때 이전 대화가 그대로 복원되는가? 브라우저 저장소를 쓸 수 없을 때도 화면이 깨지지 않는가?"]}),`
`,s.jsxs(e.li,{className:"task-list-item",children:[s.jsx(e.input,{type:"checkbox",disabled:!0})," ","한글 입력 중 ",s.jsx(e.code,{children:"Enter"}),"로 마지막 글자가 두 번 전송되지 않는가?"]}),`
`,s.jsxs(e.li,{className:"task-list-item",children:[s.jsx(e.input,{type:"checkbox",disabled:!0})," ","공백만 입력하면 보내기 버튼이 비활성화되는가? 300자를 넘게 입력할 수 없는가?"]}),`
`,s.jsxs(e.li,{className:"task-list-item",children:[s.jsx(e.input,{type:"checkbox",disabled:!0})," ","생각 중·사용 제한 상태에서 입력창과 추천 질문 칩이 잠기는가?"]}),`
`,s.jsxs(e.li,{className:"task-list-item",children:[s.jsx(e.input,{type:"checkbox",disabled:!0})," ",s.jsx(e.code,{children:"sources"}),"·",s.jsx(e.code,{children:"suggestions"}),"가 빈 배열일 때 해당 영역이 숨겨지는가?"]}),`
`,s.jsxs(e.li,{className:"task-list-item",children:[s.jsx(e.input,{type:"checkbox",disabled:!0})," ","근거 공시 카드를 누르면 ",s.jsx(e.code,{children:"onSelectSource(rcept_no)"}),"가 호출되는가? (이동 위치는 미정)"]}),`
`,s.jsxs(e.li,{className:"task-list-item",children:[s.jsx(e.input,{type:"checkbox",disabled:!0})," ",'답변에 사고팔기 권유 표현("사세요", "추천")이 없는가? (BE 평가셋으로 확인)']}),`
`,s.jsxs(e.li,{className:"task-list-item",children:[s.jsx(e.input,{type:"checkbox",disabled:!0})," ","긴 답변·긴 회사 이름이 ",s.jsx(e.code,{children:"320px"})," 화면에서 넘치지 않고 줄바꿈되는가?"]}),`
`]}),`
`,s.jsx(e.h2,{id:"5-아직-정하지-않은-것",children:"5. 아직 정하지 않은 것"}),`
`,s.jsxs(e.ul,{children:[`
`,s.jsx(e.li,{children:"처음 화면 예시 질문 개수와 문구 (지금은 임시)"}),`
`,s.jsx(e.li,{children:"근거 공시 카드를 누르면 어디로 갈지 (우리 공시 상세 S-03 / DART 원문)"}),`
`,s.jsxs(e.li,{children:["대화를 얼마나 남길지 (개수·기간), ",s.jsx(e.code,{children:"새로 시작하기"})," 버튼 여부"]}),`
`,s.jsxs(e.li,{children:["챗봇 이름과 헤더 문구 (지금은 ",s.jsx(e.code,{children:"AI에게 물어보기"}),")"]}),`
`,s.jsx(e.li,{children:"질문 횟수 제한 기준, 스트리밍 도입 여부"}),`
`]})]})}function O(d={}){const{wrapper:e}={...i(),...d.components};return e?s.jsx(e,{...d,children:s.jsx(n,{...d})}):n(d)}export{O as default};

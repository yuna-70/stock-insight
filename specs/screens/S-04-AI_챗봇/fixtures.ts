import type { ChatMessageItem } from '../../ui';

/** 처음 화면 예시 질문 — 문구는 아직 미정 (임시) */
export const chatExamplesFixture: readonly string[] = [
  '삼성전자 요즘 어때?',
  'SK하이닉스 돈 잘 벌어?',
  '배당이 뭐야?',
];

const samsungQuestion: ChatMessageItem = {
  id: 'u-samsung',
  role: 'user',
  content: '삼성전자 요즘 돈 잘 벌어?',
};

const samsungAnswer: ChatMessageItem = {
  id: 'a-samsung',
  role: 'assistant',
  kind: 'answered',
  content:
    '삼성전자는 10월 29일에 3분기 실적을 발표했어요.\n\n장사해서 남긴 돈인 영업이익이 12조 1,580억원으로, 1년 전보다 32.4% 늘었어요. 매출도 86조 412억원으로 1년 전보다 8.8% 늘었고요.',
  sources: [
    {
      rceptNo: '20261029800087',
      corpName: '삼성전자',
      reportName: '연결재무제표기준영업(잠정)실적(공정공시)',
      dateLabel: '2026.10.29',
    },
  ],
};

const dividendQuestion: ChatMessageItem = {
  id: 'u-dividend',
  role: 'user',
  content: '그럼 배당은?',
};

const dividendAnswer: ChatMessageItem = {
  id: 'a-dividend',
  role: 'assistant',
  kind: 'answered',
  content:
    '삼성전자는 11월 28일에 보통주 1주당 361원을 분기 배당으로 주기로 했어요.\n\n배당은 회사가 번 돈의 일부를 주주에게 나눠 주는 거예요.',
  sources: [
    {
      rceptNo: '20261128000194',
      corpName: '삼성전자',
      reportName: '현금·현물배당 결정',
      dateLabel: '2026.11.28',
    },
  ],
};

const hynixQuestion: ChatMessageItem = {
  id: 'u-hynix',
  role: 'user',
  content: 'SK하이닉스는 어때? 요즘 실적 좋았나?',
};

const hynixAnswer: ChatMessageItem = {
  id: 'a-hynix',
  role: 'assistant',
  kind: 'answered',
  content:
    'SK하이닉스는 12월 3일에 3분기 잠정 실적을 발표했어요.\n\n영업이익이 7조 300억원으로 역대 최대 분기 실적을 기록했어요. AI 서버에 들어가는 HBM3E 메모리 판매가 크게 늘어난 영향이에요.',
  sources: [
    {
      rceptNo: '20261203000289',
      corpName: 'SK하이닉스',
      reportName: '영업(잠정)실적(공정공시)',
      dateLabel: '2026.12.03',
    },
  ],
};

export const chatConversationFixtures: Record<
  'empty' | 'thinking' | 'answered' | 'restored' | 'clarify' | 'refused' | 'unknownCompany',
  readonly ChatMessageItem[]
> = {
  empty: [],
  thinking: [samsungQuestion],
  answered: [samsungQuestion, samsungAnswer],
  /** 나갔다가 다시 들어와도 대화가 남아 있고, 이어서 물어본 상태 (스크롤 확인용 3턴) */
  restored: [
    samsungQuestion,
    samsungAnswer,
    dividendQuestion,
    dividendAnswer,
    hynixQuestion,
    hynixAnswer,
  ],
  clarify: [
    { id: 'u-vague', role: 'user', content: '요즘 실적 어때?' },
    {
      id: 'a-vague',
      role: 'assistant',
      kind: 'clarify',
      content: '어느 회사가 궁금하세요? 아래에서 골라도 되고, 회사 이름을 직접 적어도 돼요.',
      suggestions: ['삼성전자', 'SK하이닉스'],
    },
  ],
  refused: [
    { id: 'u-buy', role: 'user', content: '삼성전자 지금 사도 돼?' },
    {
      id: 'a-buy',
      role: 'assistant',
      kind: 'refused',
      content:
        '사고팔지는 제가 정해 드릴 수 없어요. 대신 판단에 도움이 되는 회사 소식은 찾아 드릴 수 있어요.',
      suggestions: ['삼성전자 최근 실적 알려줘', '삼성전자 최근 소식 알려줘'],
    },
  ],
  unknownCompany: [
    { id: 'u-hyundai', role: 'user', content: '현대차 실적 어때?' },
    {
      id: 'a-hyundai',
      role: 'assistant',
      kind: 'unknown_company',
      content:
        '현대차는 아직 자료를 모으지 않은 회사예요. 지금은 삼성전자와 SK하이닉스에 대해 물어볼 수 있어요.',
      suggestions: ['삼성전자 실적 어때?', 'SK하이닉스 실적 어때?'],
    },
  ],
};

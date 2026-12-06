import type { DisclosureCardProps, StockSearchResult, SupportedStockItem } from '../../ui';

export interface HomeDisclosureItem extends Omit<DisclosureCardProps, 'showCompany' | 'onClick'> {
  rceptNo: string;
}

export const supportedStocksFixture: SupportedStockItem[] = [
  {
    stockCode: '000660',
    corpName: 'SK하이닉스',
    avatarLabel: 'SK',
    avatarColor: '#a61e34',
  },
  {
    stockCode: '005930',
    corpName: '삼성전자',
    avatarLabel: '삼성',
    avatarColor: '#1b3a8c',
  },
];

export const searchCandidatesFixture: StockSearchResult[] = [
  ...supportedStocksFixture.map((item) => ({
    ...item,
    isSupported: true,
  })),
  { stockCode: '005380', corpName: '현대차', isSupported: false },
  { stockCode: '006400', corpName: '삼성SDI', isSupported: false },
  { stockCode: '035420', corpName: 'NAVER', isSupported: false },
  { stockCode: '035720', corpName: '카카오', isSupported: false },
  { stockCode: '207940', corpName: '삼성바이오로직스', isSupported: false },
];

export const recentDisclosuresFixture: HomeDisclosureItem[] = [
  {
    rceptNo: '20261204000412',
    corpName: '삼성전자',
    avatarLabel: '삼성',
    avatarColor: '#1b3a8c',
    typeLabel: '실적',
    isCorrection: false,
    title: '연결재무제표기준영업(잠정)실적(공정공시)',
    summaryLine: '3분기 매출과 영업이익이 작년보다 크게 늘었어요',
    highlights: [
      { label: '매출', value: '79.1조 (+17.4%)', tone: 'up' },
      { label: '영업이익', value: '9.2조', tone: 'neutral' },
    ],
    dateLabel: '오늘',
  },
  {
    rceptNo: '20261203000289',
    corpName: 'SK하이닉스',
    avatarLabel: 'SK',
    avatarColor: '#a61e34',
    typeLabel: '실적',
    isCorrection: true,
    title: '영업(잠정)실적(공정공시)',
    summaryLine: 'HBM3E 판매 호조로 역대 최대 분기 영업이익을 냈어요',
    highlights: [
      { label: '영업이익', value: '7조 300억', tone: 'neutral' },
      { label: '기록', value: '역대 최대', tone: 'neutral' },
    ],
    dateLabel: '어제',
  },
  {
    rceptNo: '20261128000194',
    corpName: '삼성전자',
    avatarLabel: '삼성',
    avatarColor: '#1b3a8c',
    typeLabel: '주주환원',
    isCorrection: false,
    title: '현금·현물배당 결정',
    summaryLine: '보통주 1주당 361원씩 분기 배당을 주기로 했어요',
    highlights: [
      { label: '주당 배당', value: '361원', tone: 'neutral' },
      { label: '총 규모', value: '2조 4,521억', tone: 'neutral' },
    ],
    dateLabel: '11.28',
  },
  {
    rceptNo: '20261119000105',
    corpName: 'SK하이닉스',
    avatarLabel: 'SK',
    avatarColor: '#a61e34',
    typeLabel: '회사계획',
    isCorrection: false,
    title: '신규시설투자등',
    summaryLine: '청주 M15X 공장 장비와 인프라에 대규모 투자를 결정했어요',
    highlights: [{ label: '투자 규모', value: '5조 3,000억', tone: 'neutral' }],
    dateLabel: '11.19',
  },
  {
    rceptNo: '20261029000077',
    corpName: '삼성전자',
    avatarLabel: '삼성',
    avatarColor: '#1b3a8c',
    typeLabel: '주주환원',
    isCorrection: false,
    title: '자기주식 취득 결정',
    summaryLine: null,
    dateLabel: '10.29',
  },
];

export const aiPromptsFixture: readonly string[] = [
  '삼성전자 이번 3분기 실적 어땠어?',
  'SK하이닉스 영업이익이 얼마나 늘었어?',
  '배당 결정 공시는 뭘 봐야 해?',
];

export const s01HomeFixtures = {
  lastUpdatedLabel: '12.04 16:10 기준',
  weeklyCount: 2,
  aiPrompts: aiPromptsFixture,
  supportedStocks: supportedStocksFixture,
  searchCandidates: searchCandidatesFixture,
  recentDisclosures: recentDisclosuresFixture,
};

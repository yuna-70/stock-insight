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
    summaryLine:
      '3분기 매출 79조 1,000억원(+17.4%), 영업이익 9조 1,800억원으로 전년 대비 큰 폭 증가',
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
    summaryLine: 'HBM3E 출하 확대 영향으로 영업이익 7조 300억원 기록, 역대 최대 분기 실적 달성',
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
    summaryLine: '보통주 1주당 361원 분기배당 결정, 총 배당금 약 2조 4,521억원 규모',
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
    summaryLine: '청주 M15X 팹 장비 반입 및 인프라 구축에 5조 3,000억원 투자 결정',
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

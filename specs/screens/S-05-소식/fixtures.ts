import type { DisclosureMetricHighlight, DisclosureTypeOption } from '../../ui';

export interface NewsFeedItem {
  rceptNo: string;
  stockCode: string;
  corpName: string;
  avatarLabel: string;
  avatarColor: string;
  typeLabel: Exclude<DisclosureTypeOption, 'all'>;
  isCorrection?: boolean;
  title: string;
  summaryLine?: string | null;
  highlights?: readonly DisclosureMetricHighlight[];
  /** 그룹핑용 날짜 라벨 (예: '오늘', '어제', '11.28') */
  dateGroupLabel: string;
  dateLabel: string;
}

export interface NewsStockFilterOption {
  stockCode: string;
  corpName: string;
}

export const newsStockFiltersFixture: NewsStockFilterOption[] = [
  { stockCode: '005930', corpName: '삼성전자' },
  { stockCode: '000660', corpName: 'SK하이닉스' },
  { stockCode: '035420', corpName: 'NAVER' },
  { stockCode: '035720', corpName: '카카오' },
  { stockCode: '005380', corpName: '현대차' },
];

export const newsFeedItemsFixture: NewsFeedItem[] = [
  {
    rceptNo: '20261204000412',
    stockCode: '005930',
    corpName: '삼성전자',
    avatarLabel: '삼성',
    avatarColor: '#1b3a8c',
    typeLabel: '실적',
    isCorrection: false,
    title: '연결재무제표기준영업(잠정)실적(공정공시)',
    summaryLine: '3분기 매출이 작년보다 17.4% 늘며 분기 최대 실적을 냈어요',
    highlights: [
      { label: '매출', value: '+17.4%', tone: 'up' },
      { label: '영업이익', value: '9조 1,800억', tone: 'neutral' },
    ],
    dateGroupLabel: '오늘',
    dateLabel: '오늘',
  },
  {
    rceptNo: '20261204000210',
    stockCode: '000660',
    corpName: 'SK하이닉스',
    avatarLabel: 'SK',
    avatarColor: '#c81d25',
    typeLabel: '실적',
    isCorrection: true,
    title: '영업(잠정)실적(공정공시)',
    summaryLine: 'HBM 판매 호조로 영업이익 7조 300억원을 기록하며 흑자 전환했어요',
    highlights: [
      { label: '영업이익', value: '7조 300억', tone: 'up' },
      { label: '영업이익률', value: '40%', tone: 'up' },
    ],
    dateGroupLabel: '오늘',
    dateLabel: '오늘',
  },
  {
    rceptNo: '20261203000188',
    stockCode: '035420',
    corpName: 'NAVER',
    avatarLabel: 'NV',
    avatarColor: '#03a94d',
    typeLabel: '주주환원',
    isCorrection: false,
    title: '주식소각 결정',
    summaryLine: '주주가치를 높이기 위해 자사주 4,000억원 규모를 소각하기로 했어요',
    highlights: [{ label: '소각규모', value: '4,000억원', tone: 'up' }],
    dateGroupLabel: '어제',
    dateLabel: '어제',
  },
  {
    rceptNo: '20261128000095',
    stockCode: '035720',
    corpName: '카카오',
    avatarLabel: '카카',
    avatarColor: '#b58900',
    typeLabel: '실적',
    isCorrection: false,
    title: '분기보고서 (2026.09)',
    summaryLine: null,
    dateGroupLabel: '11.28',
    dateLabel: '11.28',
  },
  {
    rceptNo: '20261125000044',
    stockCode: '005380',
    corpName: '현대차',
    avatarLabel: '현대',
    avatarColor: '#002c5f',
    typeLabel: '회사계획',
    isCorrection: false,
    title: '신규시설투자등',
    summaryLine: '북미 전기차 전용 공장에 5.3조원을 투자해 생산을 확대할 계획이에요',
    highlights: [{ label: '투자규모', value: '5.3조원', tone: 'neutral' }],
    dateGroupLabel: '11.25',
    dateLabel: '11.25',
  },
];

export const s05NewsFixtures = {
  stocks: newsStockFiltersFixture,
  items: newsFeedItemsFixture,
};

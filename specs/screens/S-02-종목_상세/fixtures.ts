import type { DisclosureMetricHighlight, DisclosureTypeOption } from '../../ui';

export interface StockDisclosureItem {
  rceptNo: string;
  typeLabel: Exclude<DisclosureTypeOption, 'all'>;
  isCorrection?: boolean;
  title: string;
  summaryLine?: string | null;
  highlights?: readonly DisclosureMetricHighlight[];
  /** ROW 우측 날짜 표기 (예: '오늘', '11.28', 전년도 '25.10.15') */
  dateLabel: string;
}

export interface StockNewsItem {
  id: string;
  source: string;
  /** 타임라인 날짜 그룹 라벨 (예: '오늘', '어제', '12.02') */
  dateGroupLabel: string;
  /** 발행 시각 라벨 (예: '2시간 전', '오후 3:20') */
  publishedLabel: string;
  title: string;
  summaryLine?: string;
  url: string;
}

export interface StockEarningsSnapshot {
  /** 실적 기간 라벨 (예: '2026 3분기 잠정 실적') */
  periodLabel: string;
  /** 공시 기준일 라벨 (예: '12.04 기준') */
  asOfLabel: string;
  /** 탭 시 이동할 실적 공시 접수번호 */
  rceptNo?: string;
  revenue: string;
  revenueYoy?: string;
  revenueTone?: 'up' | 'down' | 'neutral';
  operatingProfit: string;
  operatingProfitYoy?: string;
  operatingProfitTone?: 'up' | 'down' | 'neutral';
}

export interface StockNextEarningsSchedule {
  /** 예정 실적 라벨 (예: '2026 4분기 잠정 실적 예정') */
  label: string;
  /** 예정 날짜 라벨 (예: '1월 8일') */
  dateLabel: string;
  /** 디데이 라벨 (예: 'D-33', '오늘') */
  dDayLabel: string;
}

export const samsungStockMeta = {
  stockCode: '005930',
  corpName: '삼성전자',
  avatarLabel: '삼성',
  avatarColor: '#1b3a8c',
};

export const samsungEarningsSnapshot: StockEarningsSnapshot = {
  periodLabel: '2026 3분기 실적',
  asOfLabel: '11.14 기준',
  rceptNo: '20261204000412',
  revenue: '79.1조',
  revenueYoy: '작년 대비 +17.4%',
  revenueTone: 'up',
  operatingProfit: '9.2조',
  operatingProfitYoy: '작년 대비 +277.4%',
  operatingProfitTone: 'up',
};

export const samsungNextEarningsSchedule: StockNextEarningsSchedule = {
  label: '4분기 잠정 실적 예정',
  dateLabel: '1월 8일',
  dDayLabel: 'D-33',
};

export const stockDisclosuresFixture: StockDisclosureItem[] = [
  {
    rceptNo: '20261204000412',
    typeLabel: '실적',
    isCorrection: false,
    title: '연결재무제표기준영업(잠정)실적(공정공시)',
    summaryLine: '3분기 매출이 작년보다 17.4% 늘며 분기 최대 실적을 냈어요',
    highlights: [
      { label: '매출', value: '+17.4%', tone: 'up' },
      { label: '영업이익', value: '9조 1,800억', tone: 'neutral' },
    ],
    dateLabel: '오늘',
  },
  {
    rceptNo: '20261204000210',
    typeLabel: '회사계획',
    isCorrection: true,
    title: '단일판매·공급계약 체결',
    summaryLine: '차세대 파운드리 공정 공급계약 금액을 2조 1,400억원으로 정정했어요',
    highlights: [{ label: '계약규모', value: '2조 1,400억', tone: 'neutral' }],
    dateLabel: '오늘',
  },
  {
    rceptNo: '20261128000194',
    typeLabel: '주주환원',
    isCorrection: false,
    title: '현금·현물배당 결정',
    summaryLine: '보통주 1주당 361원씩 총 2조 4,521억원 분기배당을 결정했어요',
    highlights: [
      { label: '분기배당', value: '주당 361원', tone: 'neutral' },
      { label: '총액', value: '2조 4,521억', tone: 'neutral' },
    ],
    dateLabel: '11.28',
  },
  {
    rceptNo: '20261029000077',
    typeLabel: '주주환원',
    isCorrection: false,
    title: '자기주식 취득 결정',
    summaryLine: null,
    dateLabel: '10.29',
  },
  {
    rceptNo: '20261015000051',
    typeLabel: '실적',
    isCorrection: false,
    title: '분기보고서 (2026.09)',
    summaryLine: '메모리 수익성 회복과 플래그십 스마트폰 호조로 영업이익률 11.6%를 기록했어요',
    highlights: [{ label: '영업이익률', value: '11.6%', tone: 'neutral' }],
    dateLabel: '10.15',
  },
];

export const stockNewsFixture: StockNewsItem[] = [
  {
    id: 'news-001',
    source: '한국경제',
    dateGroupLabel: '오늘',
    publishedLabel: '2시간 전',
    title: '삼성전자, HBM3E 12단 양산 확대…AI 서버 메모리 공급 본격화',
    summaryLine: '글로벌 빅테크향 고대역폭메모리 출하가 4분기부터 본격 반영될 전망이에요.',
    url: 'https://example.com/news/1',
  },
  {
    id: 'news-002',
    source: '매일경제',
    dateGroupLabel: '오늘',
    publishedLabel: '5시간 전',
    title: '삼성전자 3분기 분기배당 주당 361원 확정, 주주환원 기조 유지',
    summaryLine: '기존 분기배당 수준을 유지하며 연간 9.8조원 규모 배당 정책을 이어가요.',
    url: 'https://example.com/news/2',
  },
  {
    id: 'news-003',
    source: '서울경제',
    dateGroupLabel: '어제',
    publishedLabel: '오후 4:15',
    title: '파운드리 2나노 공정 수율 개선…대형 고객사 추가 수주 기대',
    summaryLine: '선단 공정 수율이 안정화되면서 내년 파운드리 적자 폭 축소가 예상돼요.',
    url: 'https://example.com/news/3',
  },
  {
    id: 'news-004',
    source: '연합인포맥스',
    dateGroupLabel: '어제',
    publishedLabel: '오전 10:40',
    title: '삼성전자 스마트폰 신제품 글로벌 사전예약 전작 대비 12% 증가',
    summaryLine: '프리미엄 라인업 비중이 확대되며 모바일 부문 수익성 방어에 기여할 전망이에요.',
    url: 'https://example.com/news/4',
  },
];

export const s02StockDetailFixtures = {
  stock: samsungStockMeta,
  latestEarnings: samsungEarningsSnapshot,
  aiSummary:
    '3분기 역대 최대 매출과 HBM3E 출하 확대가 이어지며 실적 모멘텀이 강해요. 분기배당 361원 기조도 그대로 유지됐어요.',
  nextEarnings: samsungNextEarningsSchedule,
  aiPrompt: '요즘 삼성전자 어때?',
  disclosures: stockDisclosuresFixture,
  news: stockNewsFixture,
};

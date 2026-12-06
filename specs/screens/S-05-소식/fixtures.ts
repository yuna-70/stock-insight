import type { DisclosureMetricHighlight, DisclosureTypeOption } from '../../ui';

export type NewsFeedKind = 'disclosure' | 'news';

export interface DisclosureFeedItem {
  kind: 'disclosure';
  id: string;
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
  dateLabel: string;
}

export interface RelatedStockTag {
  stockCode: string;
  corpName: string;
  avatarLabel: string;
  avatarColor: string;
}

export interface ArticleFeedItem {
  kind: 'news';
  id: string;
  /** 관련 종목 목록 (0개: 시장/업종 뉴스, 1개: 단일 종목, 2개+: 겹친 로고 + '외 N개') */
  relatedStocks: readonly RelatedStockTag[];
  /** 언론사 출처 (예: '한국경제') */
  source: string;
  title: string;
  summaryLine?: string | null;
  url: string;
  dateLabel: string;
}

export type NewsFeedItem = DisclosureFeedItem | ArticleFeedItem;

export const newsFeedItemsFixture: NewsFeedItem[] = [
  {
    kind: 'disclosure',
    id: '20261204000412',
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
    dateLabel: '오늘',
  },
  {
    kind: 'news',
    id: 'news-20261204-1',
    relatedStocks: [
      {
        stockCode: '005930',
        corpName: '삼성전자',
        avatarLabel: '삼성',
        avatarColor: '#1b3a8c',
      },
      {
        stockCode: '000660',
        corpName: 'SK하이닉스',
        avatarLabel: 'SK',
        avatarColor: '#c81d25',
      },
    ],
    source: '한국경제',
    title: 'AI 반도체 HBM4 공급 경쟁 격화…차세대 양산 라인 증설 속도전',
    summaryLine:
      '국내 메모리 양사가 고대역폭메모리 생산 비중을 확대하며 글로벌 고객사 대응력을 높여요.',
    url: 'https://www.hankyung.com/',
    dateLabel: '2시간 전',
  },
  {
    kind: 'disclosure',
    id: '20261204000210',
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
      { label: '영업이익', value: '7조 300억', tone: 'neutral' },
      { label: '영업이익률', value: '40%', tone: 'neutral' },
    ],
    dateLabel: '오늘',
  },
  {
    kind: 'disclosure',
    id: '20261203000188',
    rceptNo: '20261203000188',
    stockCode: '035420',
    corpName: 'NAVER',
    avatarLabel: 'NV',
    avatarColor: '#03a94d',
    typeLabel: '주주환원',
    isCorrection: false,
    title: '주식소각 결정',
    summaryLine: '주주가치를 높이기 위해 자사주 4,000억원 규모를 소각하기로 했어요',
    highlights: [{ label: '소각규모', value: '4,000억원', tone: 'neutral' }],
    dateLabel: '어제',
  },
  {
    kind: 'news',
    id: 'news-20261203-1',
    relatedStocks: [
      {
        stockCode: '005380',
        corpName: '현대차',
        avatarLabel: '현대',
        avatarColor: '#002c5f',
      },
    ],
    source: '매일경제',
    title: '현대차, 북미 하이브리드·전기차 혼류 생산 확대…관세 리스크 선제 대응',
    summaryLine: '조지아 신공장 가동률을 앞당겨 북미 시장 판매 믹스를 유연하게 조정할 계획이에요.',
    url: 'https://www.mk.co.kr/',
    dateLabel: '어제',
  },
  {
    kind: 'disclosure',
    id: '20261128000095',
    rceptNo: '20261128000095',
    stockCode: '035720',
    corpName: '카카오',
    avatarLabel: '카카',
    avatarColor: '#b58900',
    typeLabel: '실적',
    isCorrection: false,
    title: '분기보고서 (2026.09)',
    summaryLine: null,
    dateLabel: '11.28',
  },
];

export const s05NewsFixtures = {
  items: newsFeedItemsFixture,
};

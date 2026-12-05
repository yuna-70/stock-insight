import type { DisclosureTypeOption } from '../../ui';

export interface StockDisclosureItem {
  rceptNo: string;
  typeLabel: Exclude<DisclosureTypeOption, 'all'>;
  isCorrection?: boolean;
  title: string;
  summaryLine?: string | null;
  /** 그룹핑용 날짜 라벨 (예: '오늘', '11.28', '10.29', '25.10.15') */
  dateGroupLabel: string;
  /** 카드 우측 시간/날짜 보조 표기 */
  dateLabel: string;
}

export const samsungStockMeta = {
  stockCode: '005930',
  corpName: '삼성전자',
  avatarLabel: '삼성',
  avatarColor: '#1b3a8c',
};

export const stockDisclosuresFixture: StockDisclosureItem[] = [
  {
    rceptNo: '20261204000412',
    typeLabel: '실적',
    isCorrection: false,
    title: '연결재무제표기준영업(잠정)실적(공정공시)',
    summaryLine:
      '3분기 매출 79조 1,000억원(+17.4%), 영업이익 9조 1,800억원으로 전년 대비 큰 폭 증가',
    dateGroupLabel: '오늘',
    dateLabel: '12.04',
  },
  {
    rceptNo: '20261204000210',
    typeLabel: '회사계획',
    isCorrection: true,
    title: '단일판매·공급계약 체결',
    summaryLine: '차세대 파운드리 공정 공급계약 금액 정정 반영, 총 계약 규모 2조 1,400억원',
    dateGroupLabel: '오늘',
    dateLabel: '12.04',
  },
  {
    rceptNo: '20261128000194',
    typeLabel: '주주환원',
    isCorrection: false,
    title: '현금·현물배당 결정',
    summaryLine: '보통주 1주당 361원 분기배당 결정, 총 배당금 약 2조 4,521억원 규모',
    dateGroupLabel: '11.28',
    dateLabel: '11.28',
  },
  {
    rceptNo: '20261029000077',
    typeLabel: '주주환원',
    isCorrection: false,
    title: '자기주식 취득 결정',
    summaryLine: null,
    dateGroupLabel: '10.29',
    dateLabel: '10.29',
  },
  {
    rceptNo: '20261015000051',
    typeLabel: '실적',
    isCorrection: false,
    title: '분기보고서 (2026.09)',
    summaryLine: 'DS 부문 메모리 수익성 회복과 MX 플래그십 판매 호조로 영업이익률 11.6% 기록',
    dateGroupLabel: '10.15',
    dateLabel: '10.15',
  },
];

export const s02StockListFixtures = {
  stock: samsungStockMeta,
  disclosures: stockDisclosuresFixture,
};

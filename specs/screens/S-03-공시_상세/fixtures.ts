import type { DisclosureDetail, SummaryInfo } from '../../api';
import type { FinancialNumberRow } from '../../ui';

export type S03DisplayDisclosureType = '실적' | '회사계획' | '주주환원' | '기타';

export interface S03KeyMetric {
  label: string;
  value: string;
  subLabel?: string;
}

export interface S03KeyFact {
  label: string;
  value: string;
}

export interface S03DetailFixture extends Omit<
  DisclosureDetail,
  | 'type'
  | 'is_correction'
  | 'ai_prompt'
  | 'numbers'
  | 'summary'
  | 'evidence'
  | 'summary_info'
  | 'headline'
> {
  type: S03DisplayDisclosureType;
  stock_code: string;
  avatar_label: string;
  avatar_color: string;
  headline: string | null;
  is_correction?: boolean;
  numbers: FinancialNumberRow[];
  summary: string | null;
  evidence: string[];
  summary_info: SummaryInfo | null;
  /** 비실적 공시(주주환원·회사계획 등) 핵심 숫자 2열 KPI */
  key_metrics?: S03KeyMetric[];
  /** 비실적 공시 핵심 일정·조건 Key-Value 목록 */
  key_facts?: S03KeyFact[];
  /** 공시별 추천 질문 */
  ai_prompt?: string;
}

export const disclosureDetailFixtures: Record<
  'default' | 'dividend' | 'noSummary' | 'noNumbersEarnings',
  S03DetailFixture
> = {
  default: {
    rcept_no: '20261029800087',
    rcept_dt: '2026-10-29',
    report_nm: '연결재무제표기준영업(잠정)실적(공정공시)',
    type: '실적',
    corp_name: '삼성전자',
    stock_code: '005930',
    avatar_label: '삼성',
    avatar_color: '#1b3a8c',
    dart_url: 'https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261029800087',
    headline: '3분기 영업이익 12조 1,580억원, 작년보다 32.4% 증가',
    numbers: [
      {
        item: '매출액',
        scope: '당해실적',
        unit: '억원',
        current: 860412,
        previous: 740683,
        previous_change_pct: 16.2,
        year_ago: 790987,
        year_ago_change_pct: 8.8,
      },
      {
        item: '영업이익',
        scope: '당해실적',
        unit: '억원',
        current: 121580,
        previous: 104439,
        previous_change_pct: 16.4,
        year_ago: 91834,
        year_ago_change_pct: 32.4,
      },
      {
        item: '법인세차감전이익',
        scope: '당해실적',
        unit: '억원',
        current: 118420,
        previous: 101200,
        previous_change_pct: 17.0,
        year_ago: 95100,
        year_ago_change_pct: 24.5,
      },
      {
        item: '당기순이익',
        scope: '당해실적',
        unit: '억원',
        current: 89200,
        previous: 92400,
        previous_change_pct: -3.5,
        year_ago: 94100,
        year_ago_change_pct: -5.2,
      },
      {
        item: '매출액',
        scope: '누계실적',
        unit: '억원',
        current: 2341500,
        previous: null,
        previous_change_pct: null,
        year_ago: 2152300,
        year_ago_change_pct: 8.8,
      },
      {
        item: '영업이익',
        scope: '누계실적',
        unit: '억원',
        current: 298400,
        previous: null,
        previous_change_pct: null,
        year_ago: 231900,
        year_ago_change_pct: 28.7,
      },
    ],
    summary:
      '3분기 매출액은 86조 412억원으로 작년보다 8.8% 늘었고, 영업이익은 12조 1,580억원으로 32.4% 증가했습니다. 직전 분기 대비로도 매출과 영업이익 모두 두 자릿수 성장세를 이어갔습니다.',
    evidence: [
      '매출액: 당기 860,412억원 / 전년동기 790,987억원 (+8.8%)',
      '영업이익: 당기 121,580억원 / 전년동기 91,834억원 (+32.4%)',
    ],
    summary_info: {
      model: 'claude-sonnet',
      prompt_version: 'v2',
      created_at: '2026-10-29T18:20:00+09:00',
    },
    disclaimer: '투자 권유가 아니며, 판단의 근거는 원문 공시를 확인하세요.',
  },
  dividend: {
    rcept_no: '20261128000194',
    rcept_dt: '2026-11-28',
    report_nm: '현금ㆍ현물배당 결정',
    type: '주주환원',
    corp_name: '삼성전자',
    stock_code: '005930',
    avatar_label: '삼성',
    avatar_color: '#1b3a8c',
    dart_url: 'https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261128000194',
    headline: '보통주 1주당 361원, 총 2조 4,521억원 분기배당 결정',
    numbers: [],
    key_metrics: [
      { label: '1주당 배당금', value: '361원', subLabel: '보통주 기준' },
      { label: '배당 총액', value: '2조 4,521억원', subLabel: '분기 현금배당' },
    ],
    key_facts: [
      { label: '배당 기준일', value: '2026.09.30' },
      { label: '시가배당률', value: '0.6%' },
      { label: '지급 예정일', value: '2026.12.18' },
      { label: '배당 종류', value: '분기 현금배당' },
    ],
    ai_prompt: '이번 배당 나도 받을 수 있어?',
    summary:
      '삼성전자가 3분기 분기배당으로 보통주 1주당 361원을 현금 지급하기로 결정했어요. 기존 주주환원 정책에 맞춘 연간 9.8조원 규모의 정기 배당 기조가 그대로 유지되고 있어요.',
    evidence: [],
    summary_info: {
      model: 'claude-sonnet',
      prompt_version: 'v2',
      created_at: '2026-11-28T16:12:00+09:00',
    },
    disclaimer: '투자 권유가 아니며, 판단의 근거는 원문 공시를 확인하세요.',
  },
  noSummary: {
    rcept_no: '20261028800012',
    rcept_dt: '2026-10-28',
    report_nm: '신규시설투자등',
    type: '회사계획',
    corp_name: 'SK하이닉스',
    stock_code: '000660',
    avatar_label: 'SK',
    avatar_color: '#a61e34',
    dart_url: 'https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261028800012',
    headline: null,
    numbers: [],
    summary: null,
    evidence: [],
    summary_info: null,
    disclaimer: '투자 권유가 아니며, 판단의 근거는 원문 공시를 확인하세요.',
  },
  noNumbersEarnings: {
    rcept_no: '20261020800031',
    rcept_dt: '2026-10-20',
    report_nm: '매출액또는손익구조30%(대규모법인은15%)이상변동',
    type: '실적',
    corp_name: '삼성전자',
    stock_code: '005930',
    avatar_label: '삼성',
    avatar_color: '#1b3a8c',
    dart_url: 'https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261020800031',
    headline: '메모리 업황 개선으로 연간 손익 구조 큰 폭 개선',
    numbers: [],
    summary:
      '작년 대비 매출액 및 영업이익 변동 폭이 공시 기준을 초과하여 공시됐습니다. 세부 재무 수치는 DART 원문에서 직접 확인할 수 있습니다.',
    evidence: ['매출액 또는 손익구조 변동 주요 원인: 반도체 부문 수익성 회복'],
    summary_info: {
      model: 'claude-sonnet',
      prompt_version: 'v2',
      created_at: '2026-10-20T17:05:00+09:00',
    },
    disclaimer: '투자 권유가 아니며, 판단의 근거는 원문 공시를 확인하세요.',
  },
};

import type { DisclosureDetail } from '../../api';

export const disclosureDetailFixtures: Record<'default' | 'noSummary', DisclosureDetail> = {
  default: {
    rcept_no: '20261029800087',
    rcept_dt: '2026-10-29',
    report_nm: '연결재무제표기준영업(잠정)실적(공정공시)',
    type: '실적',
    corp_name: '삼성전자',
    dart_url: 'https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261029800087',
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
    ],
    summary:
      '3분기 매출액은 860,412억원으로 1년 전보다 8.8% 늘었고, 영업이익은 121,580억원으로 32.4% 증가했습니다.',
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
  noSummary: {
    rcept_no: '20261028800012',
    rcept_dt: '2026-10-28',
    report_nm: '신규시설투자등',
    type: '회사계획',
    corp_name: 'SK하이닉스',
    dart_url: 'https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261028800012',
    numbers: [],
    summary: null,
    evidence: [],
    summary_info: null,
    disclaimer: '투자 권유가 아니며, 판단의 근거는 원문 공시를 확인하세요.',
  },
};

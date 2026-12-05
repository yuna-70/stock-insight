export type DisclosurePeriodOption = '1m' | '3m' | '6m' | '1y';

export const DISCLOSURE_PERIOD_OPTIONS: readonly {
  value: DisclosurePeriodOption;
  label: string;
  description: string;
}[] = [
  { value: '1m', label: '최근 1개월', description: '지난 30일 이내 공시' },
  { value: '3m', label: '최근 3개월', description: '기본 조회 기간' },
  { value: '6m', label: '최근 6개월', description: '반년간 주요 공시' },
  { value: '1y', label: '최근 1년', description: '지난 1년 전체 공시' },
];

export function getPeriodLabel(period: DisclosurePeriodOption): string {
  return DISCLOSURE_PERIOD_OPTIONS.find((item) => item.value === period)?.label ?? '최근 3개월';
}

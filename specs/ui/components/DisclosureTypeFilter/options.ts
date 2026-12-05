export type DisclosureTypeOption = 'all' | '실적' | '회사계획' | '주주환원';

export const DISCLOSURE_TYPE_OPTIONS: readonly { value: DisclosureTypeOption; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: '실적', label: '실적' },
  { value: '회사계획', label: '회사계획' },
  { value: '주주환원', label: '주주환원' },
];

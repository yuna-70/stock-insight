export interface CompanyAvatarMeta {
  avatarLabel: string;
  avatarColor?: string;
}

const KNOWN_COMPANY_META: Readonly<Record<string, CompanyAvatarMeta>> = {
  '005930': {
    avatarLabel: '삼성',
    avatarColor: '#1b3a8c',
  },
  '000660': {
    avatarLabel: 'SK',
    avatarColor: '#a61e34',
  },
};

export function getCompanyAvatarMeta(stockCode: string, corpName: string): CompanyAvatarMeta {
  const known = KNOWN_COMPANY_META[stockCode];
  if (known) return known;

  const trimmed = corpName.trim();
  return {
    avatarLabel: trimmed ? trimmed.slice(0, 2) : '종목',
    avatarColor: undefined,
  };
}

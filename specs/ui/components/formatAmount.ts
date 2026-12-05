/**
 * 억원 단위 숫자를 카드/본문용 한글 금액으로 포맷한다.
 * - 1조(10,000억원) 이상: 조·억 분리 (예: 860412 → "86조 412억원")
 * - 1조 미만: 억원 (예: 9180 → "9,180억원")
 * - 소수점 .0은 제거한다.
 */
export function formatKoreanWonFromEok(amountInEok: number | null | undefined): string {
  if (amountInEok === null || amountInEok === undefined || Number.isNaN(amountInEok)) {
    return '-';
  }

  const isNegative = amountInEok < 0;
  const abs = Math.abs(amountInEok);
  const rounded = Number.isInteger(abs) ? abs : Number(abs.toFixed(1));
  const prefix = isNegative ? '-' : '';

  if (rounded >= 10000) {
    const jo = Math.floor(rounded / 10000);
    const eok = Number((rounded - jo * 10000).toFixed(1));
    if (eok === 0) {
      return `${prefix}${jo.toLocaleString('ko-KR')}조원`;
    }
    return `${prefix}${jo.toLocaleString('ko-KR')}조 ${eok.toLocaleString('ko-KR')}억원`;
  }

  return `${prefix}${rounded.toLocaleString('ko-KR')}억원`;
}

/**
 * 표 전용 억원 단위 숫자 포맷 (천 단위 콤마, .0 제거, null → "-")
 */
export function formatTableNumber(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return '-';
  }
  const normalized = Number.isInteger(value) ? value : Number(value.toFixed(1));
  return normalized.toLocaleString('ko-KR');
}

/**
 * 증감률(%) 포맷: ▲/▼ 기호 포함, .0 제거, null → "-"
 */
export function formatChangePct(pct: number | null | undefined): {
  text: string;
  direction: 'up' | 'down' | 'flat';
} {
  if (pct === null || pct === undefined || Number.isNaN(pct)) {
    return { text: '-', direction: 'flat' };
  }
  const abs = Number(Math.abs(pct).toFixed(1));
  const numStr = Number.isInteger(abs) ? String(abs) : abs.toFixed(1);
  if (pct > 0) {
    return { text: `▲ ${numStr}%`, direction: 'up' };
  }
  if (pct < 0) {
    return { text: `▼ ${numStr}%`, direction: 'down' };
  }
  return { text: '0%', direction: 'flat' };
}

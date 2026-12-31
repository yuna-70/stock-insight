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
 * 억원 단위 숫자를 목록 수치 칩용 컴팩트 한글 금액으로 포맷한다.
 * - 1조(10,000억원) 이상: 소수 첫째 자리까지 조 단위 (예: 791000 → "79.1조", 70300 → "7조")
 * - 1조 미만: 억원 단위 (예: 9180 → "9,180억")
 * - 소수점 .0은 제거한다.
 */
export function formatCompactKoreanWonFromEok(amountInEok: number | null | undefined): string {
  if (amountInEok === null || amountInEok === undefined || Number.isNaN(amountInEok)) {
    return '-';
  }

  const isNegative = amountInEok < 0;
  const abs = Math.abs(amountInEok);
  const prefix = isNegative ? '-' : '';

  if (abs >= 10000) {
    const jo = Number((abs / 10000).toFixed(1));
    const joStr = Number.isInteger(jo)
      ? jo.toLocaleString('ko-KR')
      : jo.toLocaleString('ko-KR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    return `${prefix}${joStr}조`;
  }

  const rounded = Number.isInteger(abs) ? abs : Number(abs.toFixed(1));
  return `${prefix}${rounded.toLocaleString('ko-KR')}억`;
}

/**
 * BE 원시 숫자(억원 단위 금액 + 작년 같은 분기 대비 증감률)를 목록 칩 표기로 조합한다.
 * - 증감률 우선: 비교값이 있고 0이 아니면 "+17.4%" / "-3.2%"
 * - 비교값이 없거나 0이면 컴팩트 금액 폴백: "7조" / "9,180억"
 */
export function formatHighlightMetric(
  amountInEok: number | null | undefined,
  changePct?: number | null,
): {
  value: string;
  tone: 'up' | 'down' | 'neutral';
} {
  if (
    changePct !== null &&
    changePct !== undefined &&
    !Number.isNaN(changePct) &&
    changePct !== 0
  ) {
    const { text, direction } = formatChangePct(changePct);
    return {
      value: text,
      tone: direction === 'up' ? 'up' : direction === 'down' ? 'down' : 'neutral',
    };
  }

  return {
    value: formatCompactKoreanWonFromEok(amountInEok),
    tone: 'neutral',
  };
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
 * 증감률(%) 포맷: +/- 기호 포함, .0 제거, null → "-"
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
    return { text: `+${numStr}%`, direction: 'up' };
  }
  if (pct < 0) {
    return { text: `-${numStr}%`, direction: 'down' };
  }
  return { text: '0%', direction: 'flat' };
}

/**
 * KeyMetric(BE 원시 숫자 + 단위)을 S-03 KPI 카드 표기로 포맷한다.
 * - 억원: 억 아래를 반올림한 뒤 formatKoreanWonFromEok로 조·억 분리 (예: 300030.24 → "30조 30억원")
 *   배당 총액은 원 단위 원문을 억원으로 바꾼 값이라 소수가 생겨서, 억 아래를 반올림한다
 * - 그 밖의 단위: 천 단위 쉼표 + 단위 (예: 4601, "원" → "4,601원" / 1.7, "%" → "1.7%")
 */
export function formatMetricValue(value: number, unit: string): string {
  if (unit === '억원') {
    return formatKoreanWonFromEok(Math.round(value));
  }
  return value.toLocaleString('ko-KR') + unit;
}

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/; // 2026-09-30 모양 (시작~끝이 딱 날짜일 때만)

/**
 * KeyFact 값을 S-03 일정·조건 목록 표기로 포맷한다.
 * - ISO 날짜면 점으로 바꾼다 (예: "2026-09-30" → "2026.09.30", 화면 위쪽 날짜와 같은 모양)
 * - 날짜가 아니면 그대로 둔다 (예: "분기배당", "1.7%")
 */
export function formatFactValue(value: string): string {
  if (ISO_DATE_RE.test(value)) {
    return value.replaceAll('-', '.');
  }
  return value;
}

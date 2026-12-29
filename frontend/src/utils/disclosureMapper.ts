import type { AskSource, DisclosureType, Highlight, NumberRow } from '@stock-insight/specs/api';
import {
  formatHighlightMetric,
  formatMetricValue,
  type ChatSourceItem,
  type DisclosureMetricHighlight,
  type DisclosureTypeOption,
  type FinancialNumberRow,
} from '@stock-insight/specs/ui';

export const DISCLOSURE_TYPE_LABELS: Readonly<Record<DisclosureType, string>> = {
  earnings: '실적',
  plan: '회사계획',
  shareholder_return: '주주환원',
  other: '기타',
};

const OPTION_TO_API_TYPE: Readonly<Partial<Record<DisclosureTypeOption, DisclosureType>>> = {
  실적: 'earnings',
  회사계획: 'plan',
  주주환원: 'shareholder_return',
};

const QUERY_TO_OPTION: Readonly<Record<string, DisclosureTypeOption>> = {
  all: 'all',
  전체: 'all',
  earnings: '실적',
  실적: '실적',
  plan: '회사계획',
  회사계획: '회사계획',
  shareholder_return: '주주환원',
  주주환원: '주주환원',
};

const CORRECTION_PREFIX_RE = /^\s*\[기재정정\]\s*/;

export function getDisclosureTypeLabel(type: DisclosureType): string {
  return DISCLOSURE_TYPE_LABELS[type];
}

export function toApiDisclosureType(option: DisclosureTypeOption): DisclosureType | undefined {
  return OPTION_TO_API_TYPE[option];
}

export function fromApiDisclosureType(value: string | null): DisclosureTypeOption {
  if (!value) return 'all';
  return QUERY_TO_OPTION[value.trim()] ?? 'all';
}

export function stripCorrectionPrefix(reportNm: string): string {
  return reportNm.replace(CORRECTION_PREFIX_RE, '').trim();
}

function parseIsoDateLocal(rceptDt: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(rceptDt);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);

  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return date;
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function formatRelativeDate(rceptDt: string, now: Date = new Date()): string {
  const target = parseIsoDateLocal(rceptDt);
  if (!target) return rceptDt;

  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.round((todayStart.getTime() - target.getTime()) / (24 * 60 * 60 * 1000));

  if (diffDays === 0) return '오늘';
  if (diffDays === 1) return '어제';

  const mm = pad2(target.getMonth() + 1);
  const dd = pad2(target.getDate());

  if (target.getFullYear() === now.getFullYear()) {
    return `${mm}.${dd}`;
  }

  const yy = String(target.getFullYear()).slice(-2);
  return `${yy}.${mm}.${dd}`;
}

export function formatDetailDate(rceptDt: string): string {
  const target = parseIsoDateLocal(rceptDt);
  if (!target) return rceptDt.replace(/-/g, '.');
  return `${target.getFullYear()}.${pad2(target.getMonth() + 1)}.${pad2(target.getDate())}`;
}

export function formatKoreanMonthDay(rceptDt: string): string | null {
  const target = parseIsoDateLocal(rceptDt);
  if (!target) return null;
  return `${target.getMonth() + 1}월 ${target.getDate()}일`;
}

export function mapHighlights(highlights?: readonly Highlight[]): DisclosureMetricHighlight[] {
  if (!highlights || highlights.length === 0) return [];

  return highlights.map((item) => {
    if (item.value !== null && item.value !== undefined && item.unit) {
      return {
        label: item.label,
        value: formatMetricValue(item.value, item.unit),
        tone: 'neutral',
      };
    }

    const formatted = formatHighlightMetric(item.amount_eok, item.change_pct);
    return {
      label: item.label,
      value: formatted.value,
      tone: formatted.tone,
    };
  });
}

export function mapNumberRows(rows?: readonly NumberRow[]): FinancialNumberRow[] {
  if (!rows || rows.length === 0) return [];

  return rows.map((row) => ({
    item: row.item,
    scope: row.scope,
    unit: row.unit,
    current: row.current ?? null,
    previous: row.previous ?? null,
    previous_change_pct: row.previous_change_pct ?? null,
    year_ago: row.year_ago ?? null,
    year_ago_change_pct: row.year_ago_change_pct ?? null,
  }));
}

export function mapAskSources(sources?: readonly AskSource[]): ChatSourceItem[] {
  if (!sources || sources.length === 0) return [];

  return sources.map((source) => ({
    rceptNo: source.rcept_no,
    corpName: source.corp_name,
    reportName: source.report_nm,
    dateLabel: formatDetailDate(source.rcept_dt),
  }));
}

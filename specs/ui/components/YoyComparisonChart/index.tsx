import { useState } from 'react';
import { cn } from '../../cn';
import { Badge } from '../../primitives/Badge';
import type { FinancialNumberRow } from '../EarningsKpiGrid';
import { formatChangePct, formatKoreanWonFromEok } from '../formatAmount';

export interface YoyComparisonChartProps {
  /** 실적 숫자 행 목록 (당해실적 / 누계실적 토글 자동 지원) */
  numbers: readonly FinancialNumberRow[];
  /** 초기 집계 범위 (기본: '당해실적') */
  defaultScope?: '당해실적' | '누계실적';
  className?: string;
}

export function YoyComparisonChart({
  numbers,
  defaultScope = '당해실적',
  className,
}: YoyComparisonChartProps) {
  const hasCumulative = numbers.some(
    (row) => row.scope === '누계실적' && (row.current !== null || row.year_ago !== null),
  );
  const [scope, setScope] = useState<'당해실적' | '누계실적'>(
    defaultScope === '누계실적' && hasCumulative ? '누계실적' : '당해실적',
  );

  const activeScope = hasCumulative ? scope : '당해실적';
  const rows = numbers.filter(
    (row) => row.scope === activeScope && (row.current !== null || row.year_ago !== null),
  );

  if (rows.length === 0) return null;

  return (
    <section
      aria-label="작년 대비 실적 비교"
      className={cn(
        'space-y-4 rounded-lg bg-card p-4 shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-body font-bold text-ink">올해 vs 작년</h2>

        {hasCumulative ? (
          <div
            role="radiogroup"
            aria-label="실적 집계 범위"
            className="inline-flex rounded-full bg-soft/80 p-0.5"
          >
            {(
              [
                { value: '당해실적', label: '이번 분기' },
                { value: '누계실적', label: '올해 누적' },
              ] as const
            ).map((option) => {
              const isSelected = activeScope === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setScope(option.value)}
                  className={cn(
                    'cursor-pointer rounded-full px-2.5 py-1 text-micro transition-all',
                    isSelected
                      ? 'bg-card font-bold text-ink shadow-xs'
                      : 'font-medium text-faint hover:text-ink',
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center gap-3 text-micro text-faint">
            <span className="inline-flex items-center gap-1">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-ink" />
              이번
            </span>
            <span className="inline-flex items-center gap-1">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-track" />
              작년
            </span>
          </div>
        )}
      </div>

      <div className="space-y-4">
        {rows.map((row) => {
          const cur = Math.abs(row.current ?? 0);
          const ago = Math.abs(row.year_ago ?? 0);
          const maxVal = Math.max(cur, ago, 1);
          const curPct = Math.max(6, Math.round((cur / maxVal) * 100));
          const agoPct = Math.max(6, Math.round((ago / maxVal) * 100));
          const change = formatChangePct(row.year_ago_change_pct);

          const badgeVariant =
            change.direction === 'up' ? 'up' : change.direction === 'down' ? 'down' : 'muted';
          const barColor =
            change.direction === 'up'
              ? 'bg-up'
              : change.direction === 'down'
                ? 'bg-down'
                : 'bg-primary';

          return (
            <div key={row.item} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-caption font-semibold text-ink">{row.item}</span>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="text-caption font-bold text-ink tabular-nums">
                    {formatKoreanWonFromEok(row.current)}
                  </span>
                  <Badge variant={badgeVariant}>{change.text}</Badge>
                </div>
              </div>

              <div className="space-y-1">
                <div className="h-2 w-full overflow-hidden rounded-full bg-soft">
                  <div
                    className={cn('h-full rounded-full transition-all duration-300', barColor)}
                    style={{ width: `${curPct}%` }}
                  />
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-soft">
                  <div
                    className="h-full rounded-full bg-track transition-all duration-300"
                    style={{ width: `${agoPct}%` }}
                  />
                </div>
              </div>

              <p className="text-right text-micro font-medium text-faint tabular-nums">
                작년 {formatKoreanWonFromEok(row.year_ago)}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

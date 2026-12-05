import { cn } from '../../cn';
import { Badge } from '../../primitives/Badge';
import type { FinancialNumberRow } from '../EarningsKpiGrid';
import { formatChangePct, formatKoreanWonFromEok } from '../formatAmount';

export interface YoyComparisonChartProps {
  /** scope === '당해실적' 행 중 최대 4개 항목을 가로 막대로 비교 */
  numbers: readonly FinancialNumberRow[];
  className?: string;
}

export function YoyComparisonChart({ numbers, className }: YoyComparisonChartProps) {
  const rows = numbers
    .filter((row) => row.scope === '당해실적' && (row.current !== null || row.year_ago !== null))
    .slice(0, 4);

  if (rows.length === 0) return null;

  return (
    <section
      aria-label="1년 전 대비 실적 비교"
      className={cn('space-y-4 rounded-lg border border-line bg-card p-4 shadow-card', className)}
    >
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-body font-bold text-ink">1년 전과 비교</h2>
        <div className="flex items-center gap-3 text-micro text-faint">
          <span className="inline-flex items-center gap-1">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-track" />
            1년 전
          </span>
          <span className="inline-flex items-center gap-1">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-ink" />
            이번
          </span>
        </div>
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
                    className="h-full rounded-full bg-track transition-all duration-300"
                    style={{ width: `${agoPct}%` }}
                  />
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-soft">
                  <div
                    className={cn('h-full rounded-full transition-all duration-300', barColor)}
                    style={{ width: `${curPct}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

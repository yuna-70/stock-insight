import { cn } from '../../cn';
import { formatChangePct, formatKoreanWonFromEok } from '../formatAmount';

export interface FinancialNumberRow {
  item: string;
  scope: string;
  unit?: string;
  current: number | null;
  previous?: number | null;
  previous_change_pct?: number | null;
  year_ago: number | null;
  year_ago_change_pct: number | null;
}

export interface EarningsKpiGridProps {
  /** scope === '당해실적' 행 중 매출액·영업이익 등을 자동 추출해 2열 카드로 표시 */
  numbers: readonly FinancialNumberRow[];
  className?: string;
}

export function EarningsKpiGrid({ numbers, className }: EarningsKpiGridProps) {
  const currentScopeRows = numbers.filter((row) => row.scope === '당해실적');
  const kpiTargets = ['매출액', '영업이익'];
  const kpiRows = kpiTargets
    .map((name) => currentScopeRows.find((row) => row.item === name))
    .filter((row): row is FinancialNumberRow => Boolean(row));

  if (kpiRows.length === 0) return null;

  return (
    <div className={cn('grid grid-cols-2 gap-2.5', className)}>
      {kpiRows.map((row) => {
        const change = formatChangePct(row.year_ago_change_pct);
        return (
          <div
            key={row.item}
            className="space-y-1.5 rounded-lg bg-card p-3.5 shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]"
          >
            <p className="text-caption font-medium text-sub">{row.item}</p>
            <p className="text-title font-bold text-ink tabular-nums">
              {formatKoreanWonFromEok(row.current)}
            </p>
            <p className="flex items-center gap-1 text-micro font-semibold tabular-nums">
              <span className="font-medium text-faint">작년 대비</span>
              <span
                className={cn(
                  change.direction === 'up' && 'text-up',
                  change.direction === 'down' && 'text-down',
                  change.direction === 'flat' && 'text-faint',
                )}
              >
                {change.text}
              </span>
            </p>
          </div>
        );
      })}
    </div>
  );
}

import { useState } from 'react';
import { FileSpreadsheet } from 'lucide-react';
import { cn } from '../../cn';
import type { FinancialNumberRow } from '../EarningsKpiGrid';
import { StateView } from '../StateView';
import { formatChangePct, formatTableNumber } from '../formatAmount';

export interface FinancialNumbersTableProps {
  numbers: readonly FinancialNumberRow[];
  /** 실적 공시 여부 (빈 상태 안내 문구 분기용) */
  isEarnings?: boolean;
  defaultScope?: '당해실적' | '누계실적';
  className?: string;
}

export function FinancialNumbersTable({
  numbers,
  isEarnings = true,
  defaultScope = '당해실적',
  className,
}: FinancialNumbersTableProps) {
  const hasCumulative = numbers.some((row) => row.scope === '누계실적');
  const [scope, setScope] = useState<'당해실적' | '누계실적'>(
    defaultScope === '누계실적' && hasCumulative ? '누계실적' : '당해실적',
  );

  if (numbers.length === 0) {
    return (
      <StateView
        icon={<FileSpreadsheet className="h-5 w-5" />}
        title={isEarnings ? '숫자 표를 불러오지 못했어요' : '이 공시에는 실적 숫자 표가 없어요'}
        description={
          isEarnings
            ? '아래 DART 원문 보기에서 정확한 숫자를 확인해 주세요.'
            : '요약과 DART 원문에서 주요 내용을 확인할 수 있어요.'
        }
        className={cn('border-0 bg-transparent', className)}
      />
    );
  }

  const activeScope = hasCumulative ? scope : '당해실적';
  const rows = numbers.filter((row) => row.scope === activeScope);

  return (
    <div className={cn('space-y-3', className)}>
      {hasCumulative && (
        <div
          role="radiogroup"
          aria-label="실적 집계 범위"
          className="inline-grid w-full grid-cols-2 rounded-md bg-soft p-1"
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
                  'h-9 cursor-pointer rounded-sm text-caption transition-all',
                  isSelected
                    ? 'bg-card font-bold text-ink shadow-card'
                    : 'font-medium text-sub hover:text-ink',
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      )}

      <p className="text-right text-micro font-medium text-faint">단위 억원 · 증감은 작년 대비</p>

      <div className="overflow-hidden rounded-lg bg-card shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-line bg-soft/60 text-micro font-semibold text-sub">
              <th className="px-3.5 py-2.5">항목</th>
              <th className="px-2.5 py-2.5 text-right">이번</th>
              <th className="px-2.5 py-2.5 text-right">작년</th>
              <th className="px-3.5 py-2.5 text-right">증감</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-caption">
            {rows.map((row) => {
              const change = formatChangePct(row.year_ago_change_pct);
              return (
                <tr key={`${row.scope}-${row.item}`}>
                  <td className="px-3.5 py-3 font-semibold text-ink">{row.item}</td>
                  <td className="px-2.5 py-3 text-right font-bold text-ink tabular-nums">
                    {formatTableNumber(row.current)}
                  </td>
                  <td className="px-2.5 py-3 text-right text-sub tabular-nums">
                    {formatTableNumber(row.year_ago)}
                  </td>
                  <td
                    className={cn(
                      'px-3.5 py-3 text-right font-semibold whitespace-nowrap tabular-nums',
                      change.direction === 'up' && 'text-up',
                      change.direction === 'down' && 'text-down',
                      change.direction === 'flat' && 'text-faint',
                    )}
                  >
                    {change.text}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

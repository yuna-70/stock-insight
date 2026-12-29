import { cn } from '../../cn';
import { formatFactValue } from '../formatAmount';

export interface KeyFactItem {
  label: string;
  /** 날짜는 ISO 모양(2026-09-30). 표기는 formatFactValue가 만든다 */
  value: string;
}

export interface KeyFactListProps {
  /** 실적이 아닌 공시의 일정·조건. 빈 배열이면 아무것도 그리지 않는다 */
  facts: readonly KeyFactItem[];
  className?: string;
}

export function KeyFactList({ facts, className }: KeyFactListProps) {
  if (facts.length === 0) return null;

  return (
    <section
      aria-label="핵심 일정 및 조건"
      className={cn(
        'overflow-hidden rounded-lg bg-card shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]',
        className,
      )}
    >
      <div className="px-4 pt-3.5 pb-2">
        <h2 className="text-body font-bold text-ink">핵심 일정 · 조건</h2>
      </div>
      <dl className="divide-y divide-line/60 px-4 pb-1">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="flex items-center justify-between gap-3 py-2.5 text-caption"
          >
            <dt className="font-medium text-sub">{fact.label}</dt>
            <dd className="font-semibold text-ink tabular-nums">{formatFactValue(fact.value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

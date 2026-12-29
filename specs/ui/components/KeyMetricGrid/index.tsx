import { cn } from '../../cn';
import { formatMetricValue } from '../formatAmount';

export interface KeyMetricItem {
  label: string;
  /** 원시 숫자. 표기는 formatMetricValue가 만든다 */
  value: number;
  /** 원, 억원, % */
  unit: string;
  sub_label?: string | null;
}

export interface KeyMetricGridProps {
  /** 실적이 아닌 공시(배당 결정 등)의 핵심 숫자. 빈 배열이면 아무것도 그리지 않는다 */
  metrics: readonly KeyMetricItem[];
  className?: string;
}

export function KeyMetricGrid({ metrics, className }: KeyMetricGridProps) {
  if (metrics.length === 0) return null;

  return (
    <div className={cn('grid grid-cols-2 gap-2.5', className)}>
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="space-y-1.5 rounded-lg bg-card p-3.5 shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]"
        >
          <p className="text-caption font-medium text-sub">{metric.label}</p>
          <p className="text-title font-bold text-ink tabular-nums">
            {formatMetricValue(metric.value, metric.unit)}
          </p>
          {metric.sub_label && (
            <p className="text-micro font-medium text-faint">{metric.sub_label}</p>
          )}
        </div>
      ))}
    </div>
  );
}

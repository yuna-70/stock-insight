import { cn } from '../../cn';
import { BrandSymbol } from '../../primitives/BrandSymbol';

export interface HomeHeaderProps {
  /** 마지막 공시 수집 시각 텍스트 (예: '12.04 16:10 기준'). 없으면 숨김 */
  lastUpdatedLabel?: string | null;
  className?: string;
}

export function HomeHeader({ lastUpdatedLabel, className }: HomeHeaderProps) {
  return (
    <header className={cn('flex items-center justify-between gap-3 py-1', className)}>
      <div className="flex items-center gap-2">
        <BrandSymbol size="sm" />
        <span className="text-title font-bold tracking-tight text-ink">stock-insight</span>
      </div>

      {lastUpdatedLabel && (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-soft px-2.5 py-1 text-micro font-medium text-sub tabular-nums">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ok" />
          {lastUpdatedLabel}
        </span>
      )}
    </header>
  );
}

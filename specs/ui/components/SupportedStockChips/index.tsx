import { cn } from '../../cn';
import { CompanyAvatar } from '../CompanyAvatar';

export interface SupportedStockItem {
  stockCode: string;
  corpName: string;
  avatarLabel?: string;
  avatarColor?: string;
}

export interface SupportedStockChipsProps {
  /** 지원 종목 목록 (stock_code 순 정렬 권장) */
  stocks: readonly SupportedStockItem[];
  onSelectStock?: (stock: SupportedStockItem) => void;
  className?: string;
}

export function SupportedStockChips({
  stocks,
  onSelectStock,
  className,
}: SupportedStockChipsProps) {
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {stocks.map((stock) => (
        <button
          key={stock.stockCode}
          type="button"
          onClick={() => onSelectStock?.(stock)}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line bg-card pr-3.5 pl-2 text-left shadow-card transition-all duration-150 hover:border-faint/60 hover:bg-soft/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]"
        >
          <CompanyAvatar
            label={stock.avatarLabel ?? stock.corpName}
            color={stock.avatarColor}
            size="sm"
            className="h-7 w-7 rounded-full text-[10px]"
          />
          <span className="text-caption font-semibold text-ink">{stock.corpName}</span>
          <span className="text-micro font-medium text-faint tabular-nums">{stock.stockCode}</span>
        </button>
      ))}
    </div>
  );
}

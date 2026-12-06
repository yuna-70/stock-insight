import { ChevronLeft } from 'lucide-react';
import { cn } from '../../cn';
import { CompanyAvatar } from '../CompanyAvatar';

export interface DisclosureDetailHeaderProps {
  corpName?: string | null;
  stockCode?: string | null;
  avatarLabel?: string;
  avatarColor?: string;
  fallbackTitle?: string;
  onBack?: () => void;
  /** 중앙 종목 필 클릭 시 종목 상세(S-02)로 이동 */
  onSelectStock?: () => void;
  className?: string;
}

export function DisclosureDetailHeader({
  corpName,
  stockCode,
  avatarLabel,
  avatarColor,
  fallbackTitle = '공시 상세',
  onBack,
  onSelectStock,
  className,
}: DisclosureDetailHeaderProps) {
  const pillContent = corpName ? (
    <>
      <CompanyAvatar
        label={avatarLabel ?? corpName}
        color={avatarColor}
        size="sm"
        className="h-6 w-6 rounded-full text-[10px]"
      />
      <div className="min-w-0 text-left">
        <span className="block truncate text-caption leading-tight font-bold text-ink">
          {corpName}
        </span>
        {stockCode && (
          <span className="block truncate text-[10px] leading-tight font-medium text-faint tabular-nums">
            {stockCode}
          </span>
        )}
      </div>
    </>
  ) : (
    <span className="truncate text-caption font-bold text-ink">{fallbackTitle}</span>
  );

  return (
    <header
      className={cn(
        'pointer-events-none grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 pt-[calc(var(--safe-area-top)+10px)] pb-2.5',
        className,
      )}
    >
      <div className="flex justify-start">
        <button
          type="button"
          onClick={onBack}
          aria-label="뒤로 가기"
          className="liquid-glass pointer-events-auto flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95"
        >
          <ChevronLeft className="-ml-0.5 h-5 w-5" />
        </button>
      </div>

      {corpName && onSelectStock ? (
        <button
          type="button"
          onClick={onSelectStock}
          className="liquid-glass pointer-events-auto flex h-11 max-w-[232px] min-w-0 cursor-pointer items-center gap-2 rounded-full px-3.5 transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95"
        >
          {pillContent}
        </button>
      ) : (
        <div className="liquid-glass pointer-events-auto flex h-11 max-w-[232px] min-w-0 items-center gap-2 rounded-full px-3.5">
          {pillContent}
        </div>
      )}

      <div aria-hidden="true" />
    </header>
  );
}

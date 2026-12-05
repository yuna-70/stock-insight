import { ChevronLeft } from 'lucide-react';
import { cn } from '../../cn';
import { Badge } from '../../primitives/Badge';
import { CompanyAvatar } from '../CompanyAvatar';

export interface DisclosureDetailHeaderProps {
  corpName?: string | null;
  stockCode?: string | null;
  avatarLabel?: string;
  avatarColor?: string;
  typeLabel?: string;
  isCorrection?: boolean;
  reportName?: string;
  /** YYYY.MM.DD 형식 날짜 */
  dateLabel?: string;
  fallbackTitle?: string;
  onBack?: () => void;
  className?: string;
}

export function DisclosureDetailHeader({
  corpName,
  stockCode,
  avatarLabel,
  avatarColor,
  typeLabel,
  isCorrection = false,
  reportName,
  dateLabel,
  fallbackTitle = '공시 상세',
  onBack,
  className,
}: DisclosureDetailHeaderProps) {
  return (
    <header className={cn('space-y-3', className)}>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="뒤로 가기"
          className="-ml-2 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {corpName ? (
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <CompanyAvatar label={avatarLabel ?? corpName} color={avatarColor} size="lg" />
            <div className="min-w-0 space-y-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="truncate text-body font-bold text-ink">{corpName}</span>
                {stockCode && (
                  <span className="text-micro font-medium text-faint tabular-nums">
                    {stockCode}
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {typeLabel && <Badge variant="type">{typeLabel}</Badge>}
                {isCorrection && <Badge variant="fix">정정</Badge>}
              </div>
            </div>
          </div>
        ) : (
          <h1 className="truncate text-body font-bold text-ink">{fallbackTitle}</h1>
        )}
      </div>

      {reportName && (
        <div className="space-y-1">
          <h1 className="text-title font-bold text-ink">{reportName}</h1>
          {dateLabel && (
            <p className="text-caption font-medium text-faint tabular-nums">{dateLabel}</p>
          )}
        </div>
      )}
    </header>
  );
}

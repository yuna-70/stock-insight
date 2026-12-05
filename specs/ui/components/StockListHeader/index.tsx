import { ChevronLeft } from 'lucide-react';
import { cn } from '../../cn';
import { CompanyAvatar } from '../CompanyAvatar';

export interface StockListHeaderProps {
  /** 종목명 (없으면 fallbackTitle 표시) */
  corpName?: string | null;
  /** 6자리 종목코드 */
  stockCode?: string | null;
  /** 기업 아바타 이니셜 */
  avatarLabel?: string;
  /** 기업 아바타 배경 색상 */
  avatarColor?: string;
  /** 부제 꼬리표 (기본: '공시 목록') */
  subtitleSuffix?: string;
  /** 종목 정보가 없을 때의 대체 제목 */
  fallbackTitle?: string;
  onBack?: () => void;
  className?: string;
}

export function StockListHeader({
  corpName,
  stockCode,
  avatarLabel,
  avatarColor,
  subtitleSuffix = '공시 목록',
  fallbackTitle = '종목 공시',
  onBack,
  className,
}: StockListHeaderProps) {
  return (
    <header className={cn('flex items-center gap-2 py-1', className)}>
      <button
        type="button"
        onClick={onBack}
        aria-label="뒤로 가기"
        className="-ml-2 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      {corpName ? (
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <CompanyAvatar label={avatarLabel ?? corpName} color={avatarColor} size="sm" />
          <div className="min-w-0">
            <h1 className="truncate text-body font-bold text-ink">{corpName}</h1>
            <p className="truncate text-micro font-medium text-faint tabular-nums">
              {stockCode ? `${stockCode} · ${subtitleSuffix}` : subtitleSuffix}
            </p>
          </div>
        </div>
      ) : (
        <h1 className="truncate text-body font-bold text-ink">{fallbackTitle}</h1>
      )}
    </header>
  );
}

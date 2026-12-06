import type { CSSProperties } from 'react';
import { ChevronLeft, Heart } from 'lucide-react';
import { cn } from '../../cn';
import { CompanyAvatar } from '../CompanyAvatar';

export interface StockListHeaderProps {
  /** 종목명 (없으면 fallbackTitle 표시) */
  corpName?: string | null;
  /** 6자리 종목코드 */
  stockCode?: string | null;
  /** 기업 아바타 이니셜 */
  avatarLabel?: string;
  /** 종목 브랜드 컬러 HEX (지정 시 중앙 종목 필에 연한 틴트 유리 적용) */
  avatarColor?: string;
  /** 부제 꼬리표 (기본: null, 지정 시 종목코드 뒤에 표시) */
  subtitleSuffix?: string | null;
  /** 종목 정보가 없을 때의 대체 제목 */
  fallbackTitle?: string;
  /** 관심 종목 등록 여부 (onToggleWatchlist 지정 시 우측 하트 버튼 노출) */
  isWatchlisted?: boolean;
  onToggleWatchlist?: () => void;
  onBack?: () => void;
  className?: string;
}

export function StockListHeader({
  corpName,
  stockCode,
  avatarLabel,
  avatarColor,
  subtitleSuffix = null,
  fallbackTitle = '종목 상세',
  isWatchlisted = false,
  onToggleWatchlist,
  onBack,
  className,
}: StockListHeaderProps) {
  const subtitle =
    stockCode && subtitleSuffix
      ? `${stockCode} · ${subtitleSuffix}`
      : (stockCode ?? subtitleSuffix ?? '');

  const brandPillStyle: CSSProperties | undefined =
    corpName && avatarColor
      ? {
          backgroundColor: `color-mix(in srgb, ${avatarColor} 14%, var(--glass-bg))`,
          borderColor: `color-mix(in srgb, ${avatarColor} 22%, var(--glass-border))`,
        }
      : undefined;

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

      <div
        style={brandPillStyle}
        className="liquid-glass pointer-events-auto flex h-11 max-w-[232px] min-w-0 items-center gap-2 rounded-full px-3.5"
      >
        {corpName ? (
          <>
            <CompanyAvatar
              label={avatarLabel ?? corpName}
              color={avatarColor}
              size="sm"
              className="h-6 w-6 rounded-full text-[10px]"
            />
            <div className="min-w-0 text-left">
              <h1 className="truncate text-caption leading-tight font-bold text-ink">{corpName}</h1>
              {subtitle && (
                <p className="truncate text-[10px] leading-tight font-medium text-sub tabular-nums">
                  {subtitle}
                </p>
              )}
            </div>
          </>
        ) : (
          <h1 className="truncate text-caption font-bold text-ink">{fallbackTitle}</h1>
        )}
      </div>

      <div className="flex justify-end">
        {corpName && onToggleWatchlist && (
          <button
            type="button"
            onClick={onToggleWatchlist}
            aria-label={isWatchlisted ? '관심 종목 해제' : '관심 종목 등록'}
            aria-pressed={isWatchlisted}
            className="liquid-glass pointer-events-auto flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-sub transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95"
          >
            <Heart
              className={cn(
                'h-5 w-5 transition-colors',
                isWatchlisted ? 'fill-up text-up' : 'text-ink',
              )}
            />
          </button>
        )}
      </div>
    </header>
  );
}

import { ChevronRight } from 'lucide-react';
import { cn } from '../../cn';
import { Badge } from '../../primitives/Badge';
import { Skeleton } from '../../primitives/Skeleton';
import { CompanyAvatar } from '../CompanyAvatar';

export interface DisclosureCardProps {
  /** 공시 유형 라벨 (예: '실적', '회사계획', '주주환원') */
  typeLabel: string;
  /** 정정 공시 여부 (최종본 표시 시 '정정' 배지 노출) */
  isCorrection?: boolean;
  /** 보고서명 ([기재정정] 접두사 제거된 제목) */
  title: string;
  /** AI 한 줄 요약 (null이면 '요약을 준비 중이에요' 폴백 표시) */
  summaryLine?: string | null;
  /** 표시 날짜 (예: '오늘', '어제', '10.29', '25.10.29') */
  dateLabel: string;
  /** 홈 피드에서 기업 아바타·종목명 노출 여부 */
  showCompany?: boolean;
  /** 종목명 (showCompany가 true일 때 표시) */
  corpName?: string;
  /** 기업 아바타 이니셜 (미지정 시 corpName 앞 2글자) */
  avatarLabel?: string;
  /** 기업 아바타 배경 색상 */
  avatarColor?: string;
  onClick?: () => void;
  className?: string;
}

export function DisclosureCard({
  typeLabel,
  isCorrection = false,
  title,
  summaryLine,
  dateLabel,
  showCompany = true,
  corpName,
  avatarLabel,
  avatarColor,
  onClick,
  className,
}: DisclosureCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'group flex w-full cursor-pointer items-start gap-3 rounded-lg border border-line bg-card p-4 text-left shadow-card transition-all duration-150 hover:border-faint/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.99]',
        className,
      )}
    >
      {showCompany && corpName && (
        <CompanyAvatar
          label={avatarLabel ?? corpName}
          color={avatarColor}
          size="md"
          className="mt-0.5"
        />
      )}

      <div className="min-w-0 flex-1 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 flex-wrap items-center gap-1.5">
            {showCompany && corpName && (
              <span className="truncate text-caption font-bold text-ink">{corpName}</span>
            )}
            <Badge variant="type">{typeLabel}</Badge>
            {isCorrection && <Badge variant="fix">정정</Badge>}
          </div>
          <span className="shrink-0 text-micro font-medium text-faint tabular-nums">
            {dateLabel}
          </span>
        </div>

        <p className="line-clamp-2 text-body font-semibold text-ink">{title}</p>

        {summaryLine ? (
          <p className="line-clamp-2 text-caption text-sub">{summaryLine}</p>
        ) : (
          <p className="text-caption text-faint">요약을 준비 중이에요</p>
        )}
      </div>

      <ChevronRight
        aria-hidden="true"
        className="mt-1 h-4 w-4 shrink-0 text-faint transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-ink"
      />
    </button>
  );
}

export interface DisclosureCardSkeletonProps {
  showCompany?: boolean;
  className?: string;
}

export function DisclosureCardSkeleton({
  showCompany = true,
  className,
}: DisclosureCardSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('flex items-start gap-3 rounded-lg border border-line bg-card p-4', className)}
    >
      {showCompany && <Skeleton className="mt-0.5 h-10 w-10 shrink-0 rounded-md" />}
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {showCompany && <Skeleton className="h-4 w-16" />}
            <Skeleton className="h-4 w-10 rounded-xs" />
          </div>
          <Skeleton className="h-3.5 w-10" />
        </div>
        <Skeleton className="h-5 w-4/5" />
        <Skeleton className="h-4 w-full" />
      </div>
    </div>
  );
}

import { ChevronRight } from 'lucide-react';
import { cn } from '../../cn';
import { Badge } from '../../primitives/Badge';
import { Skeleton } from '../../primitives/Skeleton';
import { CompanyAvatar } from '../CompanyAvatar';

export interface DisclosureMetricHighlight {
  /** 핵심 지표 이름 (예: '매출', '영업이익', '분기배당', '투자규모') */
  label: string;
  /** 핵심 수치 (예: '+17.4%', '7조 300억', '주당 361원', '5.3조원') */
  value: string;
  /** 색상 톤 (기본: neutral) */
  tone?: 'up' | 'down' | 'neutral';
}

export interface DisclosureCardProps {
  /** 공시 유형 라벨 (예: '실적', '회사계획', '주주환원') */
  typeLabel: string;
  /** 정정 공시 여부 (최종본 표시 시 '정정' 배지 노출) */
  isCorrection?: boolean;
  /** 보고서명 ([기재정정] 접두사 제거된 원문 제목 — 요약이 있으면 하단 출처로 표시) */
  title: string;
  /** AI 한 줄 요약 (있으면 카드 메인 헤드라인으로 표시, null이면 '요약을 준비 중이에요' 폴백) */
  summaryLine?: string | null;
  /** 시선이 바로 꽂히는 핵심 수치 하이라이트 칩 */
  highlights?: readonly DisclosureMetricHighlight[];
  /** 표시 날짜 (예: '오늘', '어제', '10.29', '25.10.29') */
  dateLabel: string;
  /** 공시 유형·정정 배지 노출 여부 (기본: true, 홈 피드에서는 숨길 수 있음) */
  showBadges?: boolean;
  /** 요약 하단 원문 공시 제목 노출 여부 (기본: true, 홈 피드에서는 숨길 수 있음) */
  showOriginalTitle?: boolean;
  /** 홈 피드에서 기업 아바타·종목명 노출 여부 */
  showCompany?: boolean;
  /** 종목명 (showCompany가 true일 때 표시) */
  corpName?: string;
  /** 기업 아바타 이니셜 (미지정 시 corpName 앞 2글자) */
  avatarLabel?: string;
  /** 기업 아바타 배경 색상 */
  avatarColor?: string;
  /** 표시 형태: 단독 카드('card') 또는 그룹 카드 내부 행('row') */
  variant?: 'card' | 'row';
  onClick?: () => void;
  className?: string;
}

const HIGHLIGHT_TONE_CLASS: Record<NonNullable<DisclosureMetricHighlight['tone']>, string> = {
  up: 'bg-up-soft text-up',
  down: 'bg-down-soft text-down',
  neutral: 'bg-soft text-ink',
};

export function DisclosureCard({
  typeLabel,
  isCorrection = false,
  title,
  summaryLine,
  highlights = [],
  dateLabel,
  showBadges = true,
  showOriginalTitle = true,
  showCompany = true,
  corpName,
  avatarLabel,
  avatarColor,
  variant = 'card',
  onClick,
  className,
}: DisclosureCardProps) {
  const isRow = variant === 'row';

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'group flex w-full cursor-pointer bg-card px-4 py-3.5 text-left',
        isRow
          ? 'items-center justify-between gap-3 transition-colors hover:bg-soft/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary active:bg-soft/70'
          : 'flex-col gap-2 rounded-lg shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)] transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.99]',
        className,
      )}
    >
      <div className={cn('flex min-w-0 flex-col gap-2', isRow ? 'flex-1' : 'w-full')}>
        <div
          className={cn(
            'flex w-full items-center gap-1.5',
            isRow ? 'min-w-0' : 'justify-between gap-2',
          )}
        >
          <div className="flex min-w-0 items-center gap-1.5">
            {showCompany && corpName && (
              <>
                <CompanyAvatar
                  label={avatarLabel ?? corpName}
                  color={avatarColor}
                  size="sm"
                  className="h-5 w-5 rounded-full text-[9px]"
                />
                <span className="truncate text-caption font-semibold text-ink">{corpName}</span>
              </>
            )}
            {showBadges && <Badge variant="type">{typeLabel}</Badge>}
            {showBadges && isCorrection && <Badge variant="fix">정정</Badge>}
          </div>

          {isRow && (
            <span aria-hidden="true" className="shrink-0 text-micro text-faint/60">
              ·
            </span>
          )}
          <span className="shrink-0 text-micro font-medium text-faint tabular-nums">
            {dateLabel}
          </span>
        </div>

        {summaryLine ? (
          <p className="line-clamp-2 text-body font-bold text-ink">{summaryLine}</p>
        ) : (
          <div className="space-y-0.5">
            <p className="line-clamp-2 text-body font-semibold text-ink">{title}</p>
            <p className="text-caption text-faint">요약을 준비 중이에요</p>
          </div>
        )}

        {highlights.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {highlights.map((metric) => (
              <span
                key={`${metric.label}-${metric.value}`}
                className={cn(
                  'inline-flex items-center gap-1 rounded-xs px-2 py-0.5 text-micro font-semibold tabular-nums',
                  HIGHLIGHT_TONE_CLASS[metric.tone ?? 'neutral'],
                )}
              >
                <span className="font-medium opacity-75">{metric.label}</span>
                <span>{metric.value}</span>
              </span>
            ))}
          </div>
        )}

        {summaryLine && showOriginalTitle && (
          <p className="truncate text-micro text-faint">{title}</p>
        )}
      </div>

      {isRow && (
        <ChevronRight
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-faint transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-sub"
        />
      )}
    </button>
  );
}

export interface DisclosureCardSkeletonProps {
  showCompany?: boolean;
  variant?: 'card' | 'row';
  className?: string;
}

export function DisclosureCardSkeleton({
  showCompany = true,
  variant = 'card',
  className,
}: DisclosureCardSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'space-y-2.5 bg-card px-4 py-3.5',
        variant === 'card' &&
          'rounded-lg shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {showCompany && <Skeleton className="h-5 w-5 shrink-0 rounded-full" />}
          {showCompany && <Skeleton className="h-4 w-16" />}
          <Skeleton className="h-4 w-10 rounded-xs" />
        </div>
        <Skeleton className="h-3.5 w-10" />
      </div>
      <Skeleton className="h-5 w-4/5" />
      <div className="flex gap-1.5">
        <Skeleton className="h-5 w-24 rounded-xs" />
        <Skeleton className="h-5 w-20 rounded-xs" />
      </div>
    </div>
  );
}

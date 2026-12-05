import { AlertTriangle, ChevronRight, Info } from 'lucide-react';
import { cn } from '../../cn';

export interface CorrectionBannerProps {
  /** superseded: 정정된 과거 공시(v1.5 노란 경고) / final: 정정 최종본 안내 */
  variant: 'superseded' | 'final';
  /** 정정일 (예: '11.02') */
  correctionDateLabel: string;
  /** 최신 정정 공시로 이동 (superseded일 때 표시) */
  onViewLatest?: () => void;
  className?: string;
}

export function CorrectionBanner({
  variant,
  correctionDateLabel,
  onViewLatest,
  className,
}: CorrectionBannerProps) {
  if (variant === 'superseded') {
    return (
      <div
        role="status"
        className={cn(
          'flex items-center justify-between gap-3 rounded-lg border border-warn/30 bg-warn-soft px-3.5 py-3 text-warn',
          className,
        )}
      >
        <div className="flex min-w-0 items-start gap-2.5">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="min-w-0 space-y-0.5">
            <p className="text-caption font-bold">정정된 공시가 있어요</p>
            <p className="text-micro opacity-90">{correctionDateLabel}에 숫자를 고쳐 다시 냈어요</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onViewLatest}
          className="inline-flex shrink-0 cursor-pointer items-center gap-0.5 rounded-sm px-2 py-1 text-caption font-bold transition-opacity hover:opacity-80"
        >
          최신 보기
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div
      role="status"
      className={cn(
        'flex items-center gap-2 rounded-md border border-line bg-soft px-3.5 py-2.5 text-caption text-sub',
        className,
      )}
    >
      <Info className="h-4 w-4 shrink-0 text-faint" />
      <span>
        <strong className="font-semibold text-ink">{correctionDateLabel}</strong>에 정정된 최종
        공시예요
      </span>
    </div>
  );
}

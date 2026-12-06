import { cn } from '../../cn';
import { BrandSymbol } from '../../primitives/BrandSymbol';

export interface AiSummaryCardProps {
  /** AI 닉네임 (하위 호환용, 기본: '젤리') */
  assistantName?: string;
  /** 공시 날짜 표기 (예: '12월 4일' → '12월 4일 공시를 읽기 좋게 정리해 봤어요') */
  dateLabel?: string | null;
  /** 1줄 굵은 핵심 헤드라인 (선택) */
  headline?: string | null;
  /** 3~4문장 AI 요약 본문 (null이면 '요약을 준비 중이에요' 폴백) */
  summary: string | null;
  /** @deprecated v2 자체 원문 하이라이트 뷰어로 이전 예정 (하위 호환용) */
  evidence?: string[];
  /** @deprecated 내부 검증 통과 요약만 노출하므로 UI 배지는 표시하지 않음 (하위 호환용) */
  isVerified?: boolean;
  /** @deprecated 하위 호환용 */
  defaultEvidenceOpen?: boolean;
  className?: string;
}

export function AiSummaryCard({ dateLabel, headline, summary, className }: AiSummaryCardProps) {
  const introText = dateLabel
    ? `${dateLabel} 공시를 읽기 좋게 정리해 봤어요`
    : '공시를 읽기 좋게 정리해 봤어요';

  return (
    <section
      className={cn(
        'space-y-3 rounded-lg bg-card p-4 shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]',
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <BrandSymbol size="sm" className="h-6 w-6 shrink-0" />
        <p className="min-w-0 text-caption font-semibold text-sub">{introText}</p>
      </div>

      {summary ? (
        <div className="space-y-2">
          {headline && <p className="text-body font-bold text-ink">{headline}</p>}
          <p className="text-body leading-relaxed text-sub">{summary}</p>
        </div>
      ) : (
        <p className="py-2 text-body text-faint">요약을 준비 중이에요</p>
      )}
    </section>
  );
}

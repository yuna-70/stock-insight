import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { cn } from '../../cn';
import { Badge } from '../../primitives/Badge';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '../../primitives/Collapsible';

export interface AiSummaryCardProps {
  /** 1줄 굵은 핵심 헤드라인 (선택) */
  headline?: string | null;
  /** 3~4문장 AI 요약 본문 (null이면 '요약을 준비 중이에요' 폴백) */
  summary: string | null;
  /** 원문 근거 문장 목록 (빈 배열이면 토글 숨김) */
  evidence: string[];
  /** 서버 숫자 검증 통과 여부 */
  isVerified: boolean;
  /** 원문 근거 초기 펼침 여부 */
  defaultEvidenceOpen?: boolean;
  className?: string;
}

export function AiSummaryCard({
  headline,
  summary,
  evidence,
  isVerified,
  defaultEvidenceOpen = false,
  className,
}: AiSummaryCardProps) {
  const [open, setOpen] = useState(defaultEvidenceOpen);

  return (
    <section
      className={cn('space-y-3 rounded-lg border border-line bg-card p-4 shadow-card', className)}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-caption font-bold text-ink">
          <Sparkles className="h-3.5 w-3.5 text-sub" />
          AI 요약
        </span>
        {isVerified && (
          <Badge variant="ok">
            <Check className="h-3 w-3" />
            숫자 검증
          </Badge>
        )}
      </div>

      {summary ? (
        <div className="space-y-2">
          {headline && <p className="text-body font-bold text-ink">{headline}</p>}
          <p className="text-body leading-relaxed text-sub">{summary}</p>
        </div>
      ) : (
        <p className="py-2 text-body text-faint">요약을 준비 중이에요</p>
      )}

      {evidence.length > 0 && (
        <Collapsible open={open} onOpenChange={setOpen} className="border-t border-line pt-3">
          <CollapsibleTrigger asChild>
            <button
              type="button"
              className="inline-flex cursor-pointer items-center gap-1 text-caption font-semibold text-ink hover:underline"
            >
              원문에서 확인하기 ({evidence.length})
              {open ? (
                <ChevronUp className="h-3.5 w-3.5 text-sub" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5 text-sub" />
              )}
            </button>
          </CollapsibleTrigger>

          <CollapsibleContent>
            <ul className="mt-2.5 space-y-2 rounded-md bg-soft p-3 text-caption leading-relaxed text-sub">
              {evidence.map((line, idx) => (
                <li key={idx} className="tabular-nums">
                  “{line}”
                </li>
              ))}
            </ul>
          </CollapsibleContent>
        </Collapsible>
      )}
    </section>
  );
}

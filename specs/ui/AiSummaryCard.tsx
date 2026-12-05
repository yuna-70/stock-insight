import { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { cn } from './cn';

export interface AiSummaryCardProps {
  summary: string | null;
  evidence: string[];
  isVerified: boolean;
  className?: string;
}

export function AiSummaryCard({ summary, evidence, isVerified, className }: AiSummaryCardProps) {
  const [showEvidence, setShowEvidence] = useState(false);

  return (
    <section
      className={cn(
        'space-y-3 rounded-2xl border border-neutral-200/80 bg-white p-4 shadow-xs',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600">
          <Sparkles className="h-3.5 w-3.5" />
          AI 공시 요약
        </span>
        {isVerified && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
            <CheckCircle2 className="h-3 w-3" />
            숫자 검증됨
          </span>
        )}
      </div>

      {summary ? (
        <p className="text-sm leading-relaxed text-neutral-800">{summary}</p>
      ) : (
        <p className="text-sm text-neutral-400">요약을 준비 중이에요.</p>
      )}

      {evidence.length > 0 && (
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setShowEvidence((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline"
          >
            DART 원문 근거 {showEvidence ? '접기' : `확인 (${evidence.length})`}
            {showEvidence ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>

          {showEvidence && (
            <ul className="mt-2 space-y-1.5 rounded-xl bg-neutral-50 p-3 text-xs leading-relaxed text-neutral-600">
              {evidence.map((line, idx) => (
                <li key={idx} className="tabular-nums">
                  “{line}”
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}

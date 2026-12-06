import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { cn } from '../../cn';

export interface ChatThinkingProps {
  /** 첫 단계에 보여줄 진행 문구 (예: "공시 자료 찾는 중이에요") */
  label?: string;
  className?: string;
}

const DEFAULT_LABELS = [
  '공시 자료 찾는 중이에요',
  '실적 숫자 확인하는 중이에요',
  '쉬운 말로 정리하는 중이에요',
] as const;

const STAGE_INTERVAL_MS = 3500;

export function ChatThinking({ label, className }: ChatThinkingProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStageIndex((prev) => (prev + 1) % DEFAULT_LABELS.length);
    }, STAGE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  const displayLabel = stageIndex === 0 && label ? label : DEFAULT_LABELS[stageIndex];

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn('inline-flex items-center gap-2 px-1 py-1', className)}
    >
      <span
        aria-hidden="true"
        className="h-2 w-2 shrink-0 rounded-full bg-faint motion-safe:animate-pulse"
      />
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={displayLabel}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.25, ease: 'easeOut' }}
          className="text-caption font-medium text-sub"
        >
          {displayLabel}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

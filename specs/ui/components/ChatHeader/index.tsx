import { useEffect, useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, type TargetAndTransition } from 'motion/react';
import { cn } from '../../cn';
import { BrandSymbol, type BrandSymbolPose } from '../../primitives/BrandSymbol';

export type ChatHeaderMood = 'idle' | 'thinking' | 'error';

export interface ChatHeaderProps {
  /** AI 닉네임 — title 미지정 시 `${assistantName}에게 물어보기`로 접근성 제목에 반영된다 */
  assistantName?: string;
  /** 헤더 제목 (접근성용 숨김 제목) */
  title?: string;
  /** 제목 아래 보조 문구 (하위 호환용) */
  subtitle?: string;
  /** 펫 상태 — 원형 Liquid Glass 크기를 유지한 채 표정·포즈만 전환한다 */
  mood?: ChatHeaderMood;
  /** 뒤로 가기 — 채팅을 열기 전 보던 화면으로 돌아간다 */
  onBack?: () => void;
  className?: string;
}

const THINKING_POSES: readonly BrandSymbolPose[] = ['searching', 'reading', 'writing'];

const STAGE_INTERVAL_MS = 3500;

const POSE_MOTION: Record<BrandSymbolPose, TargetAndTransition> = {
  idle: {
    y: [0, -1, 0],
    transition: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
  },
  searching: {
    rotate: [-3, 3, -3],
    transition: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
  },
  reading: {
    y: [0, 1, 0],
    transition: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
  },
  writing: {
    y: [0, -1.5, 0],
    transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
  },
  error: {
    y: [1.5, 2.5, 1.5],
    scaleY: [0.96, 0.93, 0.96],
    transition: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
  },
};

export function ChatHeader({
  assistantName = '젤리',
  title,
  mood = 'idle',
  onBack,
  className,
}: ChatHeaderProps) {
  const resolvedTitle = title ?? `${assistantName.trim() || '젤리'}에게 물어보기`;
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [poseIndex, setPoseIndex] = useState(0);
  const isThinking = mood === 'thinking';

  useEffect(() => {
    if (!isThinking) return;
    const timer = window.setInterval(() => {
      setPoseIndex((prev) => (prev + 1) % THINKING_POSES.length);
    }, STAGE_INTERVAL_MS);
    return () => {
      window.clearInterval(timer);
      setPoseIndex(0);
    };
  }, [isThinking]);

  const pose: BrandSymbolPose = isThinking
    ? THINKING_POSES[poseIndex]
    : mood === 'error'
      ? 'error'
      : 'idle';

  return (
    <header
      className={cn(
        'pointer-events-none grid grid-cols-[1fr_auto_1fr] items-center px-3 pt-[calc(var(--safe-area-top)+10px)] pb-2.5',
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

      <div className="liquid-glass pointer-events-auto flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full">
        <motion.span
          animate={prefersReducedMotion ? undefined : POSE_MOTION[pose]}
          className="relative flex h-11 w-11 shrink-0 items-center justify-center"
        >
          <AnimatePresence initial={false}>
            <motion.span
              key={pose}
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={
                prefersReducedMotion ? { duration: 0 } : { duration: 0.28, ease: 'easeOut' }
              }
              className="absolute inset-0 flex items-center justify-center"
            >
              <BrandSymbol size="lg" pose={pose} className="h-11 w-11" />
            </motion.span>
          </AnimatePresence>
        </motion.span>
        <h1 className="sr-only">{resolvedTitle}</h1>
      </div>

      <div aria-hidden="true" />
    </header>
  );
}

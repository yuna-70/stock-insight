import { useState, type ComponentProps, type KeyboardEvent } from 'react';
import { Story, Unstyled } from '@storybook/addon-docs/blocks';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface SpecStoryCase {
  /** 케이스 이름 (상단 칩 및 제목에 표시) */
  label: string;
  /** 선택적 보조 설명 */
  description?: string;
  /** Storybook Story export (예: S01Stories.Default) */
  of: ComponentProps<typeof Story>['of'];
}

export interface SpecStoryCarouselProps {
  cases: readonly SpecStoryCase[];
}

const SLIDE_OFFSET = 40;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? SLIDE_OFFSET : -SLIDE_OFFSET,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -SLIDE_OFFSET : SLIDE_OFFSET,
    opacity: 0,
  }),
};

export function SpecStoryCarousel({ cases }: SpecStoryCarouselProps) {
  const [[activeIndex, direction], setPage] = useState<[number, number]>([0, 1]);
  const prefersReducedMotion = useReducedMotion() ?? false;

  if (cases.length === 0) return null;

  const safeIndex = activeIndex < cases.length ? activeIndex : 0;
  const current = cases[safeIndex];
  const total = cases.length;

  const goPrev = () => setPage(([prev]) => [(prev - 1 + total) % total, -1]);
  const goNext = () => setPage(([prev]) => [(prev + 1) % total, 1]);
  const goTo = (nextIndex: number) => {
    if (nextIndex === safeIndex) return;
    setPage([nextIndex, nextIndex > safeIndex ? 1 : -1]);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
    ) {
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };

  return (
    <Unstyled>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="라이브 UI 상태 시뮬레이터"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="my-4 rounded-xl border border-line bg-bg/60 p-4 outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      >
        {/* 상단 케이스 칩 선택 바 */}
        <div className="mb-3 flex flex-wrap gap-1.5" role="tablist" aria-label="UI 상태 목록">
          {cases.map((item, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={item.label}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goTo(idx)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-primary text-primary-fg shadow-sm'
                    : 'border border-line bg-card text-sub hover:border-primary/40 hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* 현재 케이스 메타 헤더 */}
        <div className="mb-4 flex items-baseline justify-between gap-3 border-b border-line pb-2.5">
          <div className="min-w-0">
            <p className="text-sm font-bold text-ink">{current.label}</p>
            {current.description && (
              <p className="mt-0.5 text-xs text-sub">{current.description}</p>
            )}
          </div>
          <span className="shrink-0 rounded-full bg-card px-2.5 py-0.5 text-xs font-semibold text-sub tabular-nums">
            {safeIndex + 1} / {total}
          </span>
        </div>

        {/* 메인 스테이지: 이전 버튼 + 스토리 + 다음 버튼 */}
        <div className="flex items-center justify-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="이전 UI 케이스"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-card text-ink shadow-sm transition-colors hover:border-primary/40 hover:bg-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex min-w-0 justify-center overflow-hidden p-3">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={safeIndex}
                custom={direction}
                variants={prefersReducedMotion ? undefined : slideVariants}
                initial={prefersReducedMotion ? false : 'enter'}
                animate={prefersReducedMotion ? undefined : 'center'}
                exit={prefersReducedMotion ? undefined : 'exit'}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
                }
              >
                <Story of={current.of} />
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="다음 UI 케이스"
            className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-card text-ink shadow-sm transition-colors hover:border-primary/40 hover:bg-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* 하단 도트 인디케이터 */}
        <div className="mt-4 flex items-center justify-center gap-1.5">
          {cases.map((item, idx) => {
            const isActive = idx === safeIndex;
            return (
              <button
                key={item.label}
                type="button"
                aria-label={`${idx + 1}번 케이스: ${item.label}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => goTo(idx)}
                className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                  isActive ? 'w-6 bg-primary' : 'w-2 bg-line hover:bg-sub'
                }`}
              />
            );
          })}
        </div>
      </div>
    </Unstyled>
  );
}

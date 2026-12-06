import type { CSSProperties, ReactNode } from 'react';

export interface MobilePreviewFrameProps {
  children: ReactNode;
}

const PREVIEW_SAFE_AREA_STYLE = {
  '--safe-area-top': '44px',
  '--safe-area-bottom': '20px',
} as CSSProperties;

/**
 * Storybook 모바일 앱 웹뷰 프리뷰 프레임 (390×844)
 * - `--safe-area-top: 44px`, `--safe-area-bottom: 20px` 주입
 * - 상단 Status Bar + Dynamic Island, 하단 Home Indicator 목업 표시
 */
export function MobilePreviewFrame({ children }: MobilePreviewFrameProps) {
  return (
    <div
      style={PREVIEW_SAFE_AREA_STYLE}
      className="relative h-[844px] w-[390px] overflow-hidden rounded-[28px] border border-line bg-bg shadow-float"
    >
      {/* 상단 Status Bar 목업 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-50 flex h-[44px] items-center justify-between px-6 text-ink select-none"
      >
        <span className="text-[13px] font-semibold tracking-tight tabular-nums">9:41</span>
        <span className="h-[22px] w-[84px] rounded-full bg-ink/90" />
        <div className="flex items-center gap-1.5">
          {/* 신호 막대 */}
          <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor">
            <rect x="0" y="7" width="2.6" height="4" rx="0.8" />
            <rect x="4.2" y="5" width="2.6" height="6" rx="0.8" />
            <rect x="8.4" y="2.6" width="2.6" height="8.4" rx="0.8" />
            <rect x="12.6" y="0" width="2.6" height="11" rx="0.8" />
          </svg>
          {/* Wi-Fi */}
          <svg
            width="14"
            height="11"
            viewBox="0 0 16 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <path d="M1.5 4.2C5.2 1 10.8 1 14.5 4.2" />
            <path d="M4.2 7C6.4 5 9.6 5 11.8 7" />
            <circle cx="8" cy="10" r="1.2" fill="currentColor" stroke="none" />
          </svg>
          {/* 배터리 */}
          <svg width="22" height="11" viewBox="0 0 24 12" fill="none">
            <rect
              x="0.75"
              y="1"
              width="19.5"
              height="10"
              rx="2.6"
              stroke="currentColor"
              strokeWidth="1.3"
              opacity="0.45"
            />
            <rect x="2.5" y="2.7" width="16" height="6.6" rx="1.3" fill="currentColor" />
            <path
              d="M21.8 4.2V7.8C22.5 7.4 23 6.8 23 6C23 5.2 22.5 4.6 21.8 4.2Z"
              fill="currentColor"
              opacity="0.45"
            />
          </svg>
        </div>
      </div>

      {children}

      {/* 하단 Home Indicator 목업 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-1.5 z-50 flex justify-center"
      >
        <span className="h-1 w-[124px] rounded-full bg-ink/20" />
      </div>
    </div>
  );
}

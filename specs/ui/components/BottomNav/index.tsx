import { useId } from 'react';
import { Heart, Home, LayoutGrid, Newspaper, type LucideIcon } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../../cn';
import { BrandSymbol } from '../../primitives/BrandSymbol';

export type BottomNavTab = 'home' | 'news' | 'watchlist' | 'more';

export interface BottomNavProps {
  /** 현재 활성화된 탭 */
  activeTab: BottomNavTab;
  /** 좌우 4개 탭 클릭 핸들러 */
  onTabChange?: (tab: BottomNavTab) => void;
  /** 중앙 브랜드 심볼 버튼 클릭 핸들러 (추후 기능 연결 예정) */
  onSymbolClick?: () => void;
  /** 중앙 심볼 버튼 활성 표시 여부 */
  symbolActive?: boolean;
  /** 중앙 심볼 버튼 접근성 라벨 */
  symbolLabel?: string;
  /** 탭별 배지 표시 (boolean: 점, number: 숫자) */
  badges?: Partial<Record<BottomNavTab, number | boolean>>;
  /** 배치 방식 — 프로덕션 화면에서는 'fixed', 스토리북/프리뷰에서는 'static' 권장 */
  position?: 'fixed' | 'sticky' | 'static';
  className?: string;
}

interface NavItemConfig {
  id: BottomNavTab;
  label: string;
  icon: LucideIcon;
}

function NewsFilledIcon({ className }: { className?: string }) {
  const maskId = `news-filled-mask-${useId()}`;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <mask id={maskId}>
          <rect width="24" height="24" fill="white" />
          {/* Lucide Newspaper 내부 요소와 100% 동일한 좌표 */}
          <rect x="10" y="6" width="8" height="4" rx="1" fill="black" />
          <path d="M18 14h-8" stroke="black" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M15 18h-5" stroke="black" strokeWidth="2.1" strokeLinecap="round" />
        </mask>
      </defs>
      <path
        d="M8 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2V4a2 2 0 0 1 2-2Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}

const LEFT_TABS: readonly NavItemConfig[] = [
  { id: 'home', label: '홈', icon: Home },
  { id: 'news', label: '뉴스', icon: Newspaper },
];

const RIGHT_TABS: readonly NavItemConfig[] = [
  { id: 'watchlist', label: '관심', icon: Heart },
  { id: 'more', label: '더보기', icon: LayoutGrid },
];

interface TabButtonProps {
  item: NavItemConfig;
  isActive: boolean;
  badge?: number | boolean;
  pillLayoutId: string;
  prefersReducedMotion: boolean;
  onSelect?: (tab: BottomNavTab) => void;
}

function TabButton({
  item,
  isActive,
  badge,
  pillLayoutId,
  prefersReducedMotion,
  onSelect,
}: TabButtonProps) {
  const Icon = item.icon;
  const showDot = badge === true;
  const showCount = typeof badge === 'number' && badge > 0;

  return (
    <button
      type="button"
      onClick={() => onSelect?.(item.id)}
      aria-current={isActive ? 'page' : undefined}
      className={cn(
        'relative flex h-[50px] min-w-[56px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full px-1 transition-transform duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand active:scale-95',
        isActive ? 'text-ink' : 'text-faint hover:text-ink',
      )}
    >
      {isActive && (
        <motion.span
          layoutId={pillLayoutId}
          aria-hidden="true"
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { type: 'spring', stiffness: 420, damping: 32, mass: 0.85 }
          }
          className="pointer-events-none absolute inset-0 rounded-full bg-[var(--glass-active-pill)] shadow-[inset_0_1px_0_var(--glass-highlight)]"
        />
      )}

      <span className="relative z-10 flex items-center justify-center">
        {isActive && item.id === 'news' ? (
          <NewsFilledIcon className="h-[22px] w-[22px] transition-colors" />
        ) : (
          <Icon
            className="h-[22px] w-[22px] transition-colors"
            strokeWidth={isActive ? 2.1 : 1.85}
            fill={isActive ? 'currentColor' : 'none'}
          />
        )}

        {showDot && (
          <span
            aria-label="새 알림"
            className="absolute -top-0.5 -right-1 h-2 w-2 rounded-full bg-up ring-2 ring-[var(--card)]"
          />
        )}

        {showCount && (
          <span
            aria-label={`${badge}개`}
            className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] leading-none font-bold text-primary-fg tabular-nums shadow-xs"
          >
            {badge > 99 ? '99+' : badge}
          </span>
        )}
      </span>

      <span
        className={cn(
          'relative z-10 text-[11px] leading-none tracking-[-0.01em]',
          isActive ? 'font-bold' : 'font-medium',
        )}
      >
        {item.label}
      </span>
    </button>
  );
}

export function BottomNav({
  activeTab,
  onTabChange,
  onSymbolClick,
  symbolActive = false,
  symbolLabel = 'stock-insight 심볼',
  badges,
  position = 'static',
  className,
}: BottomNavProps) {
  const pillLayoutId = `bottom-nav-pill-${useId()}`;
  const prefersReducedMotion = useReducedMotion() ?? false;

  const positionClass =
    position === 'fixed'
      ? 'fixed inset-x-0 bottom-0 z-40'
      : position === 'sticky'
        ? 'sticky bottom-0 z-40'
        : 'relative';

  return (
    <nav
      aria-label="하단 내비게이션"
      className={cn(
        positionClass,
        'pointer-events-none mx-auto w-full max-w-[480px] px-3 pt-3 pb-[max(12px,env(safe-area-inset-bottom))]',
        className,
      )}
    >
      <div className="liquid-glass pointer-events-auto relative grid h-[62px] grid-cols-5 items-center rounded-full px-1.5">
        {/* 상단 스페큘러 글래스 광택 */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-white/80 to-transparent opacity-70"
        />

        {LEFT_TABS.map((item) => (
          <TabButton
            key={item.id}
            item={item}
            isActive={activeTab === item.id}
            badge={badges?.[item.id]}
            pillLayoutId={pillLayoutId}
            prefersReducedMotion={prefersReducedMotion}
            onSelect={onTabChange}
          />
        ))}

        {/* 중앙 브랜드 심볼 플로팅 버튼 */}
        <div className="relative flex items-center justify-center">
          <button
            type="button"
            onClick={onSymbolClick}
            aria-label={symbolLabel}
            aria-pressed={symbolActive || undefined}
            className={cn(
              'liquid-glass-symbol relative flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-full transition-transform duration-150 select-none hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95',
              symbolActive && 'ring-2 ring-primary/30',
            )}
          >
            <BrandSymbol size="md" className="h-9 w-9" />
          </button>
        </div>

        {RIGHT_TABS.map((item) => (
          <TabButton
            key={item.id}
            item={item}
            isActive={activeTab === item.id}
            badge={badges?.[item.id]}
            pillLayoutId={pillLayoutId}
            prefersReducedMotion={prefersReducedMotion}
            onSelect={onTabChange}
          />
        ))}
      </div>
    </nav>
  );
}

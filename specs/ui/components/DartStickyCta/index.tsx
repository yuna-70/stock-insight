import { ExternalLink } from 'lucide-react';
import { cn } from '../../cn';

export interface DartStickyCtaProps {
  href: string;
  label?: string;
  position?: 'fixed' | 'sticky' | 'static';
  className?: string;
}

export function DartStickyCta({
  href,
  label = 'DART 원문 보기',
  position = 'sticky',
  className,
}: DartStickyCtaProps) {
  const positionClass =
    position === 'fixed'
      ? 'fixed inset-x-0 bottom-0 z-40'
      : position === 'sticky'
        ? 'sticky bottom-0 z-30'
        : 'relative';

  return (
    <div
      className={cn(
        positionClass,
        'pointer-events-none mx-auto w-full max-w-[480px] px-4 pt-2 pb-[max(14px,var(--safe-area-bottom))]',
        className,
      )}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="liquid-glass pointer-events-auto inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border-0! px-5 text-body font-semibold text-ink shadow-[inset_0_1px_0_var(--glass-highlight),var(--shadow-float)]! transition-transform duration-150 hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]"
      >
        {label}
        <ExternalLink aria-hidden="true" className="h-4 w-4 text-sub" />
      </a>
    </div>
  );
}

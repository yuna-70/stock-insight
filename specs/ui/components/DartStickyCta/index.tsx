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
        'mx-auto w-full max-w-[480px] border-t border-line bg-bg/90 px-4 pt-3 pb-[max(14px,env(safe-area-inset-bottom))] backdrop-blur-md',
        className,
      )}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 text-body font-semibold text-primary-fg transition-all duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]"
      >
        {label}
        <ExternalLink className="h-4 w-4" />
      </a>
    </div>
  );
}

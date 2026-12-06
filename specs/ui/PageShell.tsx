import type { ReactNode } from 'react';
import { cn } from './cn';

export interface PageShellProps {
  children: ReactNode;
  className?: string;
}

export function PageShell({ children, className }: PageShellProps) {
  return (
    <main
      className={cn(
        'mx-auto min-h-dvh w-full max-w-[480px] space-y-4 px-4 pt-[calc(var(--safe-area-top)+16px)] pb-6',
        className,
      )}
    >
      {children}
    </main>
  );
}

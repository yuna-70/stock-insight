import type { ReactNode } from 'react';
import { cn } from './cn';

export interface PageShellProps {
  children: ReactNode;
  className?: string;
}

export function PageShell({ children, className }: PageShellProps) {
  return (
    <main className={cn('mx-auto min-h-dvh w-full max-w-md space-y-4 px-4 py-6', className)}>
      {children}
    </main>
  );
}

import type { ComponentProps } from 'react';
import { cn } from '../../cn';

export function Skeleton({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn('animate-pulse rounded-[8px] bg-track', className)}
      {...props}
    />
  );
}

import type { ComponentProps } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../cn';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-[6px] px-[7px] py-[2px] text-[11px] leading-[1.3] font-bold whitespace-nowrap tabular-nums',
  {
    variants: {
      variant: {
        type: 'bg-brand-soft text-brand',
        fix: 'bg-soft text-sub',
        ok: 'bg-ok-soft text-ok',
        up: 'bg-up-soft text-up',
        down: 'bg-down-soft text-down',
        warn: 'bg-warn-soft text-warn',
        muted: 'bg-soft text-faint',
      },
    },
    defaultVariants: {
      variant: 'type',
    },
  },
);

export interface BadgeProps extends ComponentProps<'span'>, VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

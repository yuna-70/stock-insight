import type { ComponentProps } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../cn';

const buttonVariants = cva(
  'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md text-body font-semibold whitespace-nowrap transition-all duration-150 select-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-fg hover:opacity-90',
        brand: 'bg-brand text-white hover:brightness-105',
        ink: 'bg-ink text-card hover:opacity-90',
        secondary: 'bg-soft text-ink hover:bg-track',
        outline: 'border border-line bg-card text-ink hover:bg-soft',
        ghost: 'text-sub hover:bg-soft hover:text-ink',
      },
      size: {
        default: 'h-11 px-4',
        sm: 'h-9 rounded-sm px-3 text-caption',
        lg: 'h-12 rounded-lg px-5 text-body',
        icon: 'h-11 w-11 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends ComponentProps<'button'>, VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, type = 'button', ...props }: ButtonProps) {
  return (
    <button
      data-slot="button"
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

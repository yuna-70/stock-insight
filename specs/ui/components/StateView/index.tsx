import type { ReactNode } from 'react';
import { cn } from '../../cn';
import { Button } from '../../primitives/Button';

export interface StateViewProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export function StateView({
  icon,
  title,
  description,
  actionLabel,
  onAction,
  className,
}: StateViewProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-lg border border-line bg-card px-5 py-10 text-center',
        className,
      )}
    >
      {icon && (
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-soft text-sub">
          {icon}
        </div>
      )}
      <p className="text-body font-semibold text-ink">{title}</p>
      {description && <p className="mt-1.5 max-w-[260px] text-caption text-sub">{description}</p>}
      {actionLabel && (
        <Button variant="secondary" size="sm" onClick={onAction} className="mt-4">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

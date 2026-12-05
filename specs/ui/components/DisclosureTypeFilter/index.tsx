import { cn } from '../../cn';
import { DISCLOSURE_TYPE_OPTIONS, type DisclosureTypeOption } from './options';

export interface DisclosureTypeFilterProps {
  value: DisclosureTypeOption;
  onChange?: (value: DisclosureTypeOption) => void;
  className?: string;
}

export function DisclosureTypeFilter({ value, onChange, className }: DisclosureTypeFilterProps) {
  return (
    <div
      role="radiogroup"
      aria-label="공시 유형 필터"
      className={cn('flex items-center gap-2 overflow-x-auto pb-0.5', className)}
    >
      {DISCLOSURE_TYPE_OPTIONS.map((option) => {
        const isActive = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onChange?.(option.value)}
            className={cn(
              'h-9 shrink-0 cursor-pointer rounded-full px-3.5 text-caption transition-all duration-150 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]',
              isActive
                ? 'bg-primary font-semibold text-primary-fg'
                : 'bg-soft font-medium text-sub hover:bg-track hover:text-ink',
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

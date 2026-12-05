import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { cn } from '../../cn';
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '../../primitives/Drawer';
import { DISCLOSURE_PERIOD_OPTIONS, getPeriodLabel, type DisclosurePeriodOption } from './options';

export interface PeriodOptionListProps {
  value: DisclosurePeriodOption;
  onSelect?: (period: DisclosurePeriodOption) => void;
  className?: string;
}

export function PeriodOptionList({ value, onSelect, className }: PeriodOptionListProps) {
  return (
    <ul role="listbox" aria-label="조회 기간 선택" className={cn('space-y-1 px-3 pb-2', className)}>
      {DISCLOSURE_PERIOD_OPTIONS.map((option) => {
        const isSelected = value === option.value;
        return (
          <li key={option.value}>
            <button
              type="button"
              role="option"
              aria-selected={isSelected}
              onClick={() => onSelect?.(option.value)}
              className={cn(
                'flex min-h-12 w-full cursor-pointer items-center justify-between rounded-md px-3.5 py-2.5 text-left transition-colors',
                isSelected ? 'bg-soft text-ink' : 'text-sub hover:bg-soft/60 hover:text-ink',
              )}
            >
              <div>
                <p className={cn('text-body', isSelected ? 'font-bold text-ink' : 'font-medium')}>
                  {option.label}
                </p>
                <p className="text-micro text-faint">{option.description}</p>
              </div>
              {isSelected && <Check className="h-4 w-4 shrink-0 text-ink" />}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export interface PeriodFilterBarProps {
  /** 조회된 전체 공시 건수 (로딩 중에는 undefined 전달 가능) */
  totalCount?: number;
  period: DisclosurePeriodOption;
  onPeriodChange?: (period: DisclosurePeriodOption) => void;
  className?: string;
}

export function PeriodFilterBar({
  totalCount,
  period,
  onPeriodChange,
  className,
}: PeriodFilterBarProps) {
  const [open, setOpen] = useState(false);

  const handleSelect = (next: DisclosurePeriodOption) => {
    onPeriodChange?.(next);
    setOpen(false);
  };

  return (
    <div className={cn('flex items-center justify-between gap-2', className)}>
      <span className="text-caption font-semibold text-sub tabular-nums">
        {totalCount !== undefined ? `${totalCount.toLocaleString('ko-KR')}건` : '불러오는 중'}
      </span>

      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger asChild>
          <button
            type="button"
            aria-label={`조회 기간 선택, 현재 ${getPeriodLabel(period)}`}
            className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-sm px-2 text-caption font-semibold text-ink transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {getPeriodLabel(period)}
            <ChevronDown className="h-4 w-4 text-sub" />
          </button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>조회 기간</DrawerTitle>
            <DrawerDescription>공시를 확인할 기간을 선택해 주세요.</DrawerDescription>
          </DrawerHeader>
          <PeriodOptionList value={period} onSelect={handleSelect} />
        </DrawerContent>
      </Drawer>
    </div>
  );
}

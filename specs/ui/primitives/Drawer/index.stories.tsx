import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Calendar, Check, ChevronDown } from 'lucide-react';
import { Button } from '../Button';
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '.';

const PERIOD_OPTIONS = [
  { value: '1m', label: '최근 1개월' },
  { value: '3m', label: '최근 3개월' },
  { value: '6m', label: '최근 6개월' },
  { value: '1y', label: '최근 1년' },
] as const;

function PeriodBottomSheetDemo({ theme = 'light' }: { theme?: 'light' | 'dark' }) {
  const [open, setOpen] = useState(false);
  const [period, setPeriod] = useState<(typeof PERIOD_OPTIONS)[number]['value']>('3m');
  const currentLabel = PERIOD_OPTIONS.find((item) => item.value === period)?.label ?? '최근 3개월';

  return (
    <div
      data-theme={theme}
      className="flex w-[360px] flex-col items-center gap-4 rounded-[20px] border border-line bg-bg p-6 text-ink"
    >
      <p className="text-center text-xs text-faint">
        버튼을 눌러 바텀시트를 열고, 아래로 스와이프하거나 항목을 선택해 닫아 보세요.
      </p>

      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerTrigger asChild>
          <Button variant="secondary" size="sm" className="gap-1.5 rounded-full px-3.5">
            <Calendar className="h-3.5 w-3.5 text-sub" />
            <span>{currentLabel}</span>
            <ChevronDown className="h-3.5 w-3.5 text-faint" />
          </Button>
        </DrawerTrigger>
        <DrawerContent data-theme={theme}>
          <DrawerHeader>
            <DrawerTitle>조회 기간 선택</DrawerTitle>
            <DrawerDescription>오늘 기준으로 선택한 기간의 공시를 보여드려요.</DrawerDescription>
          </DrawerHeader>
          <div className="space-y-1 px-3 pb-2">
            {PERIOD_OPTIONS.map((option) => {
              const selected = option.value === period;
              return (
                <DrawerClose key={option.value} asChild>
                  <button
                    type="button"
                    onClick={() => setPeriod(option.value)}
                    className={`flex h-12 w-full cursor-pointer items-center justify-between rounded-[12px] px-3.5 text-[15px] transition-colors ${
                      selected
                        ? 'bg-brand-soft font-bold text-brand'
                        : 'font-medium text-ink hover:bg-soft'
                    }`}
                  >
                    <span>{option.label}</span>
                    {selected && <Check className="h-4 w-4 text-brand" />}
                  </button>
                </DrawerClose>
              );
            })}
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  );
}

const meta: Meta = {
  title: 'UI/Primitives/Drawer',
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj;

export const PeriodPickerLight: Story = {
  name: '기간 선택 바텀시트 (라이트)',
  render: () => <PeriodBottomSheetDemo theme="light" />,
};

export const PeriodPickerDark: Story = {
  name: '기간 선택 바텀시트 (다크)',
  render: () => <PeriodBottomSheetDemo theme="dark" />,
};

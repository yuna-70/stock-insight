import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { PeriodFilterBar } from './index';
import type { DisclosurePeriodOption } from './options';

const meta: Meta<typeof PeriodFilterBar> = {
  title: 'UI/Components/PeriodFilterBar',
  component: PeriodFilterBar,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof PeriodFilterBar>;

function InteractivePeriodBar() {
  const [period, setPeriod] = useState<DisclosurePeriodOption>('3m');
  return (
    <div className="w-[360px]">
      <PeriodFilterBar totalCount={14} period={period} onPeriodChange={setPeriod} />
    </div>
  );
}

export const Interactive: Story = {
  render: () => <InteractivePeriodBar />,
};

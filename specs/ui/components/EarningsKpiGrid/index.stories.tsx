import type { Meta, StoryObj } from '@storybook/react-vite';
import { EarningsKpiGrid } from './index';

const meta: Meta<typeof EarningsKpiGrid> = {
  title: 'UI/Components/EarningsKpiGrid',
  component: EarningsKpiGrid,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div className="w-[360px]">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof EarningsKpiGrid>;

export const Default: Story = {
  args: {
    numbers: [
      {
        item: '매출액',
        scope: '당해실적',
        current: 860412,
        year_ago: 790987,
        year_ago_change_pct: 8.8,
      },
      {
        item: '영업이익',
        scope: '당해실적',
        current: 121580,
        year_ago: 91834,
        year_ago_change_pct: 32.4,
      },
    ],
  },
};

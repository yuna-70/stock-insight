import type { Meta, StoryObj } from '@storybook/react-vite';
import { FinancialNumbersTable } from './index';

const meta: Meta<typeof FinancialNumbersTable> = {
  title: 'UI/Components/FinancialNumbersTable',
  component: FinancialNumbersTable,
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
type Story = StoryObj<typeof FinancialNumbersTable>;

export const WithCumulativeToggle: Story = {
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
      {
        item: '당기순이익',
        scope: '당해실적',
        current: null,
        year_ago: null,
        year_ago_change_pct: null,
      },
      {
        item: '매출액',
        scope: '누계실적',
        current: 2341500,
        year_ago: 2152300,
        year_ago_change_pct: 8.8,
      },
      {
        item: '영업이익',
        scope: '누계실적',
        current: 298400,
        year_ago: 231900,
        year_ago_change_pct: 28.7,
      },
    ],
  },
};

export const EmptyNonEarnings: Story = {
  args: {
    numbers: [],
    isEarnings: false,
  },
};

export const EmptyEarnings: Story = {
  args: {
    numbers: [],
    isEarnings: true,
  },
};

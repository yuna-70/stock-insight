import type { Meta, StoryObj } from '@storybook/react-vite';
import { YoyComparisonChart } from './index';

const meta: Meta<typeof YoyComparisonChart> = {
  title: 'UI/Components/YoyComparisonChart',
  component: YoyComparisonChart,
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
type Story = StoryObj<typeof YoyComparisonChart>;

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
      {
        item: '법인세차감전이익',
        scope: '당해실적',
        current: 118420,
        year_ago: 95100,
        year_ago_change_pct: 24.5,
      },
      {
        item: '당기순이익',
        scope: '당해실적',
        current: 89200,
        year_ago: 94100,
        year_ago_change_pct: -5.2,
      },
    ],
  },
};

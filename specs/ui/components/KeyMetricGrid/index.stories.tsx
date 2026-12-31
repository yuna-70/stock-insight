import type { Meta, StoryObj } from '@storybook/react-vite';
import { KeyMetricGrid } from './index';

const meta: Meta<typeof KeyMetricGrid> = {
  title: 'UI/Components/KeyMetricGrid',
  component: KeyMetricGrid,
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
type Story = StoryObj<typeof KeyMetricGrid>;

/** 삼성전자 2026.10.29 현금ㆍ현물배당결정 (20261029800101) */
export const Dividend: Story = {
  args: {
    metrics: [
      { label: '1주당 배당금', value: 4601, unit: '원', sub_label: '보통주 기준' },
      { label: '배당 총액', value: 300030.24457217, unit: '억원', sub_label: '분기 현금배당' },
    ],
  },
};

/** 빈 목록이면 아무것도 그리지 않는다 */
export const Empty: Story = {
  args: {
    metrics: [],
  },
};

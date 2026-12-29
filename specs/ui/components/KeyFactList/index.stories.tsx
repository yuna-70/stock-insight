import type { Meta, StoryObj } from '@storybook/react-vite';
import { KeyFactList } from './index';

const meta: Meta<typeof KeyFactList> = {
  title: 'UI/Components/KeyFactList',
  component: KeyFactList,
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
type Story = StoryObj<typeof KeyFactList>;

/** 날짜(ISO)는 점으로, 날짜가 아닌 값은 그대로 */
export const Dividend: Story = {
  args: {
    facts: [
      { label: '배당 기준일', value: '2026-09-30' },
      { label: '시가배당률', value: '1.7%' },
      { label: '배당 구분', value: '분기배당' },
      { label: '배당 종류', value: '현금배당' },
      { label: '지급 예정일', value: '2026-11-27' },
    ],
  },
};

/** 빈 목록이면 아무것도 그리지 않는다 */
export const Empty: Story = {
  args: {
    facts: [],
  },
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { StockListHeader } from './index';

const meta: Meta<typeof StockListHeader> = {
  title: 'UI/Components/StockListHeader',
  component: StockListHeader,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div className="w-[360px] bg-bg px-4 py-2">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof StockListHeader>;

export const Default: Story = {
  args: {
    corpName: '삼성전자',
    stockCode: '005930',
    avatarLabel: '삼성',
    avatarColor: '#1b3a8c',
  },
};

export const FallbackHeader: Story = {
  args: {
    corpName: null,
    stockCode: null,
  },
};

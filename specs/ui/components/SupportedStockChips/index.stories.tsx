import type { Meta, StoryObj } from '@storybook/react-vite';
import { SupportedStockChips } from './index';

const meta: Meta<typeof SupportedStockChips> = {
  title: 'UI/Components/SupportedStockChips',
  component: SupportedStockChips,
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
type Story = StoryObj<typeof SupportedStockChips>;

export const Default: Story = {
  args: {
    stocks: [
      { stockCode: '000660', corpName: 'SK하이닉스', avatarLabel: 'SK', avatarColor: '#a61e34' },
      { stockCode: '005930', corpName: '삼성전자', avatarLabel: '삼성', avatarColor: '#1b3a8c' },
    ],
  },
};

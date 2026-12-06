import type { Meta, StoryObj } from '@storybook/react-vite';
import { DisclosureDetailHeader } from './index';

const meta: Meta<typeof DisclosureDetailHeader> = {
  title: 'UI/Components/DisclosureDetailHeader',
  component: DisclosureDetailHeader,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div className="w-[360px] bg-bg p-4">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DisclosureDetailHeader>;

export const Default: Story = {
  args: {
    corpName: '삼성전자',
    stockCode: '005930',
    avatarLabel: '삼성',
    avatarColor: '#1b3a8c',
  },
};

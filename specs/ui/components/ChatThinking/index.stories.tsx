import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChatThinking } from './index';

const meta: Meta<typeof ChatThinking> = {
  title: 'UI/Components/ChatThinking',
  component: ChatThinking,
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
type Story = StoryObj<typeof ChatThinking>;

export const Default: Story = {};

export const ReadingNumbers: Story = {
  args: {
    label: '실적 숫자 확인하는 중이에요',
  },
};

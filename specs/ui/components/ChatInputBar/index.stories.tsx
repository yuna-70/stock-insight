import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChatInputBar } from './index';

const meta: Meta<typeof ChatInputBar> = {
  title: 'UI/Components/ChatInputBar',
  component: ChatInputBar,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div className="w-[360px] bg-bg">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ChatInputBar>;

export const Default: Story = {};

export const Typed: Story = {
  args: {
    defaultValue: 'SK하이닉스 배당 얼마야?',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

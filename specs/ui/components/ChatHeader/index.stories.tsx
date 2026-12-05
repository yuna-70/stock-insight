import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChatHeader } from './index';

const meta: Meta<typeof ChatHeader> = {
  title: 'UI/Components/ChatHeader',
  component: ChatHeader,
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
type Story = StoryObj<typeof ChatHeader>;

export const Default: Story = {};

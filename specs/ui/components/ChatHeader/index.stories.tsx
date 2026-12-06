import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChatHeader, type ChatHeaderMood } from './index';

const meta: Meta<typeof ChatHeader> = {
  title: 'UI/Components/ChatHeader',
  component: ChatHeader,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    mood: {
      control: 'inline-radio',
      options: ['idle', 'thinking', 'error'],
    },
  },
  decorators: [
    (Story) => (
      <div className="w-[390px] bg-bg py-2">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ChatHeader>;

export const Default: Story = {};

export const Thinking: Story = {
  args: {
    mood: 'thinking',
  },
};

export const ErrorMood: Story = {
  name: 'Error',
  args: {
    mood: 'error',
  },
};

export const Interactive: Story = {
  name: '상태 전환 시뮬레이터',
  render: function InteractiveChatHeader() {
    const [mood, setMood] = useState<ChatHeaderMood>('idle');
    const moods: ChatHeaderMood[] = ['idle', 'thinking', 'error'];

    return (
      <div className="space-y-4">
        <ChatHeader mood={mood} />
        <div className="flex justify-center gap-2">
          {moods.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setMood(item)}
              className={`cursor-pointer rounded-full px-3 py-1 text-caption font-medium transition-colors ${
                mood === item
                  ? 'bg-primary text-primary-fg'
                  : 'border border-line bg-card text-sub hover:bg-soft'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    );
  },
};

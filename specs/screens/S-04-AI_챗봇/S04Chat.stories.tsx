import type { Meta, StoryObj } from '@storybook/react-vite';
import { chatConversationFixtures, chatExamplesFixture } from './fixtures';
import { S04ChatScreen } from './S04ChatScreen';

const meta: Meta<typeof S04ChatScreen> = {
  title: 'Screens/S-04 AI 챗봇/Preview',
  component: S04ChatScreen,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div className="h-[844px] w-[390px] overflow-hidden rounded-[28px] border border-line bg-bg shadow-float">
        <Story />
      </div>
    ),
  ],
  args: {
    messages: chatConversationFixtures.empty,
    examples: chatExamplesFixture,
    status: 'default',
  },
};

export default meta;
type Story = StoryObj<typeof S04ChatScreen>;

export const Empty: Story = {};

export const Thinking: Story = {
  args: {
    messages: chatConversationFixtures.thinking,
    status: 'thinking',
    thinkingLabel: '실적 공시 찾는 중이에요',
  },
};

export const Answered: Story = {
  args: {
    messages: chatConversationFixtures.answered,
  },
};

export const Restored: Story = {
  args: {
    messages: chatConversationFixtures.restored,
  },
};

export const Clarify: Story = {
  args: {
    messages: chatConversationFixtures.clarify,
  },
};

export const Refused: Story = {
  args: {
    messages: chatConversationFixtures.refused,
  },
};

export const UnknownCompany: Story = {
  args: {
    messages: chatConversationFixtures.unknownCompany,
  },
};

export const Error: Story = {
  args: {
    messages: chatConversationFixtures.thinking,
    status: 'error',
  },
};

export const RateLimited: Story = {
  args: {
    messages: chatConversationFixtures.answered,
    status: 'rateLimited',
  },
};

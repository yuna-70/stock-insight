import type { Meta, StoryObj } from '@storybook/react-vite';
import { MobilePreviewFrame } from '../../.storybook/MobilePreviewFrame';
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
      <MobilePreviewFrame>
        <Story />
      </MobilePreviewFrame>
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

export const Empty: Story = {
  name: '처음 화면',
};

export const Thinking: Story = {
  name: '생각 중',
  args: {
    messages: chatConversationFixtures.thinking,
    status: 'thinking',
    thinkingLabel: '실적 공시 찾는 중이에요',
  },
};

export const Answered: Story = {
  name: '답변 + 근거',
  args: {
    messages: chatConversationFixtures.answered,
  },
};

export const Restored: Story = {
  name: '복원된 대화',
  args: {
    messages: chatConversationFixtures.restored,
  },
};

export const Clarify: Story = {
  name: '되묻기',
  args: {
    messages: chatConversationFixtures.clarify,
  },
};

export const Refused: Story = {
  name: '판단 거절',
  args: {
    messages: chatConversationFixtures.refused,
  },
};

export const UnknownCompany: Story = {
  name: '모르는 회사',
  args: {
    messages: chatConversationFixtures.unknownCompany,
  },
};

export const Error: Story = {
  name: '오류',
  args: {
    messages: chatConversationFixtures.thinking,
    status: 'error',
  },
};

export const RateLimited: Story = {
  name: '사용 제한',
  args: {
    messages: chatConversationFixtures.answered,
    status: 'rateLimited',
  },
};

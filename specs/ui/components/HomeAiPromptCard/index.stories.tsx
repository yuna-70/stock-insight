import type { Meta, StoryObj } from '@storybook/react-vite';
import { HomeAiPromptCard } from './index';

const meta: Meta<typeof HomeAiPromptCard> = {
  title: 'UI/Components/HomeAiPromptCard',
  component: HomeAiPromptCard,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div className="w-[360px] bg-bg p-3">
        <Story />
      </div>
    ),
  ],
  args: {
    assistantName: '젤리',
    prompts: [
      '삼성전자 이번 3분기 실적 어땠어?',
      'SK하이닉스 영업이익이 얼마나 늘었어?',
      '배당 결정 공시는 뭘 봐야 해?',
    ],
  },
};

export default meta;
type Story = StoryObj<typeof HomeAiPromptCard>;

export const Default: Story = {
  name: '기본 상태',
};

export const WithNickname: Story = {
  name: '닉네임 설정',
  args: {
    assistantName: '공시봇',
  },
};

export const Loading: Story = {
  name: '로딩 상태',
  args: {
    status: 'loading',
  },
};

export const Error: Story = {
  name: '오류 상태',
  args: {
    status: 'error',
    onRetry: () => undefined,
  },
};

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
    prompts: [
      '삼성전자 이번 3분기 실적 어땠어?',
      'SK하이닉스 영업이익이 얼마나 늘었어?',
      '배당 결정 공시는 뭘 봐야 해?',
    ],
  },
};

export default meta;
type Story = StoryObj<typeof HomeAiPromptCard>;

export const Default: Story = {};

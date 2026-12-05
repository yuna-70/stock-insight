import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChatMessage } from './index';

const meta: Meta<typeof ChatMessage> = {
  title: 'UI/Components/ChatMessage',
  component: ChatMessage,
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
type Story = StoryObj<typeof ChatMessage>;

export const UserQuestion: Story = {
  args: {
    message: {
      id: 'u1',
      role: 'user',
      content: '삼성전자 요즘 돈 잘 벌어?',
    },
  },
};

export const AnswerWithSources: Story = {
  args: {
    message: {
      id: 'a1',
      role: 'assistant',
      kind: 'answered',
      content:
        '삼성전자는 10월 29일에 3분기 실적을 발표했어요.\n장사해서 남긴 돈인 영업이익이 12조 1,580억원으로, 1년 전보다 32.4% 늘었어요.',
      sources: [
        {
          rceptNo: '20261029800087',
          corpName: '삼성전자',
          reportName: '연결재무제표기준영업(잠정)실적(공정공시)',
          dateLabel: '2026.10.29',
        },
      ],
    },
  },
};

export const Clarify: Story = {
  args: {
    message: {
      id: 'a2',
      role: 'assistant',
      kind: 'clarify',
      content: '어느 회사가 궁금하세요? 아래에서 골라도 되고, 회사 이름을 직접 적어도 돼요.',
      suggestions: ['삼성전자', 'SK하이닉스'],
    },
  },
};

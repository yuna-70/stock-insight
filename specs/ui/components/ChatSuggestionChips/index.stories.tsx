import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChatSuggestionChips } from './index';

const meta: Meta<typeof ChatSuggestionChips> = {
  title: 'UI/Components/ChatSuggestionChips',
  component: ChatSuggestionChips,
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
  args: {
    suggestions: ['삼성전자 요즘 어때?', 'SK하이닉스 돈 잘 벌어?', '배당이 뭐야?'],
  },
};

export default meta;
type Story = StoryObj<typeof ChatSuggestionChips>;

export const Default: Story = {};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

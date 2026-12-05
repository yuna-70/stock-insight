import type { Meta, StoryObj } from '@storybook/react-vite';
import { AlertCircle, Inbox } from 'lucide-react';
import { StateView } from './index';

const meta: Meta<typeof StateView> = {
  title: 'UI/Components/StateView',
  component: StateView,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof StateView>;

export const Empty: Story = {
  render: () => (
    <div className="w-[360px]">
      <StateView
        icon={<Inbox className="h-5 w-5" />}
        title="최근 90일 동안 올라온 공시가 없어요"
        description="새로운 공시가 올라오면 이곳에 바로 정리해 드릴게요."
      />
    </div>
  ),
};

export const Error: Story = {
  render: () => (
    <div className="w-[360px]">
      <StateView
        icon={<AlertCircle className="h-5 w-5" />}
        title="공시를 불러오지 못했어요"
        description="잠시 후 다시 시도해 주세요."
        actionLabel="다시 시도"
      />
    </div>
  ),
};

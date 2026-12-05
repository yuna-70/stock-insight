import type { Meta, StoryObj } from '@storybook/react-vite';
import { DartStickyCta } from './index';

const meta: Meta<typeof DartStickyCta> = {
  title: 'UI/Components/DartStickyCta',
  component: DartStickyCta,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div className="w-[360px]">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof DartStickyCta>;

export const Default: Story = {
  args: {
    href: 'https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261029800087',
    position: 'static',
  },
};

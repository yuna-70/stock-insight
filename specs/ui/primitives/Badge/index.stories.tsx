import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '.';

const meta: Meta<typeof Badge> = {
  title: 'UI/Primitives/Badge',
  component: Badge,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['type', 'fix', 'ok', 'up', 'down', 'warn', 'muted'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: {
    variant: 'type',
    children: '실적',
  },
};

export const AllVariantsLight: Story = {
  name: '전체 변형 (라이트)',
  render: () => (
    <div
      data-theme="light"
      className="flex flex-wrap gap-2 rounded-[16px] border border-line bg-card p-5"
    >
      <Badge variant="type">실적</Badge>
      <Badge variant="fix">정정</Badge>
      <Badge variant="ok">✓ 숫자 검증</Badge>
      <Badge variant="up">▲ 8.8%</Badge>
      <Badge variant="down">▼ 3.2%</Badge>
      <Badge variant="warn">정정 전 공시</Badge>
      <Badge variant="muted">준비 중</Badge>
    </div>
  ),
};

export const AllVariantsDark: Story = {
  name: '전체 변형 (다크)',
  render: () => (
    <div
      data-theme="dark"
      className="flex flex-wrap gap-2 rounded-[16px] border border-line bg-card p-5"
    >
      <Badge variant="type">실적</Badge>
      <Badge variant="fix">정정</Badge>
      <Badge variant="ok">✓ 숫자 검증</Badge>
      <Badge variant="up">▲ 8.8%</Badge>
      <Badge variant="down">▼ 3.2%</Badge>
      <Badge variant="warn">정정 전 공시</Badge>
      <Badge variant="muted">준비 중</Badge>
    </div>
  ),
};

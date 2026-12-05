import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChevronLeft } from 'lucide-react';
import { Button } from '.';

const meta: Meta<typeof Button> = {
  title: 'UI/Primitives/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'ink', 'secondary', 'outline', 'ghost'],
    },
    size: {
      control: 'select',
      options: ['default', 'sm', 'lg', 'icon'],
    },
    disabled: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    variant: 'primary',
    size: 'default',
    children: 'DART 원문 보기 ↗',
  },
};

export const VariantsLight: Story = {
  name: '변형 모음 (라이트)',
  render: () => (
    <div
      data-theme="light"
      className="flex w-[360px] flex-wrap items-center gap-2.5 rounded-[16px] border border-line bg-card p-5"
    >
      <Button variant="primary">DART 원문 보기 ↗</Button>
      <Button variant="ink" size="sm">
        전체
      </Button>
      <Button variant="secondary" size="sm">
        최근 3개월
      </Button>
      <Button variant="outline" size="sm">
        다시 시도
      </Button>
      <Button variant="ghost" size="icon" aria-label="뒤로 가기">
        <ChevronLeft className="h-5 w-5" />
      </Button>
    </div>
  ),
};

export const VariantsDark: Story = {
  name: '변형 모음 (다크)',
  render: () => (
    <div
      data-theme="dark"
      className="flex w-[360px] flex-wrap items-center gap-2.5 rounded-[16px] border border-line bg-card p-5"
    >
      <Button variant="primary">DART 원문 보기 ↗</Button>
      <Button variant="ink" size="sm">
        전체
      </Button>
      <Button variant="secondary" size="sm">
        최근 3개월
      </Button>
      <Button variant="outline" size="sm">
        다시 시도
      </Button>
      <Button variant="ghost" size="icon" aria-label="뒤로 가기">
        <ChevronLeft className="h-5 w-5" />
      </Button>
    </div>
  ),
};

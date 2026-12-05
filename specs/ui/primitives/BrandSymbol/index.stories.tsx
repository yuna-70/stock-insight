import type { Meta, StoryObj } from '@storybook/react-vite';
import { BrandSymbol } from '.';

const meta: Meta<typeof BrandSymbol> = {
  title: 'UI/Primitives/BrandSymbol',
  component: BrandSymbol,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg', 'xl'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof BrandSymbol>;

export const Default: Story = {
  args: {
    size: 'lg',
    alt: 'stock-insight 심볼',
  },
};

export const SizesLight: Story = {
  name: '크기 모음 (라이트)',
  render: () => (
    <div
      data-theme="light"
      className="flex items-center gap-4 rounded-[18px] border border-line bg-card p-6"
    >
      <BrandSymbol size="sm" />
      <BrandSymbol size="md" />
      <BrandSymbol size="lg" />
      <BrandSymbol size="xl" />
    </div>
  ),
};

export const SizesDark: Story = {
  name: '크기 모음 (다크)',
  render: () => (
    <div
      data-theme="dark"
      className="flex items-center gap-4 rounded-[18px] border border-line bg-card p-6"
    >
      <BrandSymbol size="sm" />
      <BrandSymbol size="md" />
      <BrandSymbol size="lg" />
      <BrandSymbol size="xl" />
    </div>
  ),
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { BrandSymbol, type BrandSymbolPose } from '.';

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
    pose: {
      control: 'inline-radio',
      options: ['idle', 'searching', 'reading', 'writing', 'error'],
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

const ALL_POSES: readonly { pose: BrandSymbolPose; label: string }[] = [
  { pose: 'idle', label: '기본' },
  { pose: 'searching', label: '공시 탐색' },
  { pose: 'reading', label: '숫자 확인' },
  { pose: 'writing', label: '쉬운 정리' },
  { pose: 'error', label: '오류·슬픔' },
];

export const Poses: Story = {
  name: '표정·포즈 모음',
  render: () => (
    <div className="flex items-center gap-5 rounded-[18px] border border-line bg-card p-6">
      {ALL_POSES.map(({ pose, label }) => (
        <div key={pose} className="flex flex-col items-center gap-2">
          <BrandSymbol size="xl" pose={pose} />
          <span className="text-micro font-medium text-sub">{label}</span>
        </div>
      ))}
    </div>
  ),
};

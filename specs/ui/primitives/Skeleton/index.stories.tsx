import type { Meta, StoryObj } from '@storybook/react-vite';
import { Skeleton } from '.';

function DisclosureSkeletonList({ theme = 'light' }: { theme?: 'light' | 'dark' }) {
  return (
    <div
      data-theme={theme}
      className="w-[360px] space-y-3 rounded-[20px] border border-line bg-bg p-4"
    >
      {[0, 1, 2].map((item) => (
        <div key={item} className="space-y-2.5 rounded-[14px] border border-line bg-card p-4">
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-11 rounded-[6px]" />
            <Skeleton className="h-4 w-12" />
          </div>
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      ))}
    </div>
  );
}

const meta: Meta<typeof Skeleton> = {
  title: 'UI/Primitives/Skeleton',
  component: Skeleton,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Light: Story = {
  name: '공시 카드 스켈레톤 (라이트)',
  render: () => <DisclosureSkeletonList theme="light" />,
};

export const Dark: Story = {
  name: '공시 카드 스켈레톤 (다크)',
  render: () => <DisclosureSkeletonList theme="dark" />,
};

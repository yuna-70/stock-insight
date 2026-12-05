import type { Meta, StoryObj } from '@storybook/react-vite';
import { HomeHeader } from './index';

const meta: Meta<typeof HomeHeader> = {
  title: 'UI/Components/HomeHeader',
  component: HomeHeader,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof HomeHeader>;

export const Default: Story = {
  render: () => (
    <div className="w-[360px] bg-bg p-4">
      <HomeHeader lastUpdatedLabel="12.04 16:10 기준" />
    </div>
  ),
};

export const WithoutTimestamp: Story = {
  render: () => (
    <div className="w-[360px] bg-bg p-4">
      <HomeHeader lastUpdatedLabel={null} />
    </div>
  ),
};

import type { Meta, StoryObj } from '@storybook/react-vite';
import { DisclaimerFooter } from './index';

const meta: Meta<typeof DisclaimerFooter> = {
  title: 'UI/Components/DisclaimerFooter',
  component: DisclaimerFooter,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof DisclaimerFooter>;

export const Default: Story = {
  render: () => (
    <div className="w-[360px] rounded-lg border border-line bg-bg px-4">
      <DisclaimerFooter />
    </div>
  ),
};

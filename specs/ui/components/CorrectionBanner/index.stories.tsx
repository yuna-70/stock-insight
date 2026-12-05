import type { Meta, StoryObj } from '@storybook/react-vite';
import { CorrectionBanner } from './index';

const meta: Meta<typeof CorrectionBanner> = {
  title: 'UI/Components/CorrectionBanner',
  component: CorrectionBanner,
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
type Story = StoryObj<typeof CorrectionBanner>;

export const Superseded: Story = {
  args: {
    variant: 'superseded',
    correctionDateLabel: '11.02',
  },
};

export const FinalVersion: Story = {
  args: {
    variant: 'final',
    correctionDateLabel: '11.02',
  },
};

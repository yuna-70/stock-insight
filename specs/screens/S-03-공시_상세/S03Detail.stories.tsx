import type { Meta, StoryObj } from '@storybook/react-vite';
import { AiSummaryCard } from '../../ui';
import { disclosureDetailFixtures } from './fixtures';

const meta: Meta<typeof AiSummaryCard> = {
  title: 'Screens/S-03 공시 상세/AiSummaryCard',
  component: AiSummaryCard,
  decorators: [
    (Story) => (
      <div className="w-[360px]">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof AiSummaryCard>;

export const Default: Story = {
  args: {
    summary: disclosureDetailFixtures.default.summary,
    evidence: disclosureDetailFixtures.default.evidence,
    isVerified: true,
  },
};

export const NoSummary: Story = {
  args: {
    summary: disclosureDetailFixtures.noSummary.summary,
    evidence: disclosureDetailFixtures.noSummary.evidence,
    isVerified: false,
  },
};

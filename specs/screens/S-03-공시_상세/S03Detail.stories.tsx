import type { Meta, StoryObj } from '@storybook/react-vite';
import { disclosureDetailFixtures } from './fixtures';
import { S03DetailScreen } from './S03DetailScreen';

const meta: Meta<typeof S03DetailScreen> = {
  title: 'Screens/S-03 공시 상세/Preview',
  component: S03DetailScreen,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div className="w-[390px] overflow-hidden rounded-[28px] border border-line bg-bg shadow-float">
        <Story />
      </div>
    ),
  ],
  args: {
    detail: disclosureDetailFixtures.default,
    status: 'default',
    defaultTab: 'summary',
  },
};

export default meta;
type Story = StoryObj<typeof S03DetailScreen>;

export const Default: Story = {};

export const DarkMode: Story = {
  decorators: [
    (Story) => (
      <div data-theme="dark" className="dark">
        <Story />
      </div>
    ),
  ],
};

export const NumbersTab: Story = {
  args: {
    defaultTab: 'numbers',
  },
};

export const CorrectionSuperseded: Story = {
  args: {
    detail: disclosureDetailFixtures.superseded,
  },
};

export const CorrectionFinal: Story = {
  args: {
    detail: disclosureDetailFixtures.correctionFinal,
  },
};

export const NoSummary: Story = {
  args: {
    detail: disclosureDetailFixtures.noSummary,
  },
};

export const NoNumbersNonEarnings: Story = {
  args: {
    detail: disclosureDetailFixtures.noSummary,
    defaultTab: 'numbers',
  },
};

export const NoNumbersEarnings: Story = {
  args: {
    detail: disclosureDetailFixtures.noNumbersEarnings,
    defaultTab: 'numbers',
  },
};

export const Loading: Story = {
  args: {
    status: 'loading',
  },
};

export const NotFound: Story = {
  args: {
    status: 'notFound',
    detail: null,
  },
};

export const Error: Story = {
  args: {
    status: 'error',
    detail: null,
  },
};

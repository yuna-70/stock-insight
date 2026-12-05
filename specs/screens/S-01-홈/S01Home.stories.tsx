import type { Meta, StoryObj } from '@storybook/react-vite';
import { s01HomeFixtures } from './fixtures';
import { S01HomeScreen } from './S01HomeScreen';

const meta: Meta<typeof S01HomeScreen> = {
  title: 'Screens/S-01 홈/Preview',
  component: S01HomeScreen,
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
    lastUpdatedLabel: s01HomeFixtures.lastUpdatedLabel,
    weeklyCount: s01HomeFixtures.weeklyCount,
    disclosures: s01HomeFixtures.recentDisclosures,
    supportedStocks: s01HomeFixtures.supportedStocks,
    searchCandidates: s01HomeFixtures.searchCandidates,
    status: 'default',
    showBottomNav: true,
  },
};

export default meta;
type Story = StoryObj<typeof S01HomeScreen>;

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

export const SearchDropdown: Story = {
  args: {
    defaultSearchQuery: '삼성',
    forceSearchDropdown: true,
  },
};

export const UnsupportedStock: Story = {
  args: {
    defaultSearchQuery: '카카오',
    defaultUnsupportedStock: {
      stockCode: '035720',
      corpName: '카카오',
      isSupported: false,
    },
  },
};

export const NoSearchMatch: Story = {
  args: {
    defaultSearchQuery: '테슬라',
    forceSearchDropdown: true,
  },
};

export const Loading: Story = {
  args: {
    status: 'loading',
    weeklyCount: 0,
  },
};

export const Empty: Story = {
  args: {
    status: 'empty',
    disclosures: [],
    weeklyCount: 0,
  },
};

export const Error: Story = {
  args: {
    status: 'error',
    disclosures: [],
    weeklyCount: 0,
  },
};

export const WithoutTimestamp: Story = {
  args: {
    lastUpdatedLabel: null,
  },
};

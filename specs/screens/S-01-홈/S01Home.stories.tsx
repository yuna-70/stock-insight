import type { Meta, StoryObj } from '@storybook/react-vite';
import { MobilePreviewFrame } from '../../.storybook/MobilePreviewFrame';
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
      <MobilePreviewFrame>
        <Story />
      </MobilePreviewFrame>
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

export const Default: Story = {
  name: '기본 상태',
};

export const SearchDropdown: Story = {
  name: '검색 드롭다운',
  args: {
    defaultSearchQuery: '삼성',
    forceSearchDropdown: true,
  },
};

export const UnsupportedStock: Story = {
  name: '미지원 종목 안내',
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
  name: '검색 결과 없음',
  args: {
    defaultSearchQuery: '테슬라',
    forceSearchDropdown: true,
  },
};

export const Loading: Story = {
  name: '로딩 상태',
  args: {
    status: 'loading',
    weeklyCount: 0,
  },
};

export const Empty: Story = {
  name: '빈 상태',
  args: {
    status: 'empty',
    disclosures: [],
    weeklyCount: 0,
  },
};

export const Error: Story = {
  name: '오류 상태',
  args: {
    status: 'error',
    disclosures: [],
    weeklyCount: 0,
  },
};

export const WithoutTimestamp: Story = {
  name: '수집 시각 없음',
  args: {
    lastUpdatedLabel: null,
  },
};

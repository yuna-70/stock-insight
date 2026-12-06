import type { Meta, StoryObj } from '@storybook/react-vite';
import { MobilePreviewFrame } from '../../.storybook/MobilePreviewFrame';
import { s02StockDetailFixtures } from './fixtures';
import { S02StockDetailScreen } from './S02StockDetailScreen';

const meta: Meta<typeof S02StockDetailScreen> = {
  title: 'Screens/S-02 종목 상세/Preview',
  component: S02StockDetailScreen,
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
    corpName: s02StockDetailFixtures.stock.corpName,
    stockCode: s02StockDetailFixtures.stock.stockCode,
    avatarLabel: s02StockDetailFixtures.stock.avatarLabel,
    avatarColor: s02StockDetailFixtures.stock.avatarColor,
    disclosures: s02StockDetailFixtures.disclosures,
    news: s02StockDetailFixtures.news,
    assistantName: '젤리',
    aiPrompt: s02StockDetailFixtures.aiPrompt,
    status: 'default',
    newsStatus: 'default',
    defaultTab: 'disclosures',
    defaultType: 'all',
    defaultPeriod: '3m',
    isEndOfList: true,
  },
};

export default meta;
type Story = StoryObj<typeof S02StockDetailScreen>;

export const Default: Story = {
  name: '기본 상태 (공시 탭)',
};

export const NewsTab: Story = {
  name: '뉴스 탭 (v2)',
  args: {
    defaultTab: 'news',
  },
};

export const NewsEmpty: Story = {
  name: '뉴스 탭 (빈 상태)',
  args: {
    defaultTab: 'news',
    news: [],
  },
};

export const FilteredByEarnings: Story = {
  name: '공시 유형 필터 (실적)',
  args: {
    defaultType: '실적',
  },
};

export const PeriodSheetOpen: Story = {
  name: '기간 선택 시트',
  args: {
    showPeriodSheetPreview: true,
  },
};

export const Loading: Story = {
  name: '로딩 상태',
  args: {
    status: 'loading',
  },
};

export const EmptyAll: Story = {
  name: '빈 상태 (전체 0건)',
  args: {
    status: 'empty',
    aiPrompt: null,
    disclosures: [],
    defaultType: 'all',
    defaultPeriod: '3m',
  },
};

export const NotFound: Story = {
  name: '찾을 수 없음 (404)',
  args: {
    status: 'notFound',
    disclosures: [],
  },
};

export const Error: Story = {
  name: '오류 상태',
  args: {
    status: 'error',
    disclosures: [],
  },
};

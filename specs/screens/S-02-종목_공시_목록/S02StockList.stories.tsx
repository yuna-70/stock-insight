import type { Meta, StoryObj } from '@storybook/react-vite';
import { MobilePreviewFrame } from '../../.storybook/MobilePreviewFrame';
import { s02StockListFixtures } from './fixtures';
import { S02StockListScreen } from './S02StockListScreen';

const meta: Meta<typeof S02StockListScreen> = {
  title: 'Screens/S-02 종목 공시 목록/Preview',
  component: S02StockListScreen,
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
    corpName: s02StockListFixtures.stock.corpName,
    stockCode: s02StockListFixtures.stock.stockCode,
    avatarLabel: s02StockListFixtures.stock.avatarLabel,
    avatarColor: s02StockListFixtures.stock.avatarColor,
    disclosures: s02StockListFixtures.disclosures,
    status: 'default',
    defaultType: 'all',
    defaultPeriod: '3m',
    isEndOfList: true,
  },
};

export default meta;
type Story = StoryObj<typeof S02StockListScreen>;

export const Default: Story = {
  name: '기본 상태',
};

export const FilteredByEarnings: Story = {
  name: '유형 필터 (실적)',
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
    disclosures: [],
    defaultType: 'all',
    defaultPeriod: '3m',
  },
};

export const EmptyFiltered: Story = {
  name: '빈 상태 (필터 0건)',
  args: {
    status: 'empty',
    disclosures: [],
    defaultType: '주주환원',
    defaultPeriod: '1m',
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

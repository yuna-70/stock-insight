import type { Meta, StoryObj } from '@storybook/react-vite';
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
      <div className="w-[390px] overflow-hidden rounded-[28px] border border-line bg-bg shadow-float">
        <Story />
      </div>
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

export const FilteredByEarnings: Story = {
  args: {
    defaultType: '실적',
  },
};

export const PeriodSheetOpen: Story = {
  args: {
    showPeriodSheetPreview: true,
  },
};

export const Loading: Story = {
  args: {
    status: 'loading',
  },
};

export const EmptyAll: Story = {
  args: {
    status: 'empty',
    disclosures: [],
    defaultType: 'all',
    defaultPeriod: '3m',
  },
};

export const EmptyFiltered: Story = {
  args: {
    status: 'empty',
    disclosures: [],
    defaultType: '주주환원',
    defaultPeriod: '1m',
  },
};

export const NotFound: Story = {
  args: {
    status: 'notFound',
    disclosures: [],
  },
};

export const Error: Story = {
  args: {
    status: 'error',
    disclosures: [],
  },
};

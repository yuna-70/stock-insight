import type { Meta, StoryObj } from '@storybook/react-vite';
import { StockSearchBar, type StockSearchResult } from './index';

const SAMPLE_CANDIDATES: StockSearchResult[] = [
  {
    stockCode: '005930',
    corpName: '삼성전자',
    isSupported: true,
    avatarLabel: '삼성',
    avatarColor: '#1b3a8c',
  },
  {
    stockCode: '000660',
    corpName: 'SK하이닉스',
    isSupported: true,
    avatarLabel: 'SK',
    avatarColor: '#a61e34',
  },
  { stockCode: '006400', corpName: '삼성SDI', isSupported: false },
  { stockCode: '207940', corpName: '삼성바이오로직스', isSupported: false },
  { stockCode: '035420', corpName: 'NAVER', isSupported: false },
  { stockCode: '035720', corpName: '카카오', isSupported: false },
];

const SUPPORTED_STOCKS = SAMPLE_CANDIDATES.filter((s) => s.isSupported);

const meta: Meta<typeof StockSearchBar> = {
  title: 'UI/Components/StockSearchBar',
  component: StockSearchBar,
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
type Story = StoryObj<typeof StockSearchBar>;

export const Default: Story = {
  args: {
    candidates: SAMPLE_CANDIDATES,
    supportedStocks: SUPPORTED_STOCKS,
  },
};

export const WithDropdownResults: Story = {
  args: {
    candidates: SAMPLE_CANDIDATES,
    supportedStocks: SUPPORTED_STOCKS,
    defaultValue: '삼성',
    forceDropdownOpen: true,
  },
};

export const UnsupportedInline: Story = {
  args: {
    candidates: SAMPLE_CANDIDATES,
    supportedStocks: SUPPORTED_STOCKS,
    defaultValue: '카카오',
    defaultUnsupportedStock: { stockCode: '035720', corpName: '카카오', isSupported: false },
  },
};

export const NoMatch: Story = {
  args: {
    candidates: SAMPLE_CANDIDATES,
    supportedStocks: SUPPORTED_STOCKS,
    defaultValue: '테슬라',
    forceDropdownOpen: true,
  },
};

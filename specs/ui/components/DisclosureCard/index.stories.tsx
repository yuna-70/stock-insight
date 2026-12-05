import type { Meta, StoryObj } from '@storybook/react-vite';
import { DisclosureCard, DisclosureCardSkeleton } from './index';

const meta: Meta<typeof DisclosureCard> = {
  title: 'UI/Components/DisclosureCard',
  component: DisclosureCard,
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
type Story = StoryObj<typeof DisclosureCard>;

export const Default: Story = {
  args: {
    corpName: '삼성전자',
    avatarLabel: '삼성',
    avatarColor: '#1b3a8c',
    typeLabel: '실적',
    title: '연결재무제표기준영업(잠정)실적(공정공시)',
    summaryLine:
      '3분기 매출 79조 1,000억원(+17.4%), 영업이익 9조 1,800억원으로 전년 대비 큰 폭 증가',
    dateLabel: '오늘',
  },
};

export const Correction: Story = {
  args: {
    corpName: 'SK하이닉스',
    avatarLabel: 'SK',
    avatarColor: '#a61e34',
    typeLabel: '실적',
    isCorrection: true,
    title: '영업(잠정)실적(공정공시)',
    summaryLine: 'HBM3E 출하 확대 영향으로 영업이익 7조 300억원 기록, 역대 최대 분기 실적 달성',
    dateLabel: '어제',
  },
};

export const NoSummary: Story = {
  args: {
    corpName: '삼성전자',
    avatarLabel: '삼성',
    avatarColor: '#1b3a8c',
    typeLabel: '주주환원',
    title: '현금·현물배당 결정',
    summaryLine: null,
    dateLabel: '10.29',
  },
};

export const WithoutCompany: Story = {
  args: {
    showCompany: false,
    typeLabel: '회사계획',
    title: '단일판매·공급계약 체결',
    summaryLine: '글로벌 고객사와 차세대 반도체 공급 계약 체결, 계약금액 1조 4,200억원 규모',
    dateLabel: '10.15',
  },
};

export const LoadingSkeleton: Story = {
  render: () => (
    <div className="space-y-2.5">
      <DisclosureCardSkeleton />
      <DisclosureCardSkeleton />
    </div>
  ),
};

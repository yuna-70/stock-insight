import type { Meta, StoryObj } from '@storybook/react-vite';
import { AiSummaryCard } from './index';

const meta: Meta<typeof AiSummaryCard> = {
  title: 'UI/Components/AiSummaryCard',
  component: AiSummaryCard,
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
type Story = StoryObj<typeof AiSummaryCard>;

export const Default: Story = {
  args: {
    headline: '3분기 영업이익 12조 1,580억원, 전년 대비 32.4% 증가',
    summary:
      '3분기 매출액은 86조 412억원으로 1년 전보다 8.8% 늘었고, 영업이익은 12조 1,580억원으로 32.4% 증가했습니다. 직전 분기와 비교해도 매출과 이익 모두 두 자릿수 성장세를 이어갔습니다.',
    evidence: [
      '매출액: 당기 860,412억원 / 전년동기 790,987억원 (+8.8%)',
      '영업이익: 당기 121,580억원 / 전년동기 91,834억원 (+32.4%)',
    ],
    isVerified: true,
  },
};

export const EvidenceExpanded: Story = {
  args: {
    ...Default.args,
    defaultEvidenceOpen: true,
  },
};

export const NoSummary: Story = {
  args: {
    summary: null,
    evidence: [],
    isVerified: false,
  },
};

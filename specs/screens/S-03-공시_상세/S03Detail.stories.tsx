import type { Meta, StoryObj } from '@storybook/react-vite';
import { MobilePreviewFrame } from '../../.storybook/MobilePreviewFrame';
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
      <MobilePreviewFrame>
        <Story />
      </MobilePreviewFrame>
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

export const Default: Story = {
  name: '기본 상태',
};

export const NumbersTab: Story = {
  name: '숫자 표 탭',
  args: {
    defaultTab: 'numbers',
  },
};

export const CorrectionSuperseded: Story = {
  name: '정정 과거 공시',
  args: {
    detail: disclosureDetailFixtures.superseded,
  },
};

export const CorrectionFinal: Story = {
  name: '정정 최종본',
  args: {
    detail: disclosureDetailFixtures.correctionFinal,
  },
};

export const NoSummary: Story = {
  name: '요약 없음',
  args: {
    detail: disclosureDetailFixtures.noSummary,
  },
};

export const NoNumbersNonEarnings: Story = {
  name: '숫자 표 없음 (비실적)',
  args: {
    detail: disclosureDetailFixtures.noSummary,
    defaultTab: 'numbers',
  },
};

export const NoNumbersEarnings: Story = {
  name: '숫자 표 없음 (실적)',
  args: {
    detail: disclosureDetailFixtures.noNumbersEarnings,
    defaultTab: 'numbers',
  },
};

export const Loading: Story = {
  name: '로딩 상태',
  args: {
    status: 'loading',
  },
};

export const NotFound: Story = {
  name: '404 상태',
  args: {
    status: 'notFound',
    detail: null,
  },
};

export const Error: Story = {
  name: '오류 상태',
  args: {
    status: 'error',
    detail: null,
  },
};

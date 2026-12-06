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
    assistantName: '젤리',
  },
};

export default meta;
type Story = StoryObj<typeof S03DetailScreen>;

export const Default: Story = {
  name: '기본 상태 (실적)',
};

export const Dividend: Story = {
  name: '주주환원 (배당 결정)',
  args: {
    detail: disclosureDetailFixtures.dividend,
  },
};

export const NoSummary: Story = {
  name: '요약 없음',
  args: {
    detail: disclosureDetailFixtures.noSummary,
  },
};

export const NoNumbersEarnings: Story = {
  name: '숫자 표 없음 (실적)',
  args: {
    detail: disclosureDetailFixtures.noNumbersEarnings,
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

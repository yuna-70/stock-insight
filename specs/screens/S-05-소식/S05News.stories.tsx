import type { Meta, StoryObj } from '@storybook/react-vite';
import { MobilePreviewFrame } from '../../.storybook/MobilePreviewFrame';
import { s05NewsFixtures } from './fixtures';
import { S05NewsScreen } from './S05NewsScreen';

const meta: Meta<typeof S05NewsScreen> = {
  title: 'Screens/S-05 소식/Preview',
  component: S05NewsScreen,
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
    items: s05NewsFixtures.items,
    status: 'default',
    defaultKind: 'all',
    isEndOfList: true,
    showBottomNav: true,
  },
};

export default meta;
type Story = StoryObj<typeof S05NewsScreen>;

export const Default: Story = {
  name: '기본 상태 (통합 피드)',
};

export const Loading: Story = {
  name: '로딩 상태',
  args: {
    status: 'loading',
  },
};

export const Empty: Story = {
  name: '빈 상태',
  args: {
    status: 'empty',
    items: [],
  },
};

export const Error: Story = {
  name: '오류 상태',
  args: {
    status: 'error',
    items: [],
  },
};

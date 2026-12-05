import type { Meta, StoryObj } from '@storybook/react-vite';
import { CompanyAvatar } from './index';

const meta: Meta<typeof CompanyAvatar> = {
  title: 'UI/Components/CompanyAvatar',
  component: CompanyAvatar,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof CompanyAvatar>;

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <div className="flex flex-col items-center gap-1.5">
        <CompanyAvatar label="삼성" color="#1b3a8c" size="sm" />
        <span className="text-micro text-faint">sm · 36px</span>
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <CompanyAvatar label="삼성" color="#1b3a8c" size="md" />
        <span className="text-micro text-faint">md · 40px</span>
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <CompanyAvatar label="삼성" color="#1b3a8c" size="lg" />
        <span className="text-micro text-faint">lg · 44px</span>
      </div>
    </div>
  ),
};

export const Palette: Story = {
  render: () => (
    <div className="flex items-center gap-3">
      <CompanyAvatar label="삼성" color="#1b3a8c" />
      <CompanyAvatar label="SK" color="#a61e34" />
      <CompanyAvatar label="NA" color="#03a94d" />
      <CompanyAvatar label="현대" color="#002c5f" />
      <CompanyAvatar label="LG" color="#a50034" />
      <CompanyAvatar label="기본" />
    </div>
  ),
};

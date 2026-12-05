import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { DisclosureTypeFilter } from './index';
import type { DisclosureTypeOption } from './options';

const meta: Meta<typeof DisclosureTypeFilter> = {
  title: 'UI/Components/DisclosureTypeFilter',
  component: DisclosureTypeFilter,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof DisclosureTypeFilter>;

function InteractiveFilter() {
  const [selected, setSelected] = useState<DisclosureTypeOption>('all');
  return (
    <div className="w-[360px]">
      <DisclosureTypeFilter value={selected} onChange={setSelected} />
    </div>
  );
}

export const Interactive: Story = {
  render: () => <InteractiveFilter />,
};

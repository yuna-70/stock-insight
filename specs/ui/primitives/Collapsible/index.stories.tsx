import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '.';

function EvidenceCollapsibleDemo({ theme = 'light' }: { theme?: 'light' | 'dark' }) {
  const [open, setOpen] = useState(false);

  return (
    <div data-theme={theme} className="w-[360px] rounded-[18px] bg-brand-soft p-4 text-ink">
      <p className="text-sm leading-relaxed text-sub">
        3분기 매출액은 86조 412억원으로 1년 전보다 8.8% 늘었어요.
      </p>

      <Collapsible open={open} onOpenChange={setOpen} className="mt-3">
        <CollapsibleTrigger className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-brand hover:underline">
          <span>원문에서 확인하기</span>
          {open ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </CollapsibleTrigger>
        <CollapsibleContent className="mt-2.5 space-y-1.5 rounded-[12px] bg-card p-3 text-xs leading-relaxed text-sub">
          <p className="font-bold text-ink">원문 문장</p>
          <p className="tabular-nums">“당기 매출액 860,412억원, 전년동기 대비 8.8% 증가”</p>
          <p className="pt-1 text-[11px] text-faint">DART 원문 그대로예요</p>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}

const meta: Meta = {
  title: 'UI/Primitives/Collapsible',
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj;

export const Light: Story = {
  name: '원문 근거 펼치기 (라이트)',
  render: () => <EvidenceCollapsibleDemo theme="light" />,
};

export const Dark: Story = {
  name: '원문 근거 펼치기 (다크)',
  render: () => <EvidenceCollapsibleDemo theme="dark" />,
};

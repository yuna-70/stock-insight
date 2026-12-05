import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '.';

function DetailTabsDemo({ theme = 'light' }: { theme?: 'light' | 'dark' }) {
  return (
    <div
      data-theme={theme}
      className="w-[360px] overflow-hidden rounded-[18px] border border-line bg-card text-ink"
    >
      <Tabs defaultValue="summary">
        <TabsList>
          <TabsTrigger value="summary">요약</TabsTrigger>
          <TabsTrigger value="numbers">숫자 표</TabsTrigger>
        </TabsList>
        <TabsContent value="summary" className="p-4 pt-1 text-sm leading-relaxed text-sub">
          AI 공시 요약과 핵심 숫자 카드, 1년 전 비교 막대가 표시되는 영역입니다.
        </TabsContent>
        <TabsContent value="numbers" className="p-4 pt-1 text-sm leading-relaxed text-sub">
          단위 억원 · 증감은 1년 전 대비 실적 표가 표시되는 영역입니다.
        </TabsContent>
      </Tabs>
    </div>
  );
}

const meta: Meta = {
  title: 'UI/Primitives/Tabs',
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj;

export const Light: Story = {
  name: '요약 / 숫자 표 탭 (라이트)',
  render: () => <DetailTabsDemo theme="light" />,
};

export const Dark: Story = {
  name: '요약 / 숫자 표 탭 (다크)',
  render: () => <DetailTabsDemo theme="dark" />,
};

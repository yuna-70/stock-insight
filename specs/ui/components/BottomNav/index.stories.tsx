import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { BottomNav, type BottomNavProps, type BottomNavTab } from '.';

const SAMPLE_FEED = [
  {
    code: '005930',
    corp: '삼성전자',
    avatarBg: '#1b3a8c',
    short: '삼성',
    type: '실적',
    date: '10.29',
    summary: '3분기 영업이익이 9조 1,834억원으로 1년 전보다 277.4% 늘었어요.',
  },
  {
    code: '000660',
    corp: 'SK하이닉스',
    avatarBg: '#a61e34',
    short: 'SK',
    type: '실적',
    date: '10.24',
    summary: 'HBM 수요 확대로 매출액 17조 5,731억원, 영업이익 7조 300억원을 기록했어요.',
  },
  {
    code: '005930',
    corp: '삼성전자',
    avatarBg: '#1b3a8c',
    short: '삼성',
    type: '주주환원',
    date: '10.15',
    summary: '보통주 1주당 361원의 분기 현금배당을 결정했어요.',
  },
  {
    code: '000660',
    corp: 'SK하이닉스',
    avatarBg: '#a61e34',
    short: 'SK',
    type: '회사계획',
    date: '09.30',
    summary: '청주 M15X 신규 팹 설비 투자에 5조 3,000억원을 집행할 계획이에요.',
  },
];

function InteractivePhoneFrame({
  theme = 'light',
  initialTab = 'home',
  badges,
}: {
  theme?: 'light' | 'dark';
  initialTab?: BottomNavTab;
  badges?: BottomNavProps['badges'];
}) {
  const [activeTab, setActiveTab] = useState<BottomNavTab>(initialTab);
  const [symbolActive, setSymbolActive] = useState(false);
  const [lastEvent, setLastEvent] = useState<string>('홈 탭 선택됨');

  return (
    <div
      data-theme={theme}
      className="relative flex h-[540px] w-[390px] flex-col overflow-hidden rounded-[32px] border border-line bg-bg text-ink shadow-xl"
    >
      {/* 상단 상태 요약 바 */}
      <div className="flex items-center justify-between border-b border-line bg-card px-5 py-3.5">
        <span className="text-[15px] font-bold tracking-tight">stock-insight</span>
        <span className="rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand">
          {lastEvent}
        </span>
      </div>

      {/* 스크롤 가능한 콘텐츠 영역 (Liquid Glass 투과 확인용) */}
      <div className="flex-1 space-y-3 overflow-y-auto px-4 pt-4 pb-28">
        <div className="rounded-[18px] bg-brand-soft p-4">
          <p className="text-xs font-bold text-brand">Liquid Glass 하단 내비바 프리뷰</p>
          <p className="mt-1 text-sm leading-relaxed text-ink">
            아래로 스크롤하면서 카드가 하단 내비바 뒤로 자연스럽게 비치는지 확인해 보세요.
          </p>
        </div>

        {SAMPLE_FEED.map((item, idx) => (
          <article
            key={`${item.code}-${idx}`}
            className="rounded-[16px] border border-line bg-card p-4"
          >
            <div className="flex items-center gap-2.5">
              <span
                style={{ backgroundColor: item.avatarBg }}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] text-xs font-bold text-white"
              >
                {item.short}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-sm font-bold text-ink">{item.corp}</span>
                  <span className="rounded-[6px] bg-brand-soft px-1.5 py-0.5 text-[11px] font-bold text-brand">
                    {item.type}
                  </span>
                </div>
                <span className="text-xs text-faint">{item.date}</span>
              </div>
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-sub">{item.summary}</p>
          </article>
        ))}

        <p className="pt-2 text-center text-xs text-faint">
          투자 권유가 아니며, 판단의 근거는 원문 공시를 확인하세요.
        </p>
      </div>

      {/* 플로팅 Liquid Glass 하단 내비바 */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <BottomNav
          activeTab={activeTab}
          badges={badges}
          symbolActive={symbolActive}
          onTabChange={(tab) => {
            setSymbolActive(false);
            setActiveTab(tab);
            setLastEvent(`${tab} 탭 선택됨`);
          }}
          onSymbolClick={() => {
            setSymbolActive((prev) => !prev);
            setLastEvent('중앙 심볼 클릭 (연결 예정)');
          }}
        />
      </div>
    </div>
  );
}

const meta: Meta<typeof BottomNav> = {
  title: 'UI/Components/BottomNav',
  component: BottomNav,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    activeTab: {
      control: 'inline-radio',
      options: ['home', 'news', 'watchlist', 'more'],
    },
    position: {
      control: 'inline-radio',
      options: ['static', 'sticky', 'fixed'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof BottomNav>;

export const LightInteractive: Story = {
  name: '라이트 모드 (인터랙티브)',
  render: () => <InteractivePhoneFrame theme="light" />,
};

export const DarkInteractive: Story = {
  name: '다크 모드 (인터랙티브)',
  render: () => <InteractivePhoneFrame theme="dark" />,
};

export const WithBadges: Story = {
  name: '배지 포함 상태',
  render: () => (
    <InteractivePhoneFrame theme="light" initialTab="home" badges={{ news: true, watchlist: 2 }} />
  ),
};

export const StandaloneControls: Story = {
  name: '단독 컴포넌트 (Controls)',
  args: {
    activeTab: 'home',
    symbolActive: false,
    badges: { news: true, watchlist: 2 },
    position: 'static',
  },
  decorators: [
    (Story) => (
      <div className="w-[390px] rounded-3xl bg-gradient-to-br from-indigo-100 via-bg to-sky-100 p-4 pt-8">
        <Story />
      </div>
    ),
  ],
};

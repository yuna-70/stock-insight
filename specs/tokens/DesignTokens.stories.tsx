import type { Meta, StoryObj } from '@storybook/react-vite';

const NEUTRAL_TOKENS = [
  { name: '--bg', label: '배경', className: 'bg-bg' },
  { name: '--card', label: '카드', className: 'bg-card' },
  { name: '--soft', label: '보조', className: 'bg-soft' },
  { name: '--line', label: '구분선', className: 'bg-line' },
  { name: '--faint', label: '캡션', className: 'bg-faint' },
  { name: '--sub', label: '보조 글자', className: 'bg-sub' },
  { name: '--ink', label: '본문 / 블랙', className: 'bg-ink' },
] as const;

const SEMANTIC_TOKENS = [
  { name: '--primary', label: 'Primary', className: 'bg-primary' },
  { name: '--brand', label: 'AI / 링크', className: 'bg-brand' },
  { name: '--up', label: '상승 (▲)', className: 'bg-up' },
  { name: '--down', label: '하락 (▼)', className: 'bg-down' },
  { name: '--ok', label: '숫자 검증', className: 'bg-ok' },
  { name: '--warn', label: '정정 경고', className: 'bg-warn' },
] as const;

const RADIUS_TOKENS = [
  { name: 'xs', px: '6px', usage: '칩 · 태그', className: 'rounded-xs' },
  { name: 'sm', px: '10px', usage: '작은 버튼 · 스켈레톤', className: 'rounded-sm' },
  { name: 'md', px: '12px', usage: '기본 버튼 · 검색바', className: 'rounded-md' },
  { name: 'lg', px: '16px', usage: '공시 카드 · AI 요약', className: 'rounded-lg' },
  { name: 'xl', px: '24px', usage: '바텀시트 상단', className: 'rounded-xl' },
  { name: 'full', px: '9999px', usage: '필 · Liquid Glass 바', className: 'rounded-full' },
] as const;

function TokenBoard({ theme }: { theme: 'light' | 'dark' }) {
  return (
    <div
      data-theme={theme}
      className="w-[760px] max-w-full space-y-8 rounded-xl border border-line bg-bg p-6 text-ink"
    >
      <header className="flex items-center justify-between border-b border-line pb-4">
        <div>
          <h2 className="text-title font-bold">
            stock-insight Design Tokens ({theme === 'light' ? 'Light' : 'Dark'})
          </h2>
          <p className="mt-0.5 text-caption text-sub">
            화이트 &amp; 블랙 모노크롬 + Pretendard 5단계 + Radius 6단계 + 3단계 Elevation
          </p>
        </div>
      </header>

      {/* 1. Colors */}
      <section className="space-y-4">
        <h3 className="text-body font-bold">1. 컬러 팔레트</h3>
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-7">
          {NEUTRAL_TOKENS.map((t) => (
            <div key={t.name} className="space-y-1.5">
              <div className={`h-12 w-full rounded-md border border-line ${t.className}`} />
              <p className="text-micro font-bold text-ink">{t.label}</p>
              <p className="font-mono text-[10px] text-faint">{t.name}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {SEMANTIC_TOKENS.map((t) => (
            <div key={t.name} className="space-y-1.5">
              <div className={`h-12 w-full rounded-md border border-line ${t.className}`} />
              <p className="text-micro font-bold text-ink">{t.label}</p>
              <p className="font-mono text-[10px] text-faint">{t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Typography */}
      <section className="space-y-3">
        <h3 className="text-body font-bold">2. 타이포그래피 (Pretendard 5단계)</h3>
        <div className="divide-y divide-line rounded-lg border border-line bg-card px-4 shadow-card">
          <div className="flex items-baseline justify-between gap-4 py-3">
            <span className="text-display font-bold">86조 412억원</span>
            <span className="shrink-0 font-mono text-micro text-faint">display · 22px Bold</span>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-3">
            <span className="text-title font-bold">삼성전자 공시 목록</span>
            <span className="shrink-0 font-mono text-micro text-faint">title · 18px Bold</span>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-3">
            <span className="text-body font-normal">
              3분기 영업이익이 9조 1,834억원으로 1년 전보다 277.4% 늘었어요.
            </span>
            <span className="shrink-0 font-mono text-micro text-faint">body · 15px</span>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-3">
            <span className="text-caption text-sub">
              단위 억원 · 증감은 1년 전 대비 · 2026.10.29
            </span>
            <span className="shrink-0 font-mono text-micro text-faint">caption · 13px</span>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-3">
            <span className="text-micro font-bold text-faint">실적 · 정정 · 숫자 검증 · 홈</span>
            <span className="shrink-0 font-mono text-micro text-faint">micro · 11px</span>
          </div>
        </div>
      </section>

      {/* 3. Radius */}
      <section className="space-y-3">
        <h3 className="text-body font-bold">3. 모서리 둥글기 (Radius 6단계)</h3>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {RADIUS_TOKENS.map((r) => (
            <div
              key={r.name}
              className="flex flex-col items-center gap-2 rounded-lg border border-line bg-card p-3 shadow-card"
            >
              <div className={`h-11 w-11 border-2 border-ink bg-soft ${r.className}`} />
              <div className="text-center">
                <p className="text-micro font-bold text-ink">
                  {r.name} ({r.px})
                </p>
                <p className="mt-0.5 text-[10px] text-faint">{r.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Elevation */}
      <section className="space-y-3">
        <h3 className="text-body font-bold">4. 그림자 (Elevation 3단계)</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-lg border border-line bg-card p-4 shadow-card">
            <p className="text-caption font-bold">shadow-card</p>
            <p className="mt-1 text-micro text-faint">일반 공시·KPI 카드</p>
          </div>
          <div className="rounded-lg border border-line bg-card p-4 shadow-float">
            <p className="text-caption font-bold">shadow-float</p>
            <p className="mt-1 text-micro text-faint">Liquid Glass 바 · 드롭다운</p>
          </div>
          <div className="rounded-lg border border-line bg-card p-4 shadow-sheet">
            <p className="text-caption font-bold">shadow-sheet</p>
            <p className="mt-1 text-micro text-faint">바텀시트 (Drawer)</p>
          </div>
        </div>
      </section>
    </div>
  );
}

const meta: Meta = {
  title: 'Foundation/Design Tokens',
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj;

export const LightMode: Story = {
  name: '라이트 모드',
  render: () => <TokenBoard theme="light" />,
};

export const DarkMode: Story = {
  name: '다크 모드',
  render: () => <TokenBoard theme="dark" />,
};

import { PageShell } from '@stock-insight/specs/ui';

export function WatchlistPage() {
  return (
    <PageShell className="space-y-2 pt-[calc(var(--safe-area-top)+16px)] pb-24">
      <h1 className="text-title font-bold text-ink">관심</h1>
      <p className="text-caption text-sub">4단계에서 지원 종목 및 관심 종목 목록을 연결합니다.</p>
    </PageShell>
  );
}

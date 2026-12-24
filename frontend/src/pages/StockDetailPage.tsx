import { PageShell } from '@stock-insight/specs/ui';

export function StockDetailPage() {
  return (
    <PageShell className="space-y-2 pt-[calc(var(--safe-area-top)+68px)] pb-6">
      <h1 className="text-title font-bold text-ink">종목 상세</h1>
      <p className="text-caption text-sub">4단계에서 종목별 공시 목록을 연결합니다.</p>
    </PageShell>
  );
}

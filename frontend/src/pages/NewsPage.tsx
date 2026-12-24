import { PageShell } from '@stock-insight/specs/ui';

export function NewsPage() {
  return (
    <PageShell className="space-y-2 pt-[calc(var(--safe-area-top)+16px)] pb-24">
      <h1 className="text-title font-bold text-ink">소식</h1>
      <p className="text-caption text-sub">2단계에서 통합 공시 피드를 연결합니다.</p>
    </PageShell>
  );
}

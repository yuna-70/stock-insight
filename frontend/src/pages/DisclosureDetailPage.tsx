import { PageShell } from '@stock-insight/specs/ui';

export function DisclosureDetailPage() {
  return (
    <PageShell className="space-y-2 pt-[calc(var(--safe-area-top)+68px)] pb-6">
      <h1 className="text-title font-bold text-ink">공시 상세</h1>
      <p className="text-caption text-sub">3단계에서 공시 상세 데이터를 연결합니다.</p>
    </PageShell>
  );
}

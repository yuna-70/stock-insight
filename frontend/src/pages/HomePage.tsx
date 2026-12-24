import { PageShell } from '@stock-insight/specs/ui';

export function HomePage() {
  return (
    <PageShell className="space-y-2 pt-[calc(var(--safe-area-top)+16px)] pb-24">
      <h1 className="text-title font-bold text-ink">홈</h1>
      <p className="text-caption text-sub">2단계에서 주요 소식 피드를 연결합니다.</p>
    </PageShell>
  );
}

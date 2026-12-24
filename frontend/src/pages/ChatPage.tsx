import { PageShell } from '@stock-insight/specs/ui';

export function ChatPage() {
  return (
    <PageShell className="space-y-2 pt-[calc(var(--safe-area-top)+68px)] pb-24">
      <h1 className="text-title font-bold text-ink">젤리 AI 챗봇</h1>
      <p className="text-caption text-sub">AI 챗봇(POST /ask) 연동은 준비 중이에요.</p>
    </PageShell>
  );
}

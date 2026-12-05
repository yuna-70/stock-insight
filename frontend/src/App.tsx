import { AiSummaryCard, PageShell } from '@stock-insight/specs/ui';
import { disclosureDetailFixtures } from '@stock-insight/specs/screens/S-03-공시_상세';

export function App() {
  const sample = disclosureDetailFixtures.default;

  return (
    <PageShell>
      <header className="space-y-1">
        <p className="text-xs font-semibold text-neutral-500">
          stock-insight · @specs 단방향 연결 확인
        </p>
        <h1 className="text-xl font-bold tracking-tight text-neutral-900">
          {sample.corp_name} ({sample.rcept_dt})
        </h1>
      </header>
      <AiSummaryCard
        summary={sample.summary}
        evidence={sample.evidence}
        isVerified={Boolean(sample.summary)}
      />
    </PageShell>
  );
}

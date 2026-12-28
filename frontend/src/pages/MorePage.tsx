import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BrandSymbol, DisclaimerFooter, PageShell } from '@stock-insight/specs/ui';

export function MorePage() {
  const navigate = useNavigate();

  return (
    <PageShell className="min-h-dvh space-y-5 pt-[calc(var(--safe-area-top)+16px)] pb-24">
      <h1 className="text-title font-bold text-ink">더보기</h1>

      {/* 서비스 소개 카드 */}
      <section
        aria-label="서비스 정보"
        className="space-y-4 rounded-lg bg-card p-4 shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]"
      >
        <div className="flex items-center gap-3">
          <BrandSymbol size="md" />
          <div className="min-w-0">
            <h2 className="text-body font-bold text-ink">stock-insight</h2>
            <p className="text-micro text-sub">어려운 공시를 초보자 눈높이로 쉽게 정리해 드려요</p>
          </div>
        </div>

        <div aria-hidden="true" className="h-px bg-line/60" />

        <dl className="space-y-2.5 text-caption">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-sub">데이터 출처</dt>
            <dd className="font-semibold text-ink">금융감독원 전자공시시스템(DART)</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-sub">지원 범위</dt>
            <dd className="font-semibold text-ink">실적 · 회사계획 · 주주환원 (v1)</dd>
          </div>
        </dl>
      </section>

      {/* 바로가기 */}
      <section aria-label="바로가기" className="space-y-2.5">
        <h2 className="text-caption font-semibold text-sub">바로가기</h2>
        <div className="overflow-hidden rounded-lg bg-card shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]">
          <button
            type="button"
            onClick={() => navigate('/news')}
            className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left text-body font-semibold text-ink transition-colors hover:bg-soft/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary active:bg-soft/70"
          >
            <span>주요 소식 보기</span>
            <ChevronRight aria-hidden="true" className="h-4 w-4 text-faint" />
          </button>
          <div aria-hidden="true" className="mx-4 h-px bg-line/60" />
          <button
            type="button"
            onClick={() => navigate('/watchlist')}
            className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left text-body font-semibold text-ink transition-colors hover:bg-soft/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary active:bg-soft/70"
          >
            <span>관심 · 지원 종목</span>
            <ChevronRight aria-hidden="true" className="h-4 w-4 text-faint" />
          </button>
        </div>
      </section>

      <DisclaimerFooter />
    </PageShell>
  );
}

import { useMemo } from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { AlertCircle, Inbox, Newspaper, RotateCw } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import type { RecentDisclosureItem } from '@stock-insight/specs/api';
import {
  DisclaimerFooter,
  DisclosureCard,
  DisclosureCardSkeleton,
  PageShell,
  StateView,
  cn,
} from '@stock-insight/specs/ui';
import { recentDisclosuresInfiniteQueryOptions } from '../api/disclosures';
import { useDelayedLoading } from '../hooks/useDelayedLoading';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { getCompanyAvatarMeta } from '../utils/companyMeta';
import {
  formatRelativeDate,
  getDisclosureTypeLabel,
  mapHighlights,
  stripCorrectionPrefix,
} from '../utils/disclosureMapper';

type NewsKindFilter = 'all' | 'disclosure' | 'news';

const KIND_FILTER_OPTIONS: readonly { value: NewsKindFilter; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'disclosure', label: '공시' },
  { value: 'news', label: '뉴스' },
];

function parseKindParam(value: string | null): NewsKindFilter {
  if (value === 'disclosure' || value === 'news') return value;
  return 'all';
}

export function NewsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedKind = parseKindParam(searchParams.get('kind'));
  const isNewsOnly = selectedKind === 'news';

  const query = useInfiniteQuery({
    ...recentDisclosuresInfiniteQueryOptions(undefined, 20),
    enabled: !isNewsOnly,
  });

  const showSkeleton = useDelayedLoading(query.isPending && !isNewsOnly);

  const items = useMemo<RecentDisclosureItem[]>(() => {
    if (!query.data) return [];
    const seen = new Set<string>();
    const merged: RecentDisclosureItem[] = [];
    for (const page of query.data.pages) {
      for (const item of page.disclosures) {
        if (seen.has(item.rcept_no)) continue;
        seen.add(item.rcept_no);
        merged.push(item);
      }
    }
    return merged;
  }, [query.data]);

  const sentinelRef = useIntersectionObserver<HTMLDivElement>({
    enabled:
      !isNewsOnly &&
      Boolean(query.hasNextPage) &&
      !query.isFetchingNextPage &&
      !query.isFetchNextPageError,
    onIntersect: () => {
      void query.fetchNextPage();
    },
  });

  const handleKindChange = (nextKind: NewsKindFilter) => {
    const nextParams = new URLSearchParams(searchParams);
    if (nextKind === 'all') {
      nextParams.delete('kind');
    } else {
      nextParams.set('kind', nextKind);
    }
    setSearchParams(nextParams, { replace: true });
  };

  return (
    <PageShell className="min-h-dvh space-y-4 pt-[calc(var(--safe-area-top)+16px)] pb-24">
      {/* 1. 타이틀 */}
      <h1 className="text-title font-bold text-ink">주요 소식</h1>

      {/* 2. 소식 종류 필터 (전체 · 공시 · 뉴스) */}
      <div role="group" aria-label="소식 종류 필터" className="flex items-center gap-1.5">
        {KIND_FILTER_OPTIONS.map((option) => {
          const active = selectedKind === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => handleKindChange(option.value)}
              className={cn(
                'cursor-pointer rounded-full px-3.5 py-1.5 text-caption font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                active
                  ? 'bg-primary text-primary-fg'
                  : 'bg-soft text-sub hover:bg-track/70 hover:text-ink',
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {/* 3. 뉴스 탭 단독 필터 (v1 미지원) */}
      {isNewsOnly && (
        <StateView
          icon={<Newspaper className="h-5 w-5" />}
          title="아직 준비된 뉴스가 없어요"
          description="종목 관련 뉴스 요약 피드는 순차적으로 준비하고 있어요."
          actionLabel="전체 소식 보기"
          onAction={() => handleKindChange('all')}
          className="border-0 bg-transparent"
        />
      )}

      {/* 4. 공시 피드 */}
      {!isNewsOnly && query.isPending && showSkeleton && (
        <div aria-busy="true" aria-label="주요 소식 불러오는 중" className="-mx-4">
          {[0, 1, 2, 3].map((index) => (
            <div key={index}>
              {index > 0 && <div aria-hidden="true" className="mx-4 h-px bg-line/60" />}
              <DisclosureCardSkeleton variant="row" className="bg-transparent" />
            </div>
          ))}
        </div>
      )}

      {!isNewsOnly && query.isError && items.length === 0 && (
        <StateView
          tone="error"
          icon={<AlertCircle className="h-5 w-5" />}
          title="소식을 불러오지 못했어요"
          description="네트워크 상태를 확인한 뒤 다시 시도해 주세요."
          actionLabel="다시 시도"
          onAction={() => void query.refetch()}
          className="border-0 bg-transparent"
        />
      )}

      {!isNewsOnly && !query.isPending && !query.isError && items.length === 0 && (
        <StateView
          icon={<Inbox className="h-5 w-5" />}
          title={selectedKind !== 'all' ? '조건에 맞는 소식이 없어요' : '아직 올라온 소식이 없어요'}
          description={
            selectedKind !== 'all'
              ? '필터를 초기화하면 전체 주요 소식을 볼 수 있어요.'
              : '새로운 공시가 올라오면 이곳에 바로 정리해 드릴게요.'
          }
          actionLabel={selectedKind !== 'all' ? '전체 소식 보기' : undefined}
          onAction={selectedKind !== 'all' ? () => handleKindChange('all') : undefined}
          className="border-0 bg-transparent"
        />
      )}

      {!isNewsOnly && items.length > 0 && (
        <div className="space-y-3">
          <div className="-mx-4">
            {items.map((item, index) => {
              const avatar = getCompanyAvatarMeta(item.stock_code, item.corp_name);
              return (
                <div key={item.rcept_no}>
                  {index > 0 && <div aria-hidden="true" className="mx-4 h-px bg-line/60" />}
                  <DisclosureCard
                    variant="row"
                    showCompany
                    showBadges
                    showOriginalTitle={false}
                    corpName={item.corp_name}
                    avatarLabel={avatar.avatarLabel}
                    avatarColor={avatar.avatarColor}
                    typeLabel={getDisclosureTypeLabel(item.type)}
                    isCorrection={item.is_correction}
                    title={stripCorrectionPrefix(item.report_nm)}
                    summaryLine={item.summary ?? null}
                    highlights={mapHighlights(item.highlights)}
                    dateLabel={formatRelativeDate(item.rcept_dt)}
                    onClick={() => navigate(`/disclosures/${item.rcept_no}`)}
                    className="bg-transparent"
                  />
                </div>
              );
            })}
          </div>

          <div ref={sentinelRef} aria-hidden="true" className="h-1" />

          {query.isFetchingNextPage && (
            <div aria-busy="true" aria-label="소식 더 불러오는 중" className="-mx-4">
              <DisclosureCardSkeleton variant="row" className="bg-transparent" />
              <div aria-hidden="true" className="mx-4 h-px bg-line/60" />
              <DisclosureCardSkeleton variant="row" className="bg-transparent" />
            </div>
          )}

          {query.isFetchNextPageError && (
            <div className="flex justify-center py-2">
              <button
                type="button"
                onClick={() => void query.fetchNextPage()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-soft px-3.5 py-2 text-caption font-semibold text-ink transition-colors hover:bg-track/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <RotateCw aria-hidden="true" className="h-3.5 w-3.5" />더 불러오기 실패 · 다시 시도
              </button>
            </div>
          )}

          {!query.hasNextPage && !query.isFetchingNextPage && !query.isFetchNextPageError && (
            <p className="py-2 text-center text-caption text-faint">더 이상 소식이 없어요</p>
          )}
        </div>
      )}

      {/* 5. 면책 문구 */}
      <DisclaimerFooter />
    </PageShell>
  );
}

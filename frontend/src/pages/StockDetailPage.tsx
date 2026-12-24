import { useEffect, useMemo } from 'react';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { AlertCircle, ArrowUpRight, Inbox, Newspaper, RotateCw, SearchX } from 'lucide-react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import type { DisclosureItem } from '@stock-insight/specs/api';
import {
  BrandSymbol,
  DisclaimerFooter,
  DisclosureCard,
  DisclosureCardSkeleton,
  DisclosureTypeFilter,
  PageShell,
  StateView,
  StockListHeader,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  type DisclosureTypeOption,
} from '@stock-insight/specs/ui';
import { isNotFoundError } from '../api/client';
import { stockDisclosuresInfiniteQueryOptions } from '../api/disclosures';
import { stocksQueryOptions } from '../api/stocks';
import { useDelayedLoading } from '../hooks/useDelayedLoading';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useWatchlist } from '../hooks/useWatchlist';
import { getCompanyAvatarMeta } from '../utils/companyMeta';
import {
  formatRelativeDate,
  fromApiDisclosureType,
  getDisclosureTypeLabel,
  mapHighlights,
  stripCorrectionPrefix,
  toApiDisclosureType,
} from '../utils/disclosureMapper';

type StockDetailTab = 'disclosures' | 'news';

function parseTabParam(value: string | null): StockDetailTab {
  return value === 'news' ? 'news' : 'disclosures';
}

export function StockDetailPage() {
  const { stockCode = '' } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { isWatchlisted, toggleWatchlist } = useWatchlist();

  const activeTab = parseTabParam(searchParams.get('tab'));
  const selectedType = fromApiDisclosureType(searchParams.get('type'));
  const apiType = toApiDisclosureType(selectedType);

  const disclosuresQuery = useInfiniteQuery(
    stockDisclosuresInfiniteQueryOptions(stockCode, apiType, 20),
  );
  const stocksQuery = useQuery(stocksQueryOptions());
  const showSkeleton = useDelayedLoading(disclosuresQuery.isPending);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [stockCode]);

  const isNotFound = !stockCode || isNotFoundError(disclosuresQuery.error);
  const isError = disclosuresQuery.isError && !isNotFound;

  const corpName = isNotFound
    ? null
    : (disclosuresQuery.data?.pages[0]?.corp_name ??
      stocksQuery.data?.stocks.find((stock) => stock.stock_code === stockCode)?.corp_name ??
      null);

  const avatar = corpName ? getCompanyAvatarMeta(stockCode, corpName) : undefined;
  const resolvedAiPrompt = corpName ? `요즘 ${corpName} 어때?` : '';

  const items = useMemo<DisclosureItem[]>(() => {
    if (!disclosuresQuery.data) return [];
    const seen = new Set<string>();
    const merged: DisclosureItem[] = [];
    for (const page of disclosuresQuery.data.pages) {
      for (const item of page.disclosures) {
        if (seen.has(item.rcept_no)) continue;
        seen.add(item.rcept_no);
        merged.push(item);
      }
    }
    return merged;
  }, [disclosuresQuery.data]);

  const sentinelRef = useIntersectionObserver<HTMLDivElement>({
    enabled:
      activeTab === 'disclosures' &&
      !isNotFound &&
      Boolean(disclosuresQuery.hasNextPage) &&
      !disclosuresQuery.isFetchingNextPage &&
      !disclosuresQuery.isFetchNextPageError,
    onIntersect: () => {
      void disclosuresQuery.fetchNextPage();
    },
  });

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate('/');
  };

  const handleTabChange = (nextTab: string) => {
    const tab = parseTabParam(nextTab);
    const nextParams = new URLSearchParams(searchParams);
    if (tab === 'disclosures') {
      nextParams.delete('tab');
    } else {
      nextParams.set('tab', tab);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleTypeChange = (nextType: DisclosureTypeOption) => {
    const nextParams = new URLSearchParams(searchParams);
    if (nextType === 'all') {
      nextParams.delete('type');
    } else {
      const nextApiType = toApiDisclosureType(nextType);
      if (nextApiType) {
        nextParams.set('type', nextApiType);
      } else {
        nextParams.delete('type');
      }
    }
    setSearchParams(nextParams, { replace: true });
  };

  return (
    <div className="relative min-h-dvh bg-bg text-ink">
      {/* 1. 상단 플로팅 Liquid Glass 종목 헤더 */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 mx-auto w-full max-w-[480px]">
        <StockListHeader
          corpName={corpName}
          stockCode={isNotFound ? null : stockCode}
          avatarLabel={avatar?.avatarLabel}
          avatarColor={avatar?.avatarColor}
          subtitleSuffix={null}
          fallbackTitle="종목 상세"
          isWatchlisted={isWatchlisted(stockCode)}
          onToggleWatchlist={isNotFound ? undefined : () => toggleWatchlist(stockCode)}
          onBack={handleBack}
        />
      </div>

      {/* 2. 본문 */}
      <PageShell className="min-h-dvh space-y-4 pt-[calc(var(--safe-area-top)+68px)] pb-6">
        {isNotFound ? (
          <div className="pt-8">
            <StateView
              icon={<SearchX className="h-5 w-5" />}
              title="찾을 수 없는 종목이에요"
              description="종목코드를 다시 확인하거나 다른 종목을 선택해 보세요."
              actionLabel="홈으로"
              onAction={() => navigate('/')}
              className="border-0 bg-transparent"
            />
          </div>
        ) : (
          <>
            {/* 젤리 질문 말풍선 배너 */}
            {corpName && (
              <button
                type="button"
                onClick={() => navigate(`/chat?q=${encodeURIComponent(resolvedAiPrompt)}`)}
                className="group flex min-h-14 w-full cursor-pointer items-center justify-between gap-2.5 rounded-2xl rounded-br-xs bg-soft/65 px-3.5 py-2.5 text-left transition-all duration-150 hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.99]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <BrandSymbol size="sm" pose="searching" className="h-7 w-7 shrink-0" />
                  <div className="min-w-0">
                    <span className="block truncate text-micro font-medium text-faint">
                      젤리에게 물어보기
                    </span>
                    <span className="block truncate text-caption font-semibold text-ink">
                      {resolvedAiPrompt}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-faint transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
                />
              </button>
            )}

            {/* 공시 / 뉴스 탭 */}
            <Tabs value={activeTab} onValueChange={handleTabChange} className="gap-3.5">
              <TabsList className="w-full justify-start gap-4 border-b-0 bg-transparent px-0 pt-1">
                <TabsTrigger
                  value="disclosures"
                  className="h-auto flex-none px-0 text-title font-bold text-faint/45 hover:text-sub data-[state=active]:text-ink data-[state=active]:after:hidden"
                >
                  공시
                </TabsTrigger>
                <TabsTrigger
                  value="news"
                  className="h-auto flex-none px-0 text-title font-bold text-faint/45 hover:text-sub data-[state=active]:text-ink data-[state=active]:after:hidden"
                >
                  뉴스
                </TabsTrigger>
              </TabsList>

              {/* 공시 탭 */}
              <TabsContent value="disclosures" className="mt-0 space-y-4">
                <DisclosureTypeFilter value={selectedType} onChange={handleTypeChange} />

                {disclosuresQuery.isPending && showSkeleton && (
                  <div className="-mx-4" aria-busy="true" aria-label="공시 목록 불러오는 중">
                    <DisclosureCardSkeleton
                      variant="row"
                      showCompany={false}
                      className="bg-transparent"
                    />
                    <div aria-hidden="true" className="mx-4 h-px bg-line/60" />
                    <DisclosureCardSkeleton
                      variant="row"
                      showCompany={false}
                      className="bg-transparent"
                    />
                    <div aria-hidden="true" className="mx-4 h-px bg-line/60" />
                    <DisclosureCardSkeleton
                      variant="row"
                      showCompany={false}
                      className="bg-transparent"
                    />
                  </div>
                )}

                {isError && items.length === 0 && (
                  <StateView
                    tone="error"
                    icon={<AlertCircle className="h-5 w-5" />}
                    title="공시를 불러오지 못했어요"
                    description="네트워크 상태를 확인한 뒤 다시 시도해 주세요."
                    actionLabel="다시 시도"
                    onAction={() => void disclosuresQuery.refetch()}
                    className="border-0 bg-transparent"
                  />
                )}

                {!disclosuresQuery.isPending && !isError && items.length === 0 && (
                  <StateView
                    icon={<Inbox className="h-5 w-5" />}
                    title={
                      selectedType === 'all'
                        ? '아직 올라온 공시가 없어요'
                        : `‘${selectedType}’ 공시가 없어요`
                    }
                    description={
                      selectedType === 'all'
                        ? '새 공시가 올라오면 가장 먼저 정리해 드릴게요.'
                        : '다른 유형의 공시를 선택해 확인해 보세요.'
                    }
                    actionLabel={selectedType !== 'all' ? '전체 공시 보기' : undefined}
                    onAction={selectedType !== 'all' ? () => handleTypeChange('all') : undefined}
                    className="border-0 bg-transparent"
                  />
                )}

                {items.length > 0 && (
                  <div className="space-y-3">
                    <div className="-mx-4">
                      {items.map((item, index) => (
                        <div key={item.rcept_no}>
                          {index > 0 && <div aria-hidden="true" className="mx-4 h-px bg-line/60" />}
                          <DisclosureCard
                            variant="row"
                            showCompany={false}
                            showBadges
                            showOriginalTitle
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
                      ))}
                    </div>

                    <div ref={sentinelRef} aria-hidden="true" className="h-1" />

                    {disclosuresQuery.isFetchingNextPage && (
                      <div aria-busy="true" aria-label="공시 더 불러오는 중" className="-mx-4">
                        <DisclosureCardSkeleton
                          variant="row"
                          showCompany={false}
                          className="bg-transparent"
                        />
                        <div aria-hidden="true" className="mx-4 h-px bg-line/60" />
                        <DisclosureCardSkeleton
                          variant="row"
                          showCompany={false}
                          className="bg-transparent"
                        />
                      </div>
                    )}

                    {disclosuresQuery.isFetchNextPageError && (
                      <div className="flex justify-center py-2">
                        <button
                          type="button"
                          onClick={() => void disclosuresQuery.fetchNextPage()}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-soft px-3.5 py-2 text-caption font-semibold text-ink transition-colors hover:bg-track/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                        >
                          <RotateCw aria-hidden="true" className="h-3.5 w-3.5" />더 불러오기 실패 ·
                          다시 시도
                        </button>
                      </div>
                    )}

                    {!disclosuresQuery.hasNextPage &&
                      !disclosuresQuery.isFetchingNextPage &&
                      !disclosuresQuery.isFetchNextPageError && (
                        <p className="py-2 text-center text-caption text-faint">
                          더 이상 공시가 없어요
                        </p>
                      )}
                  </div>
                )}
              </TabsContent>

              {/* 뉴스 탭 (v2 확장) */}
              <TabsContent value="news" className="mt-0 space-y-4">
                <StateView
                  icon={<Newspaper className="h-5 w-5" />}
                  title="아직 준비된 뉴스가 없어요"
                  description="종목별 뉴스 요약 기능은 순차적으로 준비하고 있어요. 먼저 공시 탭에서 핵심 내용을 확인해 보세요."
                  className="border-0 bg-transparent"
                />
              </TabsContent>
            </Tabs>
          </>
        )}

        <DisclaimerFooter />
      </PageShell>
    </div>
  );
}

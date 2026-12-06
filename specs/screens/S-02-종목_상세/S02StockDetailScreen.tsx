import { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  ChevronRight,
  Inbox,
  Newspaper,
  RotateCw,
  SearchX,
} from 'lucide-react';
import {
  BrandSymbol,
  DisclaimerFooter,
  DisclosureCard,
  DisclosureCardSkeleton,
  DisclosureTypeFilter,
  PageShell,
  Skeleton,
  StateView,
  StockListHeader,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  type DisclosureTypeOption,
} from '../../ui';
import type {
  StockDisclosureItem,
  StockEarningsSnapshot,
  StockNewsItem,
  StockNextEarningsSchedule,
} from './fixtures';

export type S02DetailStatus = 'default' | 'loading' | 'empty' | 'notFound' | 'error';
export type S02SectionStatus = 'default' | 'loading' | 'error';
export type S02DetailTab = 'disclosures' | 'news';

export interface S02StockDetailScreenProps {
  corpName?: string | null;
  stockCode?: string | null;
  avatarLabel?: string;
  avatarColor?: string;
  /** 공시 탭 상태 (notFound는 종목 자체 404) */
  status?: S02DetailStatus;
  /** 뉴스 탭 상태 (v2 확장) */
  newsStatus?: Exclude<S02DetailStatus, 'notFound'>;
  /** 종목 브리핑 카드 상태 (독립 API 제어) */
  briefingStatus?: S02SectionStatus;
  /** 다음 실적 발표 예정 일정 상태 (독립 API 제어) */
  scheduleStatus?: S02SectionStatus;
  /** 초기 활성 탭 */
  defaultTab?: S02DetailTab;
  /** 최근 분기 실적 스냅샷 (없으면 숨김) */
  latestEarnings?: StockEarningsSnapshot | null;
  /** 최근 공시·뉴스 2줄 흐름 요약 (없으면 숨김) */
  aiSummary?: string | null;
  /** 다음 실적 발표 예정 일정 (없으면 숨김) */
  nextEarnings?: StockNextEarningsSchedule | null;
  /** AI 닉네임 (기본: '젤리') */
  assistantName?: string;
  /** 최신 소식 기반 AI 추천 질문 (없으면 `요즘 {종목명} 어때?` 폴백) */
  aiPrompt?: string | null;
  /** 관심 종목 초기 상태 */
  defaultWatchlisted?: boolean;
  disclosures: readonly StockDisclosureItem[];
  news?: readonly StockNewsItem[];
  defaultType?: DisclosureTypeOption;
  /** 목록 끝에 도달했는지 여부 (true면 '더 이상 공시가 없어요' 표시) */
  isEndOfList?: boolean;
  onBack?: () => void;
  onGoHome?: () => void;
  onAskAi?: (prompt: string) => void;
  onToggleWatchlist?: (next: boolean) => void;
  onRetry?: () => void;
  onRetryNews?: () => void;
  onRetryBriefing?: () => void;
  onRetrySchedule?: () => void;
  onSelectDisclosure?: (rceptNo: string) => void;
  onSelectNews?: (newsId: string) => void;
}

function groupNewsByDate(items: readonly StockNewsItem[]) {
  const groups: { dateLabel: string; items: StockNewsItem[] }[] = [];
  for (const item of items) {
    const existing = groups.find((g) => g.dateLabel === item.dateGroupLabel);
    if (existing) {
      existing.items.push(item);
    } else {
      groups.push({ dateLabel: item.dateGroupLabel, items: [item] });
    }
  }
  return groups;
}

export function S02StockDetailScreen({
  corpName,
  stockCode,
  avatarLabel,
  avatarColor,
  status = 'default',
  newsStatus = 'default',
  briefingStatus = 'default',
  scheduleStatus = 'default',
  defaultTab = 'disclosures',
  latestEarnings,
  aiSummary,
  nextEarnings,
  assistantName = '젤리',
  aiPrompt,
  defaultWatchlisted = false,
  disclosures,
  news = [],
  defaultType = 'all',
  isEndOfList = true,
  onBack,
  onGoHome,
  onAskAi,
  onToggleWatchlist,
  onRetry,
  onRetryNews,
  onRetryBriefing,
  onRetrySchedule,
  onSelectDisclosure,
  onSelectNews,
}: S02StockDetailScreenProps) {
  const [activeTab, setActiveTab] = useState<S02DetailTab>(defaultTab);
  const [selectedType, setSelectedType] = useState<DisclosureTypeOption>(defaultType);
  const [isWatchlisted, setIsWatchlisted] = useState(defaultWatchlisted);

  const filteredItems =
    selectedType === 'all'
      ? disclosures
      : disclosures.filter((item) => item.typeLabel === selectedType);

  const effectiveStatus: S02DetailStatus =
    status === 'default' && filteredItems.length === 0 ? 'empty' : status;

  const effectiveNewsStatus: Exclude<S02DetailStatus, 'notFound'> =
    newsStatus === 'default' && news.length === 0 ? 'empty' : newsStatus;

  const groupedNews = groupNewsByDate(news);
  const isNotFound = effectiveStatus === 'notFound';
  const trimmedAiName = assistantName.trim() || '젤리';
  const resolvedAiPrompt = aiPrompt?.trim() || (corpName ? `요즘 ${corpName} 어때?` : '');

  const handleToggleWatchlist = () => {
    const next = !isWatchlisted;
    setIsWatchlisted(next);
    onToggleWatchlist?.(next);
  };

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-bg text-ink">
      {/* 1. 상단 플로팅 Liquid Glass 종목 헤더 */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30">
        <StockListHeader
          corpName={isNotFound ? null : corpName}
          stockCode={isNotFound ? null : stockCode}
          avatarLabel={avatarLabel}
          avatarColor={avatarColor}
          subtitleSuffix={null}
          fallbackTitle="종목 상세"
          isWatchlisted={isWatchlisted}
          onToggleWatchlist={isNotFound ? undefined : handleToggleWatchlist}
          onBack={onBack}
        />
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto">
        <PageShell className="min-h-full space-y-4 pt-[calc(var(--safe-area-top)+68px)] pb-6">
          {/* 404 찾을 수 없는 종목 */}
          {isNotFound ? (
            <div className="pt-8">
              <StateView
                icon={<SearchX className="h-5 w-5" />}
                title="찾을 수 없는 종목이에요"
                description="종목코드를 다시 확인하거나 다른 종목을 선택해 보세요."
                actionLabel="홈으로"
                onAction={onGoHome}
                className="border-0 bg-transparent"
              />
            </div>
          ) : (
            <>
              {/* 1-b. 종목 브리핑 카드 (최근 실적 스냅샷 + 최근 흐름 2줄 요약) */}
              {corpName && briefingStatus === 'loading' && (
                <div
                  aria-busy="true"
                  aria-label="종목 최근 요약 불러오는 중"
                  className="overflow-hidden rounded-lg bg-card shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]"
                >
                  <div className="px-4 py-3.5" aria-hidden="true">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <Skeleton className="h-3.5 w-24" />
                      <Skeleton className="h-3.5 w-14" />
                    </div>
                    <div className="grid grid-cols-2 divide-x divide-line/60">
                      <div className="space-y-1.5 pr-3">
                        <Skeleton className="h-3 w-8" />
                        <Skeleton className="h-6 w-20" />
                        <Skeleton className="h-3 w-24" />
                      </div>
                      <div className="space-y-1.5 pl-4">
                        <Skeleton className="h-3 w-12" />
                        <Skeleton className="h-6 w-16" />
                        <Skeleton className="h-3 w-24" />
                      </div>
                    </div>
                  </div>
                  <div aria-hidden="true" className="mx-4 h-px bg-line/60" />
                  <div className="space-y-2 px-4 py-3" aria-hidden="true">
                    <Skeleton className="h-3.5 w-full" />
                    <Skeleton className="h-3.5 w-4/5" />
                  </div>
                </div>
              )}

              {corpName && briefingStatus === 'error' && (
                <div
                  role="alert"
                  className="flex items-center justify-between gap-3 rounded-lg bg-card px-4 py-3.5 shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]"
                >
                  <div className="flex min-w-0 items-center gap-2 text-caption text-sub">
                    <AlertCircle aria-hidden="true" className="h-4 w-4 shrink-0 text-up" />
                    <span className="truncate">종목 요약을 불러오지 못했어요</span>
                  </div>
                  {onRetryBriefing && (
                    <button
                      type="button"
                      onClick={onRetryBriefing}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xs bg-soft px-2.5 py-1.5 text-micro font-semibold text-ink transition-colors hover:bg-line/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]"
                    >
                      <RotateCw aria-hidden="true" className="h-3 w-3" />
                      다시 시도
                    </button>
                  )}
                </div>
              )}

              {corpName &&
                briefingStatus === 'default' &&
                (latestEarnings || aiSummary) &&
                (() => {
                  const canOpenDisclosure = Boolean(latestEarnings?.rceptNo);
                  const briefingContent = (
                    <>
                      {latestEarnings && (
                        <div className="px-4 py-3.5">
                          <div className="mb-3 flex items-center justify-between gap-2">
                            <span className="text-micro font-semibold text-sub">
                              {latestEarnings.periodLabel}
                            </span>
                            <span className="inline-flex items-center gap-0.5 text-micro font-medium text-faint tabular-nums">
                              {latestEarnings.asOfLabel}
                              {canOpenDisclosure && (
                                <ChevronRight
                                  aria-hidden="true"
                                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                                />
                              )}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 divide-x divide-line/60">
                            <div className="pr-3">
                              <p className="text-micro font-medium text-faint">매출</p>
                              <p className="mt-0.5 text-title font-bold text-ink tabular-nums">
                                {latestEarnings.revenue}
                              </p>
                              {latestEarnings.revenueYoy && (
                                <p
                                  className={`mt-0.5 text-micro font-semibold tabular-nums ${
                                    latestEarnings.revenueTone === 'down'
                                      ? 'text-down'
                                      : latestEarnings.revenueTone === 'up'
                                        ? 'text-up'
                                        : 'text-sub'
                                  }`}
                                >
                                  {latestEarnings.revenueYoy}
                                </p>
                              )}
                            </div>
                            <div className="pl-4">
                              <p className="text-micro font-medium text-faint">영업이익</p>
                              <p className="mt-0.5 text-title font-bold text-ink tabular-nums">
                                {latestEarnings.operatingProfit}
                              </p>
                              {latestEarnings.operatingProfitYoy && (
                                <p
                                  className={`mt-0.5 text-micro font-semibold tabular-nums ${
                                    latestEarnings.operatingProfitTone === 'down'
                                      ? 'text-down'
                                      : latestEarnings.operatingProfitTone === 'up'
                                        ? 'text-up'
                                        : 'text-sub'
                                  }`}
                                >
                                  {latestEarnings.operatingProfitYoy}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {latestEarnings && aiSummary && (
                        <div aria-hidden="true" className="mx-4 h-px bg-line/60" />
                      )}

                      {aiSummary && (
                        <div className="px-4 py-3">
                          <p className="text-caption leading-relaxed text-sub">{aiSummary}</p>
                        </div>
                      )}
                    </>
                  );

                  return canOpenDisclosure ? (
                    <button
                      type="button"
                      aria-label="종목 최근 요약"
                      onClick={() =>
                        latestEarnings?.rceptNo && onSelectDisclosure?.(latestEarnings.rceptNo)
                      }
                      className="group block w-full cursor-pointer overflow-hidden rounded-lg bg-card text-left shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)] transition-colors hover:bg-soft/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:bg-soft/70"
                    >
                      {briefingContent}
                    </button>
                  ) : (
                    <section
                      aria-label="종목 최근 요약"
                      className="overflow-hidden rounded-lg bg-card shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]"
                    >
                      {briefingContent}
                    </section>
                  );
                })()}

              {/* 1-c. 다음 실적 발표 예정 일정 (독립 블록) */}
              {corpName && scheduleStatus === 'loading' && (
                <div
                  aria-busy="true"
                  aria-label="실적 발표 예정 일정 불러오는 중"
                  className="flex items-center justify-between gap-2 rounded-lg bg-card px-4 py-3 shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]"
                >
                  <Skeleton className="h-3.5 w-32" />
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <Skeleton className="h-3.5 w-10" />
                    <Skeleton className="h-5 w-11 rounded-full" />
                  </div>
                </div>
              )}

              {corpName && scheduleStatus === 'error' && (
                <div
                  role="alert"
                  className="flex items-center justify-between gap-3 rounded-lg bg-card px-4 py-2.5 shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]"
                >
                  <div className="flex min-w-0 items-center gap-2 text-micro text-sub">
                    <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-up" />
                    <span className="truncate">실적 일정을 불러오지 못했어요</span>
                  </div>
                  {onRetrySchedule && (
                    <button
                      type="button"
                      onClick={onRetrySchedule}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-xs bg-soft px-2.5 py-1 text-micro font-semibold text-ink transition-colors hover:bg-line/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98]"
                    >
                      <RotateCw aria-hidden="true" className="h-3 w-3" />
                      다시 시도
                    </button>
                  )}
                </div>
              )}

              {corpName && scheduleStatus === 'default' && nextEarnings && (
                <div
                  aria-label="다음 실적 발표 예정"
                  className="flex items-center justify-between gap-2 rounded-lg bg-card px-4 py-2.5 shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]"
                >
                  <span className="inline-flex min-w-0 items-center gap-1.5 text-micro font-medium text-sub">
                    <Calendar aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-faint" />
                    <span className="truncate">{nextEarnings.label}</span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 text-micro tabular-nums">
                    <span className="font-medium text-faint">{nextEarnings.dateLabel}</span>
                    <span className="rounded-full bg-soft px-2 py-0.5 font-bold text-ink">
                      {nextEarnings.dDayLabel}
                    </span>
                  </span>
                </div>
              )}

              {/* 2. AI 챗봇 진입 말풍선 배너 */}
              {corpName && (
                <button
                  type="button"
                  onClick={() => onAskAi?.(resolvedAiPrompt)}
                  className="group flex min-h-14 w-full cursor-pointer items-center justify-between gap-2.5 rounded-2xl rounded-br-xs bg-soft/65 px-3.5 py-2.5 text-left transition-all duration-150 hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.99]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <BrandSymbol size="sm" pose="searching" className="h-7 w-7 shrink-0" />
                    <div className="min-w-0">
                      <span className="block truncate text-micro font-medium text-faint">
                        {trimmedAiName}에게 물어보기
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

              {/* 3. 공시 / 뉴스 탭 */}
              <Tabs
                value={activeTab}
                onValueChange={(value) => setActiveTab(value as S02DetailTab)}
                className="gap-3.5"
              >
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
                  <DisclosureTypeFilter value={selectedType} onChange={setSelectedType} />

                  {effectiveStatus === 'loading' && (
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

                  {effectiveStatus === 'error' && (
                    <StateView
                      tone="error"
                      icon={<AlertCircle className="h-5 w-5" />}
                      title="공시를 불러오지 못했어요"
                      description="네트워크 상태를 확인한 뒤 다시 시도해 주세요."
                      actionLabel="다시 시도"
                      onAction={onRetry}
                      className="border-0 bg-transparent"
                    />
                  )}

                  {effectiveStatus === 'empty' && (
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
                      onAction={selectedType !== 'all' ? () => setSelectedType('all') : undefined}
                      className="border-0 bg-transparent"
                    />
                  )}

                  {effectiveStatus === 'default' && (
                    <div className="space-y-3">
                      <div className="-mx-4">
                        {filteredItems.map((item, index) => (
                          <div key={item.rceptNo}>
                            {index > 0 && (
                              <div aria-hidden="true" className="mx-4 h-px bg-line/60" />
                            )}
                            <DisclosureCard
                              variant="row"
                              showCompany={false}
                              typeLabel={item.typeLabel}
                              isCorrection={item.isCorrection}
                              title={item.title}
                              summaryLine={item.summaryLine}
                              highlights={item.highlights}
                              dateLabel={item.dateLabel}
                              onClick={() => onSelectDisclosure?.(item.rceptNo)}
                              className="bg-transparent"
                            />
                          </div>
                        ))}
                      </div>

                      {isEndOfList && (
                        <p className="py-2 text-center text-caption text-faint">
                          더 이상 공시가 없어요
                        </p>
                      )}
                    </div>
                  )}
                </TabsContent>

                {/* 뉴스 탭 (v2 확장 — 날짜별 타임라인) */}
                <TabsContent value="news" className="mt-0 space-y-4">
                  {effectiveNewsStatus === 'loading' && (
                    <div aria-busy="true" aria-label="뉴스 불러오는 중" className="space-y-4 pt-1">
                      <Skeleton className="h-3.5 w-12" />
                      <div className="relative space-y-5 pl-6">
                        <div
                          aria-hidden="true"
                          className="absolute top-2 bottom-2 left-[3.5px] w-px bg-line"
                        />
                        {[0, 1, 2].map((index) => (
                          <div key={index} aria-hidden="true" className="relative space-y-2">
                            <span className="absolute top-1.5 -left-6 h-2 w-2 rounded-full bg-track" />
                            <Skeleton className="h-3 w-24" />
                            <Skeleton className="h-4 w-5/6" />
                            <Skeleton className="h-3.5 w-2/3" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {effectiveNewsStatus === 'error' && (
                    <StateView
                      tone="error"
                      icon={<AlertCircle className="h-5 w-5" />}
                      title="뉴스를 불러오지 못했어요"
                      description="잠시 후 다시 시도해 주세요."
                      actionLabel="다시 시도"
                      onAction={onRetryNews}
                      className="border-0 bg-transparent"
                    />
                  )}

                  {effectiveNewsStatus === 'empty' && (
                    <StateView
                      icon={<Newspaper className="h-5 w-5" />}
                      title="아직 준비된 뉴스가 없어요"
                      description="종목별 뉴스 요약 기능은 순차적으로 준비하고 있어요. 먼저 공시 탭에서 핵심 내용을 확인해 보세요."
                      className="border-0 bg-transparent"
                    />
                  )}

                  {effectiveNewsStatus === 'default' && (
                    <div className="space-y-6 pt-1">
                      {groupedNews.map((group, groupIndex) => (
                        <section key={group.dateLabel} className="space-y-3">
                          <h2 className="text-caption font-bold text-sub tabular-nums">
                            {group.dateLabel}
                          </h2>
                          <ol className="relative space-y-1 pl-6">
                            <span
                              aria-hidden="true"
                              className="absolute top-3 bottom-3 left-[3.5px] w-px bg-line"
                            />
                            {group.items.map((article, itemIndex) => {
                              const isLatest = groupIndex === 0 && itemIndex === 0;
                              return (
                                <li key={article.id} className="relative">
                                  <span
                                    aria-hidden="true"
                                    className={
                                      isLatest
                                        ? 'absolute top-3.5 -left-6 h-2 w-2 rounded-full bg-ink ring-3 ring-bg'
                                        : 'absolute top-3.5 -left-6 h-2 w-2 rounded-full bg-faint/50 ring-3 ring-bg'
                                    }
                                  />
                                  <button
                                    type="button"
                                    onClick={() => onSelectNews?.(article.id)}
                                    className="group -mx-2.5 flex w-[calc(100%+1.25rem)] cursor-pointer items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left transition-colors hover:bg-soft/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:bg-soft/80"
                                  >
                                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                                      <div className="flex items-center gap-1.5 text-micro font-medium text-faint">
                                        <span className="tabular-nums">
                                          {article.publishedLabel}
                                        </span>
                                        <span aria-hidden="true" className="text-faint/60">
                                          ·
                                        </span>
                                        <span className="font-semibold text-sub">
                                          {article.source}
                                        </span>
                                      </div>
                                      <p className="line-clamp-2 text-body font-bold text-ink">
                                        {article.title}
                                      </p>
                                      {article.summaryLine && (
                                        <p className="line-clamp-2 text-caption text-sub">
                                          {article.summaryLine}
                                        </p>
                                      )}
                                    </div>
                                    <ChevronRight
                                      aria-hidden="true"
                                      className="h-4 w-4 shrink-0 text-faint transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-sub"
                                    />
                                  </button>
                                </li>
                              );
                            })}
                          </ol>
                        </section>
                      ))}
                    </div>
                  )}
                </TabsContent>
              </Tabs>
            </>
          )}

          {/* 4. 면책 문구 */}
          <DisclaimerFooter />
        </PageShell>
      </div>
    </div>
  );
}

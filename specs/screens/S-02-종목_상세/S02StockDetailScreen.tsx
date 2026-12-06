import { useState } from 'react';
import { AlertCircle, ArrowUpRight, ChevronRight, Inbox, Newspaper, SearchX } from 'lucide-react';
import {
  BrandSymbol,
  DisclaimerFooter,
  DisclosureCard,
  DisclosureCardSkeleton,
  DisclosureTypeFilter,
  PageShell,
  PeriodFilterBar,
  PeriodOptionList,
  Skeleton,
  StateView,
  StockListHeader,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  getPeriodLabel,
  type DisclosurePeriodOption,
  type DisclosureTypeOption,
} from '../../ui';
import type { StockDisclosureItem, StockNewsItem } from './fixtures';

export type S02DetailStatus = 'default' | 'loading' | 'empty' | 'notFound' | 'error';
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
  /** 초기 활성 탭 */
  defaultTab?: S02DetailTab;
  /** AI 닉네임 (기본: '젤리') */
  assistantName?: string;
  /** 최신 소식 기반 AI 추천 질문 (없으면 `오늘 {종목명} 어때?` 폴백) */
  aiPrompt?: string | null;
  /** 관심 종목 초기 상태 */
  defaultWatchlisted?: boolean;
  disclosures: readonly StockDisclosureItem[];
  news?: readonly StockNewsItem[];
  defaultType?: DisclosureTypeOption;
  defaultPeriod?: DisclosurePeriodOption;
  /** 목록 끝에 도달했는지 여부 (true면 '더 이상 공시가 없어요' 표시) */
  isEndOfList?: boolean;
  /** 스토리북 문서용: 기간 선택 바텀시트 열린 상태 정적 프리뷰 */
  showPeriodSheetPreview?: boolean;
  onBack?: () => void;
  onGoHome?: () => void;
  onAskAi?: (prompt: string) => void;
  onToggleWatchlist?: (next: boolean) => void;
  onRetry?: () => void;
  onRetryNews?: () => void;
  onSelectDisclosure?: (rceptNo: string) => void;
  onSelectNews?: (newsId: string) => void;
}

function groupByDate(items: readonly StockDisclosureItem[]) {
  const groups: { dateLabel: string; items: StockDisclosureItem[] }[] = [];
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
  defaultTab = 'disclosures',
  assistantName = '젤리',
  aiPrompt,
  defaultWatchlisted = false,
  disclosures,
  news = [],
  defaultType = 'all',
  defaultPeriod = '3m',
  isEndOfList = true,
  showPeriodSheetPreview = false,
  onBack,
  onGoHome,
  onAskAi,
  onToggleWatchlist,
  onRetry,
  onRetryNews,
  onSelectDisclosure,
  onSelectNews,
}: S02StockDetailScreenProps) {
  const [activeTab, setActiveTab] = useState<S02DetailTab>(defaultTab);
  const [selectedType, setSelectedType] = useState<DisclosureTypeOption>(defaultType);
  const [selectedPeriod, setSelectedPeriod] = useState<DisclosurePeriodOption>(defaultPeriod);
  const [isWatchlisted, setIsWatchlisted] = useState(defaultWatchlisted);

  const filteredItems =
    selectedType === 'all'
      ? disclosures
      : disclosures.filter((item) => item.typeLabel === selectedType);

  const effectiveStatus: S02DetailStatus =
    status === 'default' && filteredItems.length === 0 ? 'empty' : status;

  const effectiveNewsStatus: Exclude<S02DetailStatus, 'notFound'> =
    newsStatus === 'default' && news.length === 0 ? 'empty' : newsStatus;

  const grouped = groupByDate(filteredItems);
  const periodLabel = getPeriodLabel(selectedPeriod);
  const isNotFound = effectiveStatus === 'notFound';
  const trimmedAiName = assistantName.trim() || '젤리';
  const resolvedAiPrompt = aiPrompt?.trim() || (corpName ? `오늘 ${corpName} 어때?` : '');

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
              />
            </div>
          ) : (
            <>
              {/* 2. AI 챗봇 진입 배너 */}
              {corpName && (
                <button
                  type="button"
                  onClick={() => onAskAi?.(resolvedAiPrompt)}
                  className="group flex min-h-14 w-full cursor-pointer items-center justify-between gap-2.5 rounded-lg bg-card px-3.5 py-2.5 text-left shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)] transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.99]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <BrandSymbol size="sm" />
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
                className="space-y-4"
              >
                <TabsList className="w-full">
                  <TabsTrigger value="disclosures" className="flex-1">
                    공시
                  </TabsTrigger>
                  <TabsTrigger value="news" className="flex-1">
                    뉴스
                  </TabsTrigger>
                </TabsList>

                {/* 공시 탭 */}
                <TabsContent value="disclosures" className="mt-0 space-y-4">
                  <DisclosureTypeFilter value={selectedType} onChange={setSelectedType} />

                  <PeriodFilterBar
                    totalCount={effectiveStatus === 'loading' ? undefined : filteredItems.length}
                    period={selectedPeriod}
                    onPeriodChange={setSelectedPeriod}
                  />

                  {effectiveStatus === 'loading' && (
                    <div
                      className="space-y-2.5"
                      aria-busy="true"
                      aria-label="공시 목록 불러오는 중"
                    >
                      <DisclosureCardSkeleton showCompany={false} />
                      <DisclosureCardSkeleton showCompany={false} />
                      <DisclosureCardSkeleton showCompany={false} />
                    </div>
                  )}

                  {effectiveStatus === 'error' && (
                    <StateView
                      icon={<AlertCircle className="h-5 w-5" />}
                      title="공시를 불러오지 못했어요"
                      description="네트워크 상태를 확인한 뒤 다시 시도해 주세요."
                      actionLabel="다시 시도"
                      onAction={onRetry}
                    />
                  )}

                  {effectiveStatus === 'empty' && (
                    <StateView
                      icon={<Inbox className="h-5 w-5" />}
                      title={
                        selectedType === 'all'
                          ? `${periodLabel} 동안 올라온 공시가 없어요`
                          : `${periodLabel} 동안 ‘${selectedType}’ 공시가 없어요`
                      }
                      description={
                        selectedPeriod !== '1y'
                          ? '조회 기간을 1년으로 넓혀서 찾아볼 수 있어요.'
                          : '다른 유형의 공시를 선택해 확인해 보세요.'
                      }
                      actionLabel={selectedPeriod !== '1y' ? '최근 1년으로 보기' : '전체 공시 보기'}
                      onAction={() => {
                        if (selectedPeriod !== '1y') {
                          setSelectedPeriod('1y');
                        } else {
                          setSelectedType('all');
                        }
                      }}
                    />
                  )}

                  {effectiveStatus === 'default' && (
                    <div className="space-y-5">
                      {grouped.map((group) => (
                        <section key={group.dateLabel} className="space-y-2">
                          <h2 className="px-0.5 text-caption font-bold text-sub tabular-nums">
                            {group.dateLabel}
                          </h2>
                          <div className="overflow-hidden rounded-lg bg-card shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]">
                            {group.items.map((item, index) => (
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
                                />
                              </div>
                            ))}
                          </div>
                        </section>
                      ))}

                      {isEndOfList && (
                        <p className="py-2 text-center text-caption text-faint">
                          더 이상 공시가 없어요
                        </p>
                      )}
                    </div>
                  )}
                </TabsContent>

                {/* 뉴스 탭 (v2 확장) */}
                <TabsContent value="news" className="mt-0 space-y-3">
                  {effectiveNewsStatus === 'loading' && (
                    <div
                      aria-busy="true"
                      aria-label="뉴스 불러오는 중"
                      className="overflow-hidden rounded-lg bg-card shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]"
                    >
                      {[0, 1, 2].map((index) => (
                        <div key={index}>
                          {index > 0 && <div aria-hidden="true" className="mx-4 h-px bg-line/60" />}
                          <div aria-hidden="true" className="space-y-2 px-4 py-3.5">
                            <Skeleton className="h-3.5 w-28" />
                            <Skeleton className="h-4 w-5/6" />
                            <Skeleton className="h-3.5 w-2/3" />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {effectiveNewsStatus === 'error' && (
                    <StateView
                      icon={<AlertCircle className="h-5 w-5" />}
                      title="뉴스를 불러오지 못했어요"
                      description="잠시 후 다시 시도해 주세요."
                      actionLabel="다시 시도"
                      onAction={onRetryNews}
                    />
                  )}

                  {effectiveNewsStatus === 'empty' && (
                    <StateView
                      icon={<Newspaper className="h-5 w-5" />}
                      title="아직 준비된 뉴스가 없어요"
                      description="종목별 뉴스 요약 기능은 순차적으로 준비하고 있어요. 먼저 공시 탭에서 핵심 내용을 확인해 보세요."
                    />
                  )}

                  {effectiveNewsStatus === 'default' && (
                    <div className="overflow-hidden rounded-lg bg-card shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]">
                      {news.map((article, index) => (
                        <div key={article.id}>
                          {index > 0 && <div aria-hidden="true" className="mx-4 h-px bg-line/60" />}
                          <button
                            type="button"
                            onClick={() => onSelectNews?.(article.id)}
                            className="group flex w-full cursor-pointer items-center justify-between gap-3 bg-card px-4 py-3.5 text-left transition-colors hover:bg-soft/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary active:bg-soft/70"
                          >
                            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                              <div className="flex items-center gap-1.5 text-micro font-medium text-faint">
                                <span className="font-semibold text-sub">{article.source}</span>
                                <span aria-hidden="true" className="text-faint/60">
                                  ·
                                </span>
                                <span className="tabular-nums">{article.publishedLabel}</span>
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
                        </div>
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

      {/* 스토리북 정적 프리뷰용 기간 바텀시트 오버레이 */}
      {showPeriodSheetPreview && (
        <div className="absolute inset-0 z-30 flex flex-col justify-end bg-black/45 backdrop-blur-[2px]">
          <div className="flex flex-col rounded-t-xl border-t border-line bg-card pb-5 text-ink shadow-sheet">
            <div
              aria-hidden="true"
              className="mx-auto mt-3 mb-2 h-1.5 w-10 shrink-0 rounded-full bg-track"
            />
            <div className="flex flex-col gap-1 px-5 pt-2 pb-3 text-left">
              <p className="text-[17px] leading-snug font-bold text-ink">조회 기간</p>
              <p className="text-[13px] leading-relaxed text-faint">
                공시를 확인할 기간을 선택해 주세요.
              </p>
            </div>
            <PeriodOptionList value={selectedPeriod} onSelect={setSelectedPeriod} />
          </div>
        </div>
      )}
    </div>
  );
}

import { useState } from 'react';
import { AlertCircle, Inbox } from 'lucide-react';
import {
  BottomNav,
  DisclaimerFooter,
  DisclosureCard,
  DisclosureCardSkeleton,
  DisclosureTypeFilter,
  PageShell,
  StateView,
  cn,
  type BottomNavTab,
  type DisclosureTypeOption,
} from '../../ui';
import type { NewsFeedItem, NewsStockFilterOption } from './fixtures';

export type S05FeedStatus = 'default' | 'loading' | 'empty' | 'error';

export interface S05NewsScreenProps {
  status?: S05FeedStatus;
  items: readonly NewsFeedItem[];
  stocks?: readonly NewsStockFilterOption[];
  defaultStockCode?: string | 'all';
  defaultType?: DisclosureTypeOption;
  isEndOfList?: boolean;
  showBottomNav?: boolean;
  onSelectDisclosure?: (rceptNo: string) => void;
  onOpenChat?: () => void;
  onRetry?: () => void;
}

function groupByDate(items: readonly NewsFeedItem[]) {
  const groups: { dateLabel: string; items: NewsFeedItem[] }[] = [];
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

export function S05NewsScreen({
  status = 'default',
  items,
  stocks = [],
  defaultStockCode = 'all',
  defaultType = 'all',
  isEndOfList = true,
  showBottomNav = true,
  onSelectDisclosure,
  onOpenChat,
  onRetry,
}: S05NewsScreenProps) {
  const [activeTab, setActiveTab] = useState<BottomNavTab>('news');
  const [selectedStock, setSelectedStock] = useState<string>(defaultStockCode);
  const [selectedType, setSelectedType] = useState<DisclosureTypeOption>(defaultType);

  const filteredItems = items.filter((item) => {
    const matchStock = selectedStock === 'all' || item.stockCode === selectedStock;
    const matchType = selectedType === 'all' || item.typeLabel === selectedType;
    return matchStock && matchType;
  });

  const effectiveStatus: S05FeedStatus =
    status === 'default' && filteredItems.length === 0 ? 'empty' : status;

  const grouped = groupByDate(filteredItems);
  const hasActiveFilter = selectedStock !== 'all' || selectedType !== 'all';

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-bg text-ink">
      <div className="no-scrollbar flex-1 overflow-y-auto">
        <PageShell
          className={`min-h-full space-y-4 pt-[calc(var(--safe-area-top)+16px)] ${showBottomNav ? 'pb-24' : 'pb-6'}`}
        >
          {/* 1. 타이틀 */}
          <h1 className="text-title font-bold text-ink">주요 소식</h1>

          {/* 2. 종목 필터 칩 */}
          {stocks.length > 0 && (
            <div
              role="group"
              aria-label="종목 필터"
              className="no-scrollbar -mx-1 flex items-center gap-1.5 overflow-x-auto px-1 pb-0.5"
            >
              <button
                type="button"
                aria-pressed={selectedStock === 'all'}
                onClick={() => setSelectedStock('all')}
                className={cn(
                  'rounded-pill shrink-0 cursor-pointer px-3 py-1.5 text-caption font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                  selectedStock === 'all'
                    ? 'text-primary-ink bg-primary'
                    : 'bg-card text-sub shadow-[0_1px_3px_rgb(17_18_21/6%)] hover:text-ink',
                )}
              >
                전체
              </button>
              {stocks.map((stock) => {
                const active = selectedStock === stock.stockCode;
                return (
                  <button
                    key={stock.stockCode}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedStock(stock.stockCode)}
                    className={cn(
                      'rounded-pill shrink-0 cursor-pointer px-3 py-1.5 text-caption font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                      active
                        ? 'text-primary-ink bg-primary'
                        : 'bg-card text-sub shadow-[0_1px_3px_rgb(17_18_21/6%)] hover:text-ink',
                    )}
                  >
                    {stock.corpName}
                  </button>
                );
              })}
            </div>
          )}

          {/* 3. 유형 필터 */}
          <DisclosureTypeFilter value={selectedType} onChange={setSelectedType} />

          {/* 4. 피드 상태별 렌더링 */}
          {effectiveStatus === 'loading' && (
            <div
              aria-busy="true"
              aria-label="주요 소식 불러오는 중"
              className="overflow-hidden rounded-lg bg-card shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]"
            >
              {[0, 1, 2, 3].map((index) => (
                <div key={index}>
                  {index > 0 && <div aria-hidden="true" className="mx-4 h-px bg-line/60" />}
                  <DisclosureCardSkeleton variant="row" />
                </div>
              ))}
            </div>
          )}

          {effectiveStatus === 'error' && (
            <StateView
              tone="error"
              icon={<AlertCircle className="h-5 w-5" />}
              title="소식을 불러오지 못했어요"
              description="네트워크 상태를 확인한 뒤 다시 시도해 주세요."
              actionLabel="다시 시도"
              onAction={onRetry}
            />
          )}

          {effectiveStatus === 'empty' && (
            <StateView
              icon={<Inbox className="h-5 w-5" />}
              title={
                hasActiveFilter
                  ? '조건에 맞는 소식이 없어요'
                  : '최근 90일 동안 올라온 소식이 없어요'
              }
              description={
                hasActiveFilter
                  ? '필터를 초기화하면 전체 주요 소식을 볼 수 있어요.'
                  : '새로운 소식이 올라오면 이곳에 바로 정리해 드릴게요.'
              }
              actionLabel={hasActiveFilter ? '전체 소식 보기' : undefined}
              onAction={
                hasActiveFilter
                  ? () => {
                      setSelectedStock('all');
                      setSelectedType('all');
                    }
                  : undefined
              }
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
                        {index > 0 && <div aria-hidden="true" className="mx-4 h-px bg-line/60" />}
                        <DisclosureCard
                          variant="row"
                          corpName={item.corpName}
                          avatarLabel={item.avatarLabel}
                          avatarColor={item.avatarColor}
                          typeLabel={item.typeLabel}
                          isCorrection={item.isCorrection}
                          showBadges={false}
                          showOriginalTitle={false}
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
                <p className="py-2 text-center text-caption text-faint">더 이상 소식이 없어요</p>
              )}
            </div>
          )}

          {/* 5. 면책 문구 */}
          <DisclaimerFooter />
        </PageShell>
      </div>

      {showBottomNav && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40">
          <BottomNav
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onSymbolClick={onOpenChat}
            position="static"
          />
        </div>
      )}
    </div>
  );
}

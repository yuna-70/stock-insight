import { useState } from 'react';
import { AlertCircle, Inbox } from 'lucide-react';
import {
  BottomNav,
  DisclaimerFooter,
  DisclosureCard,
  DisclosureCardSkeleton,
  PageShell,
  StateView,
  StockSearchBar,
  SupportedStockChips,
  type BottomNavTab,
  type StockSearchResult,
  type SupportedStockItem,
} from '../../ui';
import type { HomeDisclosureItem } from './fixtures';

export type S01FeedStatus = 'default' | 'loading' | 'empty' | 'error';

export interface S01HomeScreenProps {
  /** 헤더 우측 마지막 수집 시각 (null이면 숨김) */
  lastUpdatedLabel?: string | null;
  /** 피드 상태 */
  status?: S01FeedStatus;
  /** 최근 공시 목록 (최대 5건) */
  disclosures: readonly HomeDisclosureItem[];
  /** 이번 주 올라온 공시 건수 (0이면 숨김) */
  weeklyCount?: number;
  /** 지원 종목 목록 (stock_code 순) */
  supportedStocks: readonly SupportedStockItem[];
  /** 전체 상장사 검색 후보 */
  searchCandidates: readonly StockSearchResult[];
  /** 검색창 초기어 (스토리북 시뮬레이션용) */
  defaultSearchQuery?: string;
  /** 검색 드롭다운 강제 열림 (스토리북 시뮬레이션용) */
  forceSearchDropdown?: boolean;
  /** 미지원 종목 인라인 안내 초기값 (스토리북 시뮬레이션용) */
  defaultUnsupportedStock?: StockSearchResult | null;
  /** 하단 Liquid Glass BottomNav 노출 여부 (v2+) */
  showBottomNav?: boolean;
  onSelectDisclosure?: (rceptNo: string) => void;
  onSelectStock?: (stockCode: string) => void;
  onRetry?: () => void;
}

export function S01HomeScreen({
  lastUpdatedLabel,
  status = 'default',
  disclosures,
  weeklyCount = 0,
  supportedStocks,
  searchCandidates,
  defaultSearchQuery = '',
  forceSearchDropdown = false,
  defaultUnsupportedStock = null,
  showBottomNav = true,
  onSelectDisclosure,
  onSelectStock,
  onRetry,
}: S01HomeScreenProps) {
  const [activeTab, setActiveTab] = useState<BottomNavTab>('home');

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-bg text-ink">
      <div className="no-scrollbar flex-1 overflow-y-auto">
        <PageShell
          className={`min-h-full space-y-6 pt-[calc(var(--safe-area-top)+16px)] ${showBottomNav ? 'pb-24' : 'pb-6'}`}
        >
          <h1 className="sr-only">홈</h1>

          {/* 1. 종목 검색 */}
          <section aria-label="종목 검색">
            <StockSearchBar
              candidates={searchCandidates}
              supportedStocks={supportedStocks}
              defaultValue={defaultSearchQuery}
              forceDropdownOpen={forceSearchDropdown}
              defaultUnsupportedStock={defaultUnsupportedStock}
              onSelectSupported={(stock) => onSelectStock?.(stock.stockCode)}
            />
          </section>

          {/* 2. 최근 공시 피드 */}
          <section aria-label="최근 공시" className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <h2 className="text-title font-bold text-ink">최근 공시</h2>
                {status === 'default' && weeklyCount > 0 && (
                  <span className="text-caption font-semibold text-sub tabular-nums">
                    이번 주 {weeklyCount}건
                  </span>
                )}
              </div>
              {lastUpdatedLabel ? (
                <span className="inline-flex items-center gap-1.5 text-micro font-medium text-faint tabular-nums">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ok" />
                  {lastUpdatedLabel}
                </span>
              ) : (
                <span className="text-micro font-medium text-faint">최근 90일</span>
              )}
            </div>

            {status === 'loading' && (
              <div className="space-y-2.5" aria-busy="true" aria-label="최근 공시 불러오는 중">
                <DisclosureCardSkeleton />
                <DisclosureCardSkeleton />
                <DisclosureCardSkeleton />
              </div>
            )}

            {status === 'empty' && (
              <StateView
                icon={<Inbox className="h-5 w-5" />}
                title="최근 90일 동안 올라온 공시가 없어요"
                description="새로운 공시가 올라오면 이곳에 바로 정리해 드릴게요."
              />
            )}

            {status === 'error' && (
              <StateView
                icon={<AlertCircle className="h-5 w-5" />}
                title="공시를 불러오지 못했어요"
                description="네트워크 상태를 확인한 뒤 다시 시도해 주세요."
                actionLabel="다시 시도"
                onAction={onRetry}
              />
            )}

            {status === 'default' && (
              <div className="space-y-2.5">
                {disclosures.slice(0, 5).map((item) => (
                  <DisclosureCard
                    key={item.rceptNo}
                    corpName={item.corpName}
                    avatarLabel={item.avatarLabel}
                    avatarColor={item.avatarColor}
                    typeLabel={item.typeLabel}
                    isCorrection={item.isCorrection}
                    title={item.title}
                    summaryLine={item.summaryLine}
                    dateLabel={item.dateLabel}
                    onClick={() => onSelectDisclosure?.(item.rceptNo)}
                  />
                ))}
              </div>
            )}
          </section>

          {/* 4. 지원 종목 (에러 상태에서는 숨김) */}
          {status !== 'error' && supportedStocks.length > 0 && (
            <section aria-label="지원 종목" className="space-y-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-body font-bold text-ink">지원 종목</h2>
                <span className="text-micro font-medium text-faint tabular-nums">
                  {supportedStocks.length}개 종목
                </span>
              </div>
              <SupportedStockChips
                stocks={supportedStocks}
                onSelectStock={(stock) => onSelectStock?.(stock.stockCode)}
              />
            </section>
          )}

          {/* 5. 면책 문구 */}
          <DisclaimerFooter />
        </PageShell>
      </div>

      {showBottomNav && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40">
          <BottomNav activeTab={activeTab} onTabChange={setActiveTab} position="static" />
        </div>
      )}
    </div>
  );
}

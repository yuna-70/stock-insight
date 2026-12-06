import { useState } from 'react';
import { AlertCircle, Inbox, SearchX } from 'lucide-react';
import {
  DisclaimerFooter,
  DisclosureCard,
  DisclosureCardSkeleton,
  DisclosureTypeFilter,
  PageShell,
  PeriodFilterBar,
  PeriodOptionList,
  StateView,
  StockListHeader,
  getPeriodLabel,
  type DisclosurePeriodOption,
  type DisclosureTypeOption,
} from '../../ui';
import type { StockDisclosureItem } from './fixtures';

export type S02ListStatus = 'default' | 'loading' | 'empty' | 'notFound' | 'error';

export interface S02StockListScreenProps {
  corpName?: string | null;
  stockCode?: string | null;
  avatarLabel?: string;
  avatarColor?: string;
  status?: S02ListStatus;
  disclosures: readonly StockDisclosureItem[];
  defaultType?: DisclosureTypeOption;
  defaultPeriod?: DisclosurePeriodOption;
  /** 목록 끝에 도달했는지 여부 (true면 '더 이상 공시가 없어요' 표시) */
  isEndOfList?: boolean;
  /** 스토리북 문서용: 기간 선택 바텀시트 열린 상태 정적 프리뷰 */
  showPeriodSheetPreview?: boolean;
  onBack?: () => void;
  onGoHome?: () => void;
  onRetry?: () => void;
  onSelectDisclosure?: (rceptNo: string) => void;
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

export function S02StockListScreen({
  corpName,
  stockCode,
  avatarLabel,
  avatarColor,
  status = 'default',
  disclosures,
  defaultType = 'all',
  defaultPeriod = '3m',
  isEndOfList = true,
  showPeriodSheetPreview = false,
  onBack,
  onGoHome,
  onRetry,
  onSelectDisclosure,
}: S02StockListScreenProps) {
  const [selectedType, setSelectedType] = useState<DisclosureTypeOption>(defaultType);
  const [selectedPeriod, setSelectedPeriod] = useState<DisclosurePeriodOption>(defaultPeriod);

  const filteredItems =
    selectedType === 'all'
      ? disclosures
      : disclosures.filter((item) => item.typeLabel === selectedType);

  const effectiveStatus: S02ListStatus =
    status === 'default' && filteredItems.length === 0 ? 'empty' : status;

  const grouped = groupByDate(filteredItems);
  const periodLabel = getPeriodLabel(selectedPeriod);

  const isNotFound = effectiveStatus === 'notFound';

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-bg text-ink">
      <div className="no-scrollbar flex-1 overflow-y-auto">
        <PageShell className="min-h-full space-y-4 pt-[calc(var(--safe-area-top)+16px)] pb-6">
          {/* 1. 종목 헤더 */}
          <StockListHeader
            corpName={isNotFound ? null : corpName}
            stockCode={isNotFound ? null : stockCode}
            avatarLabel={avatarLabel}
            avatarColor={avatarColor}
            onBack={onBack}
          />

          {/* S-04: 404 찾을 수 없는 종목 */}
          {isNotFound ? (
            <div className="pt-8">
              <StateView
                icon={<SearchX className="h-5 w-5" />}
                title="찾을 수 없는 종목이에요"
                description="종목코드를 다시 확인하거나 홈에서 다른 종목을 검색해 보세요."
                actionLabel="홈으로"
                onAction={onGoHome}
              />
            </div>
          ) : (
            <>
              {/* 2. 유형 필터 필 */}
              <DisclosureTypeFilter value={selectedType} onChange={setSelectedType} />

              {/* 3. 건수 & 기간 바 */}
              <PeriodFilterBar
                totalCount={effectiveStatus === 'loading' ? undefined : filteredItems.length}
                period={selectedPeriod}
                onPeriodChange={setSelectedPeriod}
              />

              {/* 4. 본문 상태별 렌더링 */}
              {effectiveStatus === 'loading' && (
                <div className="space-y-2.5" aria-busy="true" aria-label="공시 목록 불러오는 중">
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
                      <div className="space-y-2.5">
                        {group.items.map((item) => (
                          <DisclosureCard
                            key={item.rceptNo}
                            showCompany={false}
                            typeLabel={item.typeLabel}
                            isCorrection={item.isCorrection}
                            title={item.title}
                            summaryLine={item.summaryLine}
                            dateLabel={item.dateLabel}
                            onClick={() => onSelectDisclosure?.(item.rceptNo)}
                          />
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
            </>
          )}

          {/* 5. 면책 문구 */}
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

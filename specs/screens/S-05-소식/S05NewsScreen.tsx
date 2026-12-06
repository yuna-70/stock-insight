import { useState } from 'react';
import { AlertCircle, ChevronRight, ExternalLink, Inbox } from 'lucide-react';
import {
  Badge,
  BottomNav,
  CompanyAvatar,
  DisclaimerFooter,
  PageShell,
  Skeleton,
  StateView,
  cn,
  type BottomNavTab,
} from '../../ui';
import type { NewsFeedItem, NewsFeedKind } from './fixtures';

export type S05FeedStatus = 'default' | 'loading' | 'empty' | 'error';
export type S05KindFilter = 'all' | NewsFeedKind;

export interface S05NewsScreenProps {
  status?: S05FeedStatus;
  items: readonly NewsFeedItem[];
  defaultKind?: S05KindFilter;
  isEndOfList?: boolean;
  showBottomNav?: boolean;
  onSelectDisclosure?: (rceptNo: string) => void;
  onSelectNews?: (url: string) => void;
  onOpenChat?: () => void;
  onRetry?: () => void;
}

const KIND_FILTER_OPTIONS: readonly { value: S05KindFilter; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'disclosure', label: '공시' },
  { value: 'news', label: '뉴스' },
];

const HIGHLIGHT_TONE_CLASS = {
  up: 'text-up',
  down: 'text-down',
  neutral: 'text-ink',
} as const;

export function S05NewsScreen({
  status = 'default',
  items,
  defaultKind = 'all',
  isEndOfList = true,
  showBottomNav = true,
  onSelectDisclosure,
  onSelectNews,
  onOpenChat,
  onRetry,
}: S05NewsScreenProps) {
  const [activeTab, setActiveTab] = useState<BottomNavTab>('news');
  const [selectedKind, setSelectedKind] = useState<S05KindFilter>(defaultKind);

  const filteredItems = items.filter(
    (item) => selectedKind === 'all' || item.kind === selectedKind,
  );

  const effectiveStatus: S05FeedStatus =
    status === 'default' && filteredItems.length === 0 ? 'empty' : status;

  const hasActiveFilter = selectedKind !== 'all';

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-bg text-ink">
      <div className="no-scrollbar flex-1 overflow-y-auto">
        <PageShell
          className={`min-h-full space-y-4 pt-[calc(var(--safe-area-top)+16px)] ${showBottomNav ? 'pb-24' : 'pb-6'}`}
        >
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
                  onClick={() => setSelectedKind(option.value)}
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

          {/* 3. 피드 상태별 렌더링 */}
          {effectiveStatus === 'loading' && (
            <div aria-busy="true" aria-label="주요 소식 불러오는 중" className="-mx-4">
              {[0, 1, 2, 3].map((index) => (
                <div key={index}>
                  {index > 0 && <div aria-hidden="true" className="mx-4 h-px bg-line/60" />}
                  <div className="space-y-2 px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <Skeleton className="h-5 w-5 rounded-full" />
                      <Skeleton className="h-3.5 w-28" />
                    </div>
                    <Skeleton className="h-4 w-11/12" />
                    <Skeleton className="h-3.5 w-2/3" />
                  </div>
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
              className="border-0 bg-transparent"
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
                  : '새로운 공시나 뉴스가 올라오면 이곳에 바로 정리해 드릴게요.'
              }
              actionLabel={hasActiveFilter ? '전체 소식 보기' : undefined}
              onAction={hasActiveFilter ? () => setSelectedKind('all') : undefined}
              className="border-0 bg-transparent"
            />
          )}

          {effectiveStatus === 'default' && (
            <div className="space-y-3">
              <div className="-mx-4">
                {filteredItems.map((item, index) => (
                  <div key={item.id}>
                    {index > 0 && <div aria-hidden="true" className="mx-4 h-px bg-line/60" />}

                    {item.kind === 'disclosure' ? (
                      <button
                        type="button"
                        onClick={() => onSelectDisclosure?.(item.rceptNo)}
                        className="flex w-full cursor-pointer items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-soft/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary active:bg-soft"
                      >
                        <div className="min-w-0 flex-1 space-y-1.5">
                          {/* 1줄: 종목 · 공시 유형 · 날짜 */}
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-1.5">
                              <CompanyAvatar
                                size="sm"
                                label={item.avatarLabel}
                                color={item.avatarColor}
                                className="h-5 w-5 rounded-full text-[9px]"
                              />
                              <span className="truncate text-caption font-semibold text-ink">
                                {item.corpName}
                              </span>
                              <Badge variant="type">{item.typeLabel}</Badge>
                              {item.isCorrection && <Badge variant="fix">정정</Badge>}
                            </div>
                            <span className="shrink-0 text-micro font-medium text-faint tabular-nums">
                              {item.dateLabel}
                            </span>
                          </div>

                          {/* 2줄: AI 한 줄 요약 또는 폴백 */}
                          {item.summaryLine ? (
                            <p className="line-clamp-2 text-body leading-snug font-semibold text-ink">
                              {item.summaryLine}
                            </p>
                          ) : (
                            <div className="space-y-0.5">
                              <p className="line-clamp-2 text-body leading-snug font-semibold text-ink">
                                {item.title}
                              </p>
                              <p className="text-caption text-faint">요약을 준비 중이에요</p>
                            </div>
                          )}

                          {/* 3줄: 핵심 수치 칩 */}
                          {item.highlights && item.highlights.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                              {item.highlights.map((chip) => (
                                <span
                                  key={`${chip.label}-${chip.value}`}
                                  className="inline-flex items-center gap-1 rounded-xs bg-soft px-2 py-0.5 text-micro tabular-nums"
                                >
                                  <span className="font-medium text-faint">{chip.label}</span>
                                  <span
                                    className={cn(
                                      'font-bold',
                                      HIGHLIGHT_TONE_CLASS[chip.tone ?? 'neutral'],
                                    )}
                                  >
                                    {chip.value}
                                  </span>
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0 text-faint" />
                      </button>
                    ) : (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(event) => {
                          if (onSelectNews) {
                            event.preventDefault();
                            onSelectNews(item.url);
                          }
                        }}
                        className="flex w-full cursor-pointer items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-soft/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary active:bg-soft"
                      >
                        <div className="min-w-0 flex-1 space-y-1.5">
                          {/* 1줄: 관련 종목(겹친 로고 + 외 N개) · 언론사 · 날짜 */}
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-1.5">
                              {item.relatedStocks.length > 0 && (
                                <>
                                  <div className="flex shrink-0 items-center -space-x-1.5">
                                    {item.relatedStocks.slice(0, 3).map((stock, stockIndex) => (
                                      <CompanyAvatar
                                        key={stock.stockCode}
                                        size="sm"
                                        label={stock.avatarLabel}
                                        color={stock.avatarColor}
                                        className={cn(
                                          'relative h-5 w-5 rounded-full text-[9px] ring-[1.5px] ring-bg',
                                          stockIndex === 0
                                            ? 'z-30'
                                            : stockIndex === 1
                                              ? 'z-20'
                                              : 'z-10',
                                        )}
                                      />
                                    ))}
                                  </div>
                                  <span className="truncate text-caption font-semibold text-ink">
                                    {item.relatedStocks.length === 1
                                      ? item.relatedStocks[0].corpName
                                      : `${item.relatedStocks[0].corpName} +${item.relatedStocks.length - 1}`}
                                  </span>
                                  <span className="shrink-0 text-micro text-faint">
                                    · {item.source}
                                  </span>
                                </>
                              )}
                              {item.relatedStocks.length === 0 && (
                                <span className="truncate text-caption font-semibold text-sub">
                                  {item.source}
                                </span>
                              )}
                            </div>
                            <span className="shrink-0 text-micro font-medium text-faint tabular-nums">
                              {item.dateLabel}
                            </span>
                          </div>

                          {/* 2줄: 뉴스 제목 */}
                          <p className="line-clamp-2 text-body leading-snug font-semibold text-ink">
                            {item.title}
                          </p>

                          {/* 3줄: 1줄 요약 */}
                          {item.summaryLine && (
                            <p className="line-clamp-2 text-caption leading-relaxed text-sub">
                              {item.summaryLine}
                            </p>
                          )}
                        </div>

                        <ExternalLink
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0 text-faint"
                        />
                      </a>
                    )}
                  </div>
                ))}
              </div>

              {isEndOfList && (
                <p className="py-2 text-center text-caption text-faint">더 이상 소식이 없어요</p>
              )}
            </div>
          )}

          {/* 4. 면책 문구 */}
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

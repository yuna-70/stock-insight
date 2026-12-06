import { useState } from 'react';
import { AlertCircle, Inbox } from 'lucide-react';
import {
  BottomNav,
  DisclaimerFooter,
  DisclosureCard,
  DisclosureCardSkeleton,
  HomeAiPromptCard,
  PageShell,
  StateView,
  type BottomNavTab,
} from '../../ui';
import type { HomeDisclosureItem } from './fixtures';

export type S01FeedStatus = 'default' | 'loading' | 'empty' | 'error';

export interface S01HomeScreenProps {
  /** 마지막 수집 시각 (null이면 '최근 90일' 표시) */
  lastUpdatedLabel?: string | null;
  /** 피드 상태 */
  status?: S01FeedStatus;
  /** 최근 공시 목록 (최대 5건) */
  disclosures: readonly HomeDisclosureItem[];
  /** 이번 주 올라온 공시 건수 (0이면 숨김) */
  weeklyCount?: number;
  /** AI 닉네임 (예: '공시봇' → '공시봇에게 바로 물어보세요') */
  assistantName?: string;
  /** AI 추천 질문 목록 */
  aiPrompts?: readonly string[];
  /** 하단 Liquid Glass BottomNav 노출 여부 (v2+) */
  showBottomNav?: boolean;
  onSelectPrompt?: (prompt: string) => void;
  onOpenChat?: () => void;
  onSelectDisclosure?: (rceptNo: string) => void;
  onRetry?: () => void;
}

export function S01HomeScreen({
  lastUpdatedLabel,
  status = 'default',
  disclosures,
  weeklyCount = 0,
  assistantName,
  aiPrompts = [],
  showBottomNav = true,
  onSelectPrompt,
  onOpenChat,
  onSelectDisclosure,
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

          {/* 1. AI 추천 질문 */}
          <HomeAiPromptCard
            assistantName={assistantName}
            prompts={aiPrompts}
            onSelectPrompt={onSelectPrompt}
            onOpenChat={onOpenChat}
          />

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

          {/* 3. 면책 문구 */}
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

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
  type HomeAiPromptStatus,
} from '../../ui';
import type { HomeDisclosureItem } from './fixtures';

export type S01FeedStatus = 'default' | 'loading' | 'empty' | 'error';

export interface S01HomeScreenProps {
  /** 피드 상태 */
  status?: S01FeedStatus;
  /** AI 추천 질문 섹션 상태 (피드 상태와 독립 제어) */
  promptStatus?: HomeAiPromptStatus;
  /** 최근 공시 목록 (홈에서는 최대 3건 노출) */
  disclosures: readonly HomeDisclosureItem[];
  /** AI 닉네임 (예: '공시봇' → '공시봇에게 바로 물어보세요') */
  assistantName?: string;
  /** AI 추천 질문 목록 */
  aiPrompts?: readonly string[];
  /** 3건 이후 더 많은 소식이 있는지 여부 (미지정 시 disclosures.length >= 3이면 true) */
  hasMoreDisclosures?: boolean;
  /** 하단 Liquid Glass BottomNav 노출 여부 (v2+) */
  showBottomNav?: boolean;
  onSelectPrompt?: (prompt: string) => void;
  onOpenChat?: () => void;
  onRetryPrompts?: () => void;
  onSelectDisclosure?: (rceptNo: string) => void;
  onViewMore?: () => void;
  onRetry?: () => void;
}

export function S01HomeScreen({
  status = 'default',
  promptStatus = 'default',
  disclosures,
  assistantName,
  aiPrompts = [],
  hasMoreDisclosures,
  showBottomNav = true,
  onSelectPrompt,
  onOpenChat,
  onRetryPrompts,
  onSelectDisclosure,
  onViewMore,
  onRetry,
}: S01HomeScreenProps) {
  const [activeTab, setActiveTab] = useState<BottomNavTab>('home');
  const visibleDisclosures = disclosures.slice(0, 3);
  const showMore = status === 'default' && (hasMoreDisclosures ?? disclosures.length >= 3);

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-bg text-ink">
      <div className="no-scrollbar flex-1 overflow-y-auto">
        <PageShell
          className={`min-h-full space-y-6 pt-[calc(var(--safe-area-top)+16px)] ${showBottomNav ? 'pb-24' : 'pb-6'}`}
        >
          <h1 className="sr-only">홈</h1>

          {/* 1. AI 추천 질문 */}
          <HomeAiPromptCard
            status={promptStatus}
            assistantName={assistantName}
            prompts={aiPrompts}
            onSelectPrompt={onSelectPrompt}
            onOpenChat={onOpenChat}
            onRetry={onRetryPrompts}
          />

          {/* 2. 주요 소식 피드 */}
          <section aria-label="주요 소식" className="space-y-3">
            <h2 className="text-title font-bold text-ink">주요 소식</h2>

            {status === 'loading' && (
              <div
                className="overflow-hidden rounded-lg bg-card shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]"
                aria-busy="true"
                aria-label="주요 소식 불러오는 중"
              >
                <DisclosureCardSkeleton variant="row" />
                <div aria-hidden="true" className="mx-4 h-px bg-line/60" />
                <DisclosureCardSkeleton variant="row" />
                <div aria-hidden="true" className="mx-4 h-px bg-line/60" />
                <DisclosureCardSkeleton variant="row" />
              </div>
            )}

            {status === 'empty' && (
              <StateView
                icon={<Inbox className="h-5 w-5" />}
                title="최근 90일 동안 올라온 소식이 없어요"
                description="새로운 소식이 올라오면 이곳에 바로 정리해 드릴게요."
              />
            )}

            {status === 'error' && (
              <StateView
                tone="error"
                icon={<AlertCircle className="h-5 w-5" />}
                title="소식을 불러오지 못했어요"
                description="네트워크 상태를 확인한 뒤 다시 시도해 주세요."
                actionLabel="다시 시도"
                onAction={onRetry}
              />
            )}

            {status === 'default' && (
              <div className="overflow-hidden rounded-lg bg-card shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]">
                <div>
                  {visibleDisclosures.map((item, index) => (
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
                {showMore && (
                  <>
                    <div aria-hidden="true" className="mx-4 h-px bg-line/60" />
                    <button
                      type="button"
                      onClick={onViewMore}
                      className="flex h-12 w-full cursor-pointer items-center justify-center text-caption font-semibold text-sub transition-colors hover:bg-soft/40 hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary active:bg-soft/70"
                    >
                      주요 소식 더보기
                    </button>
                  </>
                )}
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

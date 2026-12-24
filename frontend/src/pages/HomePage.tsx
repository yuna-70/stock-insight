import { useQuery } from '@tanstack/react-query';
import { AlertCircle, Inbox } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  DisclaimerFooter,
  DisclosureCard,
  DisclosureCardSkeleton,
  HomeAiPromptCard,
  PageShell,
  StateView,
} from '@stock-insight/specs/ui';
import { recentDisclosuresQueryOptions } from '../api/disclosures';
import { useDelayedLoading } from '../hooks/useDelayedLoading';
import { getCompanyAvatarMeta } from '../utils/companyMeta';
import {
  formatRelativeDate,
  getDisclosureTypeLabel,
  mapHighlights,
  stripCorrectionPrefix,
} from '../utils/disclosureMapper';

const HOME_AI_PROMPTS = [
  '삼성전자 이번 3분기 실적 어땠어?',
  'SK하이닉스 영업이익이 얼마나 늘었어?',
  '배당 결정 공시는 뭘 봐야 해?',
] as const;

export function HomePage() {
  const navigate = useNavigate();
  const query = useQuery(recentDisclosuresQueryOptions(3));
  const showSkeleton = useDelayedLoading(query.isPending);

  const disclosures = query.data?.disclosures.slice(0, 3) ?? [];
  const hasMore = Boolean(query.data?.has_more);

  return (
    <PageShell className="min-h-dvh space-y-6 pt-[calc(var(--safe-area-top)+16px)] pb-24">
      <h1 className="sr-only">홈</h1>

      {/* 1. AI 추천 질문 */}
      <HomeAiPromptCard
        prompts={HOME_AI_PROMPTS}
        onOpenChat={() => navigate('/chat')}
        onSelectPrompt={(prompt) => navigate(`/chat?q=${encodeURIComponent(prompt)}`)}
      />

      {/* 2. 주요 소식 피드 */}
      <section aria-label="주요 소식" className="space-y-3">
        <h2 className="text-title font-bold text-ink">주요 소식</h2>

        {query.isPending && showSkeleton && (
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

        {query.isError && (
          <StateView
            tone="error"
            icon={<AlertCircle className="h-5 w-5" />}
            title="소식을 불러오지 못했어요"
            description="네트워크 상태를 확인한 뒤 다시 시도해 주세요."
            actionLabel="다시 시도"
            onAction={() => void query.refetch()}
          />
        )}

        {!query.isPending && !query.isError && disclosures.length === 0 && (
          <StateView
            icon={<Inbox className="h-5 w-5" />}
            title="아직 올라온 소식이 없어요"
            description="새로운 소식이 올라오면 이곳에 바로 정리해 드릴게요."
          />
        )}

        {!query.isPending && !query.isError && disclosures.length > 0 && (
          <div className="overflow-hidden rounded-lg bg-card shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]">
            <div>
              {disclosures.map((item, index) => {
                const avatar = getCompanyAvatarMeta(item.stock_code, item.corp_name);
                return (
                  <div key={item.rcept_no}>
                    {index > 0 && <div aria-hidden="true" className="mx-4 h-px bg-line/60" />}
                    <DisclosureCard
                      variant="row"
                      showCompany
                      showBadges={false}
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
                    />
                  </div>
                );
              })}
            </div>

            {hasMore && (
              <>
                <div aria-hidden="true" className="mx-4 h-px bg-line/60" />
                <button
                  type="button"
                  onClick={() => navigate('/news')}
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
  );
}

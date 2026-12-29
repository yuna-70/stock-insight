import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AlertCircle, ArrowUpRight, ExternalLink, FileSpreadsheet, SearchX } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  AiSummaryCard,
  Badge,
  BrandSymbol,
  DisclaimerFooter,
  DisclosureDetailHeader,
  EarningsKpiGrid,
  KeyFactList,
  KeyMetricGrid,
  PageShell,
  Skeleton,
  StateView,
  YoyComparisonChart,
} from '@stock-insight/specs/ui';
import { isNotFoundError } from '../api/client';
import { disclosureDetailQueryOptions } from '../api/disclosures';
import { useDelayedLoading } from '../hooks/useDelayedLoading';
import { getCompanyAvatarMeta } from '../utils/companyMeta';
import {
  formatDetailDate,
  formatKoreanMonthDay,
  getDisclosureTypeLabel,
  mapNumberRows,
  stripCorrectionPrefix,
} from '../utils/disclosureMapper';

export function DisclosureDetailPage() {
  const { rceptNo = '' } = useParams();
  const navigate = useNavigate();

  const query = useQuery(disclosureDetailQueryOptions(rceptNo));
  const showSkeleton = useDelayedLoading(query.isPending);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [rceptNo]);

  const isNotFound = !rceptNo || isNotFoundError(query.error);
  const isError = query.isError && !isNotFound;
  const detail = !isNotFound && !isError ? query.data : undefined;

  const avatar = detail ? getCompanyAvatarMeta(detail.stock_code, detail.corp_name) : undefined;
  const numbers = detail ? mapNumberRows(detail.numbers) : [];
  const resolvedAiPrompt = detail?.ai_prompt.trim() || '이 공시 핵심만 더 쉽게 알려줘';

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate('/');
  };

  return (
    <div className="relative min-h-dvh bg-bg text-ink">
      {/* 1. 상단 플로팅 Liquid Glass 헤더 */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 mx-auto w-full max-w-[480px]">
        <DisclosureDetailHeader
          corpName={detail ? detail.corp_name : null}
          stockCode={detail ? detail.stock_code : null}
          avatarLabel={avatar?.avatarLabel}
          avatarColor={avatar?.avatarColor}
          onBack={handleBack}
          onSelectStock={detail ? () => navigate(`/stocks/${detail.stock_code}`) : undefined}
        />
      </div>

      {/* 2. 본문 */}
      <PageShell className="min-h-dvh space-y-5 pt-[calc(var(--safe-area-top)+68px)] pb-[max(24px,var(--safe-area-bottom))]">
        {/* 로딩 상태 */}
        {query.isPending && !isNotFound && showSkeleton && (
          <div className="space-y-5" aria-busy="true" aria-label="공시 상세 불러오는 중">
            {/* 공시 제목·배지 */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5">
                <Skeleton className="h-5 w-11 rounded-sm" />
                <Skeleton className="h-3.5 w-20" />
              </div>
              <Skeleton className="h-6 w-4/5" />
            </div>

            {/* 오픈 AI 요약 */}
            <div className="space-y-2.5 py-1">
              <div className="flex items-center gap-2">
                <Skeleton className="h-7 w-7 rounded-full" />
                <Skeleton className="h-4 w-48" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-11/12" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
            </div>

            {/* 젤리 질문 말풍선 */}
            <div className="flex min-h-14 items-center gap-2.5 rounded-2xl rounded-br-xs bg-soft/65 px-3.5 py-2.5">
              <Skeleton className="h-6 w-6 rounded-full" />
              <div className="flex-1 space-y-1.5">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-4 w-44" />
              </div>
            </div>

            {/* 핵심 KPI 2열 카드 */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="space-y-2 rounded-lg bg-card p-3.5 shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]">
                <Skeleton className="h-3.5 w-12" />
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-3 w-20" />
              </div>
              <div className="space-y-2 rounded-lg bg-card p-3.5 shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]">
                <Skeleton className="h-3.5 w-14" />
                <Skeleton className="h-6 w-24" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>

            {/* 올해 vs 작년 비교 카드 */}
            <div className="space-y-3.5 rounded-lg bg-card p-4 shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]">
              <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-6 w-28 rounded-sm" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-2.5 w-4/5 rounded-full" />
                <Skeleton className="h-2.5 w-3/4 rounded-full" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-3.5 w-full" />
                <Skeleton className="h-2.5 w-3/4 rounded-full" />
                <Skeleton className="h-2.5 w-2/3 rounded-full" />
              </div>
            </div>

            {/* DART 원문 보기 버튼 */}
            <Skeleton className="h-11 w-full rounded-lg" />
          </div>
        )}

        {/* 404 상태 */}
        {isNotFound && (
          <div className="pt-8">
            <StateView
              icon={<SearchX className="h-5 w-5" />}
              title="찾을 수 없는 공시예요"
              description="삭제되었거나 잘못된 공시 주소예요. 홈에서 다시 찾아보세요."
              actionLabel="홈으로"
              onAction={() => navigate('/')}
              className="border-0 bg-transparent"
            />
          </div>
        )}

        {/* 오류 상태 */}
        {isError && (
          <div className="pt-8">
            <StateView
              tone="error"
              icon={<AlertCircle className="h-5 w-5" />}
              title="공시를 불러오지 못했어요"
              description="네트워크 상태를 확인한 뒤 다시 시도해 주세요."
              actionLabel="다시 시도"
              onAction={() => void query.refetch()}
              className="border-0 bg-transparent"
            />
          </div>
        )}

        {/* 정상 상세 본문 */}
        {detail && (
          <>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant="type">{getDisclosureTypeLabel(detail.type)}</Badge>
                {detail.is_correction && <Badge variant="fix">정정</Badge>}
                <span className="text-micro font-medium text-faint tabular-nums">
                  {formatDetailDate(detail.rcept_dt)}
                </span>
              </div>
              <h1 className="text-title font-bold text-ink">
                {stripCorrectionPrefix(detail.report_nm)}
              </h1>
            </div>

            <AiSummaryCard
              dateLabel={formatKoreanMonthDay(detail.rcept_dt)}
              headline={detail.headline ?? null}
              summary={detail.summary ?? null}
            />

            {/* 젤리에게 더 물어보기 말풍선 */}
            <button
              type="button"
              onClick={() =>
                navigate(
                  `/chat?q=${encodeURIComponent(resolvedAiPrompt)}&rcept_no=${encodeURIComponent(detail.rcept_no)}`,
                )
              }
              className="group flex min-h-14 w-full cursor-pointer items-center justify-between gap-2.5 rounded-2xl rounded-br-xs bg-soft/65 px-3.5 py-2.5 text-left transition-all duration-150 hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.99]"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <BrandSymbol size="sm" pose="searching" className="h-7 w-7 shrink-0" />
                <div className="min-w-0">
                  <span className="block truncate text-micro font-medium text-faint">
                    젤리에게 더 물어보기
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

            <EarningsKpiGrid numbers={numbers} />

            {numbers.length === 0 && <KeyMetricGrid metrics={detail.key_metrics ?? []} />}

            <YoyComparisonChart key={detail.rcept_no} numbers={numbers} />

            <KeyFactList facts={detail.key_facts ?? []} />

            {numbers.length === 0 && detail.type === 'earnings' && (
              <StateView
                icon={<FileSpreadsheet className="h-5 w-5" />}
                title="실적 숫자를 불러오지 못했어요"
                description="아래 DART 원문 보기에서 정확한 숫자를 확인해 주세요."
                className="border-0 bg-transparent"
              />
            )}

            {/* DART 원문 보기 (본문 하단 인라인) */}
            <a
              href={detail.dart_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-12 w-full items-center justify-center gap-1.5 rounded-lg bg-soft px-4 py-3 text-caption font-semibold text-ink transition-colors hover:bg-track/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:bg-track"
            >
              DART 원문 보기
              <ExternalLink aria-hidden="true" className="h-4 w-4 text-sub" />
            </a>

            {detail.summary_info && (
              <p className="px-1 text-micro text-faint tabular-nums">
                요약 생성 · {detail.summary_info.created_at.slice(0, 16).replace('T', ' ')}
              </p>
            )}
          </>
        )}

        {/* 면책 문구 */}
        {!isNotFound && !isError && <DisclaimerFooter text={detail?.disclaimer} className="pt-2" />}
      </PageShell>
    </div>
  );
}

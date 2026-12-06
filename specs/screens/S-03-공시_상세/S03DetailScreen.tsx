import { AlertCircle, ArrowUpRight, FileSpreadsheet, SearchX } from 'lucide-react';
import {
  AiSummaryCard,
  Badge,
  BrandSymbol,
  CorrectionBanner,
  DartStickyCta,
  DisclaimerFooter,
  DisclosureDetailHeader,
  EarningsKpiGrid,
  PageShell,
  Skeleton,
  StateView,
  YoyComparisonChart,
} from '../../ui';
import type { S03DetailFixture } from './fixtures';

export type S03DetailStatus = 'default' | 'loading' | 'notFound' | 'error';

export interface S03DetailScreenProps {
  detail?: S03DetailFixture | null;
  status?: S03DetailStatus;
  /** AI 닉네임 (기본: '젤리') */
  assistantName?: string;
  /** 공시 기반 추천 질문 (미지정 시 기본 질문 폴백) */
  aiPrompt?: string | null;
  onBack?: () => void;
  onSelectStock?: (stockCode: string) => void;
  onAskAi?: (prompt: string) => void;
  onGoHome?: () => void;
  onRetry?: () => void;
  onViewLatestCorrection?: () => void;
}

function formatDetailDate(rceptDt: string): string {
  return rceptDt.replace(/-/g, '.');
}

function formatKoreanMonthDay(rceptDt: string): string | null {
  const parts = rceptDt.split('-');
  if (parts.length !== 3) return null;
  const month = Number.parseInt(parts[1], 10);
  const day = Number.parseInt(parts[2], 10);
  if (Number.isNaN(month) || Number.isNaN(day)) return null;
  return `${month}월 ${day}일`;
}

export function S03DetailScreen({
  detail,
  status = 'default',
  assistantName = '젤리',
  aiPrompt,
  onBack,
  onSelectStock,
  onAskAi,
  onGoHome,
  onRetry,
  onViewLatestCorrection,
}: S03DetailScreenProps) {
  const isErrorOrNotFound = status === 'notFound' || status === 'error';
  const showCta = status === 'default' && Boolean(detail);
  const trimmedAiName = assistantName.trim() || '젤리';
  const resolvedAiPrompt = aiPrompt?.trim() || '이 공시 핵심만 더 쉽게 알려줘';

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-bg text-ink">
      {/* 1. 상단 플로팅 Liquid Glass 헤더 */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30">
        <DisclosureDetailHeader
          corpName={status === 'default' && detail ? detail.corp_name : null}
          stockCode={status === 'default' && detail ? detail.stock_code : null}
          avatarLabel={detail?.avatar_label}
          avatarColor={detail?.avatar_color}
          onBack={onBack}
          onSelectStock={
            status === 'default' && detail && onSelectStock
              ? () => onSelectStock(detail.stock_code)
              : undefined
          }
        />
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto">
        <PageShell
          className={`min-h-full space-y-5 pt-[calc(var(--safe-area-top)+68px)] ${showCta ? 'pb-24' : 'pb-6'}`}
        >
          {/* 로딩 상태 */}
          {status === 'loading' && (
            <div className="space-y-4" aria-busy="true" aria-label="공시 상세 불러오는 중">
              <div className="space-y-2">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-6 w-4/5" />
              </div>
              <div className="space-y-3 rounded-lg bg-card p-4 shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <Skeleton className="h-24 w-full rounded-lg" />
                <Skeleton className="h-24 w-full rounded-lg" />
              </div>
            </div>
          )}

          {/* 404 상태 */}
          {status === 'notFound' && (
            <div className="pt-8">
              <StateView
                icon={<SearchX className="h-5 w-5" />}
                title="찾을 수 없는 공시예요"
                description="삭제되었거나 잘못된 공시 주소예요. 홈에서 다시 찾아보세요."
                actionLabel="홈으로"
                onAction={onGoHome}
                className="border-0 bg-transparent"
              />
            </div>
          )}

          {/* 오류 상태 */}
          {status === 'error' && (
            <div className="pt-8">
              <StateView
                tone="error"
                icon={<AlertCircle className="h-5 w-5" />}
                title="공시를 불러오지 못했어요"
                description="네트워크 상태를 확인한 뒤 다시 시도해 주세요."
                actionLabel="다시 시도"
                onAction={onRetry}
                className="border-0 bg-transparent"
              />
            </div>
          )}

          {/* 정상 상세 본문 (단일 스크롤 통합) */}
          {status === 'default' && detail && (
            <>
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="type">{detail.type}</Badge>
                  {detail.is_correction && <Badge variant="fix">정정</Badge>}
                  <span className="text-micro font-medium text-faint tabular-nums">
                    {formatDetailDate(detail.rcept_dt)}
                  </span>
                </div>
                <h1 className="text-title font-bold text-ink">{detail.report_nm}</h1>
              </div>

              {detail.correction_banner && (
                <CorrectionBanner
                  variant={detail.correction_banner.variant}
                  correctionDateLabel={detail.correction_banner.correctionDateLabel}
                  onViewLatest={onViewLatestCorrection}
                />
              )}

              <AiSummaryCard
                assistantName={trimmedAiName}
                dateLabel={formatKoreanMonthDay(detail.rcept_dt)}
                headline={detail.headline}
                summary={detail.summary}
              />

              <EarningsKpiGrid numbers={detail.numbers} />

              <YoyComparisonChart numbers={detail.numbers} />

              {detail.numbers.length === 0 && detail.type === '실적' && (
                <StateView
                  icon={<FileSpreadsheet className="h-5 w-5" />}
                  title="실적 숫자를 불러오지 못했어요"
                  description="아래 DART 원문 보기에서 정확한 숫자를 확인해 주세요."
                  className="border-0 bg-transparent"
                />
              )}

              {/* 젤리에게 이어서 물어보기 말풍선 */}
              <button
                type="button"
                onClick={() => onAskAi?.(resolvedAiPrompt)}
                className="group flex min-h-14 w-full cursor-pointer items-center justify-between gap-2.5 rounded-2xl rounded-br-xs bg-soft/65 px-3.5 py-2.5 text-left transition-all duration-150 hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.99]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <BrandSymbol size="sm" className="shrink-0" />
                  <div className="min-w-0">
                    <span className="block truncate text-micro font-medium text-faint">
                      {trimmedAiName}에게 더 물어보기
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

              {detail.summary_info && (
                <p className="px-1 text-micro text-faint tabular-nums">
                  요약 생성 · {detail.summary_info.created_at.slice(0, 16).replace('T', ' ')}
                </p>
              )}
            </>
          )}

          {/* 면책 문구 */}
          {!isErrorOrNotFound && (
            <DisclaimerFooter text={detail?.disclaimer ?? undefined} className="pt-2" />
          )}
        </PageShell>
      </div>

      {/* 하단 플로팅 Liquid Glass DART 원문 CTA */}
      {status === 'default' && detail && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30">
          <DartStickyCta href={detail.dart_url} position="static" />
        </div>
      )}
    </div>
  );
}

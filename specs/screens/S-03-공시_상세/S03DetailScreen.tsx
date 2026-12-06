import { AlertCircle, SearchX } from 'lucide-react';
import {
  AiSummaryCard,
  CorrectionBanner,
  DartStickyCta,
  DisclaimerFooter,
  DisclosureDetailHeader,
  EarningsKpiGrid,
  FinancialNumbersTable,
  PageShell,
  Skeleton,
  StateView,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  YoyComparisonChart,
} from '../../ui';
import type { S03DetailFixture } from './fixtures';

export type S03DetailStatus = 'default' | 'loading' | 'notFound' | 'error';

export interface S03DetailScreenProps {
  detail?: S03DetailFixture | null;
  status?: S03DetailStatus;
  defaultTab?: 'summary' | 'numbers';
  onBack?: () => void;
  onGoHome?: () => void;
  onRetry?: () => void;
  onViewLatestCorrection?: () => void;
}

function formatDetailDate(rceptDt: string): string {
  return rceptDt.replace(/-/g, '.');
}

export function S03DetailScreen({
  detail,
  status = 'default',
  defaultTab = 'summary',
  onBack,
  onGoHome,
  onRetry,
  onViewLatestCorrection,
}: S03DetailScreenProps) {
  const isErrorOrNotFound = status === 'notFound' || status === 'error';

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-bg text-ink">
      <div className="no-scrollbar flex-1 overflow-y-auto">
        <PageShell className="min-h-full space-y-5 pt-[calc(var(--safe-area-top)+16px)] pb-6">
          {/* 1. 상세 헤더 */}
          <DisclosureDetailHeader
            corpName={status === 'default' && detail ? detail.corp_name : null}
            stockCode={status === 'default' && detail ? detail.stock_code : null}
            avatarLabel={detail?.avatar_label}
            avatarColor={detail?.avatar_color}
            typeLabel={status === 'default' && detail ? detail.type : undefined}
            isCorrection={status === 'default' && Boolean(detail?.is_correction)}
            reportName={status === 'default' && detail ? detail.report_nm : undefined}
            dateLabel={
              status === 'default' && detail ? formatDetailDate(detail.rcept_dt) : undefined
            }
            onBack={onBack}
          />

          {/* 로딩 상태 */}
          {status === 'loading' && (
            <div className="space-y-4" aria-busy="true" aria-label="공시 상세 불러오는 중">
              <div className="space-y-2">
                <Skeleton className="h-6 w-4/5" />
                <Skeleton className="h-4 w-28" />
              </div>
              <Skeleton className="h-10 w-full rounded-md" />
              <div className="space-y-3 rounded-lg border border-line bg-card p-4">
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
              />
            </div>
          )}

          {/* 오류 상태 */}
          {status === 'error' && (
            <div className="pt-8">
              <StateView
                icon={<AlertCircle className="h-5 w-5" />}
                title="공시를 불러오지 못했어요"
                description="네트워크 상태를 확인한 뒤 다시 시도해 주세요."
                actionLabel="다시 시도"
                onAction={onRetry}
              />
            </div>
          )}

          {/* 정상 상세 본문 */}
          {status === 'default' && detail && (
            <>
              {detail.correction_banner && (
                <CorrectionBanner
                  variant={detail.correction_banner.variant}
                  correctionDateLabel={detail.correction_banner.correctionDateLabel}
                  onViewLatest={onViewLatestCorrection}
                />
              )}

              <Tabs defaultValue={defaultTab} className="space-y-4">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="summary">요약</TabsTrigger>
                  <TabsTrigger value="numbers">숫자 표</TabsTrigger>
                </TabsList>

                <TabsContent value="summary" className="space-y-4">
                  <AiSummaryCard
                    headline={detail.headline}
                    summary={detail.summary}
                    evidence={detail.evidence}
                    isVerified={Boolean(detail.summary)}
                  />

                  <EarningsKpiGrid numbers={detail.numbers} />

                  <YoyComparisonChart numbers={detail.numbers} />

                  {detail.summary_info && (
                    <p className="px-1 text-micro text-faint tabular-nums">
                      요약 생성 · {detail.summary_info.created_at.slice(0, 16).replace('T', ' ')}
                    </p>
                  )}
                </TabsContent>

                <TabsContent value="numbers">
                  <FinancialNumbersTable
                    numbers={detail.numbers}
                    isEarnings={detail.type === '실적'}
                  />
                </TabsContent>
              </Tabs>
            </>
          )}

          {/* 면책 문구 */}
          {!isErrorOrNotFound && (
            <DisclaimerFooter text={detail?.disclaimer ?? undefined} className="pt-2" />
          )}
        </PageShell>
      </div>

      {/* 하단 고정 DART 원문 CTA */}
      {status === 'default' && detail && (
        <DartStickyCta href={detail.dart_url} position="static" className="shrink-0" />
      )}
    </div>
  );
}

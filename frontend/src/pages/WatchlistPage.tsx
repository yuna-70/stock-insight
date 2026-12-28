import { useQuery } from '@tanstack/react-query';
import { AlertCircle, ChevronRight, Heart, Inbox } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { StockItem } from '@stock-insight/specs/api';
import {
  CompanyAvatar,
  DisclaimerFooter,
  PageShell,
  Skeleton,
  StateView,
  cn,
} from '@stock-insight/specs/ui';
import { stocksQueryOptions } from '../api/stocks';
import { useDelayedLoading } from '../hooks/useDelayedLoading';
import { useWatchlist } from '../hooks/useWatchlist';
import { getCompanyAvatarMeta } from '../utils/companyMeta';

interface StockRowListProps {
  stocks: readonly StockItem[];
  isWatchlisted: (stockCode: string) => boolean;
  onSelectStock: (stockCode: string) => void;
  onToggleWatchlist: (stockCode: string) => void;
}

function StockRowList({
  stocks,
  isWatchlisted,
  onSelectStock,
  onToggleWatchlist,
}: StockRowListProps) {
  return (
    <div className="overflow-hidden rounded-lg bg-card shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]">
      {stocks.map((stock, index) => {
        const avatar = getCompanyAvatarMeta(stock.stock_code, stock.corp_name);
        const watchlisted = isWatchlisted(stock.stock_code);

        return (
          <div key={stock.stock_code}>
            {index > 0 && <div aria-hidden="true" className="mx-4 h-px bg-line/60" />}
            <div className="flex items-center gap-1 pr-2">
              <button
                type="button"
                onClick={() => onSelectStock(stock.stock_code)}
                className="group flex min-w-0 flex-1 cursor-pointer items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-soft/40 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary active:bg-soft/70"
              >
                <CompanyAvatar
                  label={avatar.avatarLabel}
                  color={avatar.avatarColor}
                  size="sm"
                  className="h-9 w-9 shrink-0 rounded-full text-micro"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-body font-semibold text-ink">{stock.corp_name}</p>
                  <p className="text-micro font-medium text-faint tabular-nums">
                    {stock.stock_code}
                  </p>
                </div>
                <ChevronRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-faint transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-sub"
                />
              </button>

              <button
                type="button"
                aria-label={`${stock.corp_name} 관심 종목 ${watchlisted ? '해제' : '등록'}`}
                aria-pressed={watchlisted}
                onClick={() => onToggleWatchlist(stock.stock_code)}
                className={cn(
                  'flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95',
                  watchlisted ? 'text-up' : 'text-faint hover:text-sub',
                )}
              >
                <Heart
                  aria-hidden="true"
                  className="h-4.5 w-4.5"
                  fill={watchlisted ? 'currentColor' : 'none'}
                />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function WatchlistPage() {
  const navigate = useNavigate();
  const query = useQuery(stocksQueryOptions());
  const showSkeleton = useDelayedLoading(query.isPending);
  const { isWatchlisted, toggleWatchlist } = useWatchlist();

  const stocks = query.data?.stocks ?? [];
  const watchlistedStocks = stocks.filter((stock) => isWatchlisted(stock.stock_code));

  return (
    <PageShell className="min-h-dvh space-y-6 pt-[calc(var(--safe-area-top)+16px)] pb-24">
      <h1 className="text-title font-bold text-ink">관심</h1>

      {query.isPending && showSkeleton && (
        <div
          aria-busy="true"
          aria-label="지원 종목 불러오는 중"
          className="overflow-hidden rounded-lg bg-card shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]"
        >
          {[0, 1, 2].map((index) => (
            <div key={index}>
              {index > 0 && <div aria-hidden="true" className="mx-4 h-px bg-line/60" />}
              <div className="flex items-center gap-3 px-4 py-3.5" aria-hidden="true">
                <Skeleton className="h-9 w-9 shrink-0 rounded-full" />
                <div className="flex-1 space-y-1.5">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-3 w-14" />
                </div>
                <Skeleton className="h-8 w-8 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      )}

      {query.isError && (
        <StateView
          tone="error"
          icon={<AlertCircle className="h-5 w-5" />}
          title="종목 목록을 불러오지 못했어요"
          description="네트워크 상태를 확인한 뒤 다시 시도해 주세요."
          actionLabel="다시 시도"
          onAction={() => void query.refetch()}
        />
      )}

      {!query.isPending && !query.isError && stocks.length === 0 && (
        <StateView
          icon={<Inbox className="h-5 w-5" />}
          title="아직 지원하는 종목이 없어요"
          description="공시를 수집 중인 종목이 준비되면 이곳에 표시해 드릴게요."
        />
      )}

      {!query.isPending && !query.isError && stocks.length > 0 && (
        <>
          <section aria-label="내 관심 종목" className="space-y-3">
            <h2 className="text-body font-bold text-ink">내 관심 종목</h2>
            {watchlistedStocks.length > 0 ? (
              <StockRowList
                stocks={watchlistedStocks}
                isWatchlisted={isWatchlisted}
                onSelectStock={(stockCode) => navigate(`/stocks/${stockCode}`)}
                onToggleWatchlist={toggleWatchlist}
              />
            ) : (
              <div className="flex items-center gap-3 rounded-lg bg-card px-4 py-4 shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-soft text-faint">
                  <Heart aria-hidden="true" className="h-4.5 w-4.5" />
                </span>
                <p className="text-caption text-sub">
                  하트를 눌러 관심 종목을 모아보세요. 브라우저에 자동 저장돼요.
                </p>
              </div>
            )}
          </section>

          <section aria-label="공시 지원 종목" className="space-y-3">
            <h2 className="text-body font-bold text-ink">공시 지원 종목</h2>
            <StockRowList
              stocks={stocks}
              isWatchlisted={isWatchlisted}
              onSelectStock={(stockCode) => navigate(`/stocks/${stockCode}`)}
              onToggleWatchlist={toggleWatchlist}
            />
          </section>
        </>
      )}

      <DisclaimerFooter />
    </PageShell>
  );
}

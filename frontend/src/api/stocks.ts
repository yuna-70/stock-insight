import { queryOptions } from '@tanstack/react-query';
import type { StockList } from '@stock-insight/specs/api';
import { apiGet } from './client';

export const stockKeys = {
  all: ['stocks'] as const,
};

export function fetchStocks(signal?: AbortSignal): Promise<StockList> {
  return apiGet<StockList>('/stocks', undefined, signal);
}

export function stocksQueryOptions() {
  return queryOptions({
    queryKey: stockKeys.all,
    queryFn: ({ signal }) => fetchStocks(signal),
    staleTime: 5 * 60 * 1000,
  });
}

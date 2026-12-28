import { infiniteQueryOptions, queryOptions } from '@tanstack/react-query';
import type {
  DisclosureDetail,
  DisclosureList,
  DisclosureType,
  RecentDisclosureList,
} from '@stock-insight/specs/api';
import { apiGet, isNotFoundError } from './client';

export const disclosureKeys = {
  all: ['disclosures'] as const,
  recent: (limit: number, type?: DisclosureType) =>
    [...disclosureKeys.all, 'recent', { limit, type: type ?? 'all' }] as const,
  recentInfinite: (type?: DisclosureType, limit = 20) =>
    [...disclosureKeys.all, 'recent', 'infinite', { type: type ?? 'all', limit }] as const,
  byStockInfinite: (stockCode: string, type?: DisclosureType, limit = 20) =>
    [...disclosureKeys.all, 'byStock', stockCode, { type: type ?? 'all', limit }] as const,
  detail: (rceptNo: string) => [...disclosureKeys.all, 'detail', rceptNo] as const,
};

export interface FetchRecentDisclosuresParams {
  limit?: number;
  offset?: number;
  type?: DisclosureType;
}

export function fetchRecentDisclosures(
  params: FetchRecentDisclosuresParams = {},
  signal?: AbortSignal,
): Promise<RecentDisclosureList> {
  return apiGet<RecentDisclosureList>(
    '/disclosures/recent',
    {
      limit: params.limit,
      offset: params.offset,
      type: params.type,
    },
    signal,
  );
}

export function recentDisclosuresQueryOptions(limit = 3, type?: DisclosureType) {
  return queryOptions({
    queryKey: disclosureKeys.recent(limit, type),
    queryFn: ({ signal }) => fetchRecentDisclosures({ limit, offset: 0, type }, signal),
  });
}

export function recentDisclosuresInfiniteQueryOptions(type?: DisclosureType, limit = 20) {
  return infiniteQueryOptions({
    queryKey: disclosureKeys.recentInfinite(type, limit),
    queryFn: ({ pageParam, signal }) =>
      fetchRecentDisclosures({ limit, offset: pageParam, type }, signal),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage.has_more) return undefined;
      return allPages.reduce((sum, page) => sum + page.disclosures.length, 0);
    },
  });
}

export interface FetchStockDisclosuresParams {
  stockCode: string;
  type?: DisclosureType;
  start?: string;
  end?: string;
  limit?: number;
  offset?: number;
}

export function fetchStockDisclosures(
  params: FetchStockDisclosuresParams,
  signal?: AbortSignal,
): Promise<DisclosureList> {
  return apiGet<DisclosureList>(
    `/stocks/${encodeURIComponent(params.stockCode)}/disclosures`,
    {
      type: params.type,
      start: params.start,
      end: params.end,
      limit: params.limit,
      offset: params.offset,
    },
    signal,
  );
}

export function stockDisclosuresInfiniteQueryOptions(
  stockCode: string,
  type?: DisclosureType,
  limit = 20,
) {
  return infiniteQueryOptions({
    queryKey: disclosureKeys.byStockInfinite(stockCode, type, limit),
    queryFn: ({ pageParam, signal }) =>
      fetchStockDisclosures({ stockCode, type, limit, offset: pageParam }, signal),
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage.has_more) return undefined;
      return allPages.reduce((sum, page) => sum + page.disclosures.length, 0);
    },
    retry: (failureCount, error) => !isNotFoundError(error) && failureCount < 1,
    enabled: Boolean(stockCode),
  });
}

export function fetchDisclosureDetail(
  rceptNo: string,
  signal?: AbortSignal,
): Promise<DisclosureDetail> {
  return apiGet<DisclosureDetail>(`/disclosures/${encodeURIComponent(rceptNo)}`, undefined, signal);
}

export function disclosureDetailQueryOptions(rceptNo: string) {
  return queryOptions({
    queryKey: disclosureKeys.detail(rceptNo),
    queryFn: ({ signal }) => fetchDisclosureDetail(rceptNo, signal),
    retry: (failureCount, error) => !isNotFoundError(error) && failureCount < 1,
    enabled: Boolean(rceptNo),
  });
}

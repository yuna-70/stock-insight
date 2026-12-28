const DEFAULT_API_BASE_URL = '/api';
const REQUEST_TIMEOUT_MS = 10_000;

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL?.trim() || DEFAULT_API_BASE_URL
).replace(/\/+$/, '');

export type ApiErrorCode = 'HTTP' | 'TIMEOUT' | 'NETWORK';

export class ApiError extends Error {
  readonly status: number;
  readonly code: ApiErrorCode;
  readonly detail?: string;

  constructor(message: string, options: { status: number; code: ApiErrorCode; detail?: string }) {
    super(message);
    this.name = 'ApiError';
    this.status = options.status;
    this.code = options.code;
    this.detail = options.detail;
  }
}

export function isNotFoundError(error: unknown): boolean {
  return error instanceof ApiError && error.status === 404;
}

export function isRateLimitError(error: unknown): boolean {
  return error instanceof ApiError && error.status === 429;
}

export interface ApiRequestOptions {
  signal?: AbortSignal;
  timeoutMs?: number;
}

export type QueryParamValue = string | number | undefined | null;

function buildUrl(path: string, params?: Record<string, QueryParamValue>): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${API_BASE_URL}${normalizedPath}`;

  if (!params) return url;

  const searchParams = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue;
    searchParams.set(key, String(value));
  }

  const query = searchParams.toString();
  return query ? `${url}?${query}` : url;
}

async function readErrorDetail(response: Response): Promise<string | undefined> {
  try {
    const data: unknown = await response.json();
    if (data && typeof data === 'object' && 'detail' in data) {
      const { detail } = data as { detail: unknown };
      if (typeof detail === 'string') return detail;
    }
  } catch {
    // 본문이 JSON이 아니면 상태 코드 메시지만 사용한다.
  }
  return undefined;
}

async function apiRequest<T>(
  url: string,
  init: RequestInit,
  options?: ApiRequestOptions,
): Promise<T> {
  const signal = options?.signal;
  const timeoutMs = options?.timeoutMs ?? REQUEST_TIMEOUT_MS;
  const controller = new AbortController();
  let didTimeout = false;

  const onExternalAbort = () => {
    controller.abort(signal?.reason);
  };

  if (signal) {
    if (signal.aborted) {
      controller.abort(signal.reason);
    } else {
      signal.addEventListener('abort', onExternalAbort, { once: true });
    }
  }

  const timeoutId = window.setTimeout(() => {
    didTimeout = true;
    controller.abort();
  }, timeoutMs);

  try {
    const response = await fetch(url, {
      ...init,
      signal: controller.signal,
    });

    if (!response.ok) {
      const detail = await readErrorDetail(response);
      throw new ApiError(detail ?? `요청에 실패했어요 (${response.status})`, {
        status: response.status,
        code: 'HTTP',
        detail,
      });
    }

    return (await response.json()) as T;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }

    if (error instanceof DOMException && error.name === 'AbortError') {
      if (didTimeout) {
        throw new ApiError('응답 시간이 초과됐어요. 잠시 후 다시 시도해 주세요.', {
          status: 0,
          code: 'TIMEOUT',
        });
      }
      throw error;
    }

    throw new ApiError('네트워크 상태를 확인한 뒤 다시 시도해 주세요.', {
      status: 0,
      code: 'NETWORK',
    });
  } finally {
    window.clearTimeout(timeoutId);
    if (signal) {
      signal.removeEventListener('abort', onExternalAbort);
    }
  }
}

export async function apiGet<T>(
  path: string,
  params?: Record<string, QueryParamValue>,
  signal?: AbortSignal,
): Promise<T> {
  return apiRequest<T>(
    buildUrl(path, params),
    {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    },
    { signal },
  );
}

export async function apiPost<TResponse, TBody = unknown>(
  path: string,
  body: TBody,
  options?: ApiRequestOptions,
): Promise<TResponse> {
  return apiRequest<TResponse>(
    buildUrl(path),
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    },
    options,
  );
}

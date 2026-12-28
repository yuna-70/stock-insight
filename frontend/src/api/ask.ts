import type { AskRequest, AskResponse } from '@stock-insight/specs/api';
import { apiPost } from './client';

export const ASK_TIMEOUT_MS = 60_000;
export const ASK_MAX_HISTORY = 6;

export function postAsk(request: AskRequest, signal?: AbortSignal): Promise<AskResponse> {
  return apiPost<AskResponse, AskRequest>('/ask', request, {
    signal,
    timeoutMs: ASK_TIMEOUT_MS,
  });
}

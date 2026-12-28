import { useCallback, useEffect, useRef } from 'react';
import { useMutation } from '@tanstack/react-query';
import { AlertCircle, Clock } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import type { AskRequest, AskResponse, AskTurn } from '@stock-insight/specs/api';
import {
  Button,
  CHAT_QUESTION_MAX_LENGTH,
  ChatHeader,
  ChatInputBar,
  ChatMessage,
  ChatSuggestionChips,
  ChatThinking,
  DisclaimerFooter,
  PageShell,
  type ChatHeaderMood,
} from '@stock-insight/specs/ui';
import { ASK_MAX_HISTORY, postAsk } from '../api/ask';
import { isRateLimitError } from '../api/client';
import {
  createChatMessageId,
  getChatHistorySnapshot,
  useChatHistory,
} from '../hooks/useChatHistory';
import { mapAskSources } from '../utils/disclosureMapper';

type ChatStatus = 'default' | 'thinking' | 'error' | 'rateLimited';

const DEFAULT_CHAT_EXAMPLES = [
  '삼성전자 요즘 어때?',
  'SK하이닉스 돈 잘 벌어?',
  '배당이 뭐야?',
] as const;

const RCEPT_NO_PATTERN = /^\d{14}$/;

export function ChatPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { messages, appendMessage } = useChatHistory();
  const consumedQueryRef = useRef<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const hasScrolledInitiallyRef = useRef(false);

  const askMutation = useMutation<AskResponse, unknown, AskRequest>({
    mutationFn: (request) => postAsk(request),
    onSuccess: (response) => {
      appendMessage({
        id: createChatMessageId(),
        role: 'assistant',
        kind: response.status,
        content: response.answer,
        sources: mapAskSources(response.sources),
        suggestions: response.suggestions,
        disclaimer: response.disclaimer,
      });
    },
  });

  const status: ChatStatus = askMutation.isPending
    ? 'thinking'
    : askMutation.isError && isRateLimitError(askMutation.error)
      ? 'rateLimited'
      : askMutation.isError
        ? 'error'
        : 'default';

  const isEmpty = messages.length === 0;
  const isLocked = status === 'thinking' || status === 'rateLimited';
  const headerMood: ChatHeaderMood =
    status === 'thinking'
      ? 'thinking'
      : status === 'error' || status === 'rateLimited'
        ? 'error'
        : 'idle';

  const latestDisclaimer = [...messages]
    .reverse()
    .find((message) => message.role === 'assistant' && message.disclaimer)?.disclaimer;

  const { isPending, isError, mutate } = askMutation;

  const submitQuestion = useCallback(
    (rawQuestion: string, rceptNo?: string) => {
      if (isPending || status === 'rateLimited') return;

      const normalizedQuestion = rawQuestion.trim().slice(0, CHAT_QUESTION_MAX_LENGTH).trim();
      if (!normalizedQuestion) return;

      const snapshot = getChatHistorySnapshot();
      const historySource =
        isError && snapshot.at(-1)?.role === 'user' ? snapshot.slice(0, -1) : snapshot;

      const history: AskTurn[] = historySource.slice(-ASK_MAX_HISTORY).map((message) => ({
        role: message.role,
        content: message.content,
      }));

      appendMessage({
        id: createChatMessageId(),
        role: 'user',
        content: normalizedQuestion,
      });

      const payload: AskRequest = {
        question: normalizedQuestion,
        history,
        ...(rceptNo && RCEPT_NO_PATTERN.test(rceptNo) ? { rcept_no: rceptNo } : {}),
      };

      mutate(payload);
    },
    [appendMessage, isError, isPending, mutate, status],
  );

  const handleRetry = () => {
    if (askMutation.isPending || !askMutation.variables) return;
    askMutation.mutate(askMutation.variables);
  };

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate('/');
  };

  const rawQ = searchParams.get('q') ?? '';
  const rawRceptNo = searchParams.get('rcept_no') ?? '';

  useEffect(() => {
    const trimmedQ = rawQ.trim();
    if (!trimmedQ) return;

    const queryKey = `${trimmedQ}|${rawRceptNo.trim()}`;
    if (consumedQueryRef.current === queryKey) return;
    consumedQueryRef.current = queryKey;

    const trimmedRceptNo = rawRceptNo.trim();
    setSearchParams({}, { replace: true });
    submitQuestion(trimmedQ, trimmedRceptNo || undefined);
  }, [rawQ, rawRceptNo, setSearchParams, submitQuestion]);

  useEffect(() => {
    if (!bottomRef.current) return;
    const behavior: ScrollBehavior = hasScrolledInitiallyRef.current ? 'smooth' : 'auto';
    hasScrolledInitiallyRef.current = true;
    bottomRef.current.scrollIntoView({ behavior, block: 'end' });
  }, [messages.length, status]);

  return (
    <div className="relative min-h-dvh bg-bg text-ink">
      {/* 1. 상단 플로팅 Liquid Glass 헤더 */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 mx-auto w-full max-w-[480px]">
        <ChatHeader assistantName="젤리" mood={headerMood} onBack={handleBack} />
      </div>

      {/* 2. 대화 영역 */}
      <PageShell className="min-h-dvh space-y-4 pt-[calc(var(--safe-area-top)+80px)] pb-28">
        {isEmpty ? (
          <section className="flex flex-col items-center px-2 pt-14 text-center">
            <h2 className="text-title font-bold text-ink">무엇이 궁금하세요?</h2>
            <p className="mt-2 max-w-[280px] text-caption text-sub">
              회사가 직접 낸 공식 발표(공시)를 찾아서 쉬운 말로 알려드려요.
            </p>
            <ChatSuggestionChips
              suggestions={DEFAULT_CHAT_EXAMPLES}
              onSelect={(question) => submitQuestion(question)}
              disabled={isLocked}
              className="mt-6 justify-center"
            />
          </section>
        ) : (
          <ol className="space-y-4" aria-label="대화 내용">
            {messages.map((message) => (
              <li key={message.id}>
                <ChatMessage
                  message={message}
                  onSelectSource={(rceptNo) =>
                    navigate(`/disclosures/${encodeURIComponent(rceptNo)}`)
                  }
                  onSelectSuggestion={(suggestion) => submitQuestion(suggestion)}
                  suggestionsDisabled={isLocked}
                />
              </li>
            ))}
          </ol>
        )}

        {status === 'thinking' && <ChatThinking label="공시 자료 찾는 중이에요" />}

        {status === 'error' && (
          <div
            role="alert"
            className="flex items-center gap-3 rounded-lg border border-line bg-card px-3.5 py-3"
          >
            <AlertCircle className="h-5 w-5 shrink-0 text-sub" aria-hidden="true" />
            <p className="min-w-0 flex-1 text-caption text-sub">
              답변을 가져오지 못했어요. 잠시 후 다시 시도해 주세요.
            </p>
            <Button variant="secondary" size="sm" onClick={handleRetry}>
              다시 시도
            </Button>
          </div>
        )}

        {status === 'rateLimited' && (
          <div
            role="status"
            className="flex items-center gap-3 rounded-lg border border-line bg-warn-soft px-3.5 py-3"
          >
            <Clock className="h-5 w-5 shrink-0 text-warn" aria-hidden="true" />
            <p className="min-w-0 flex-1 text-caption text-ink">
              질문을 너무 많이 보냈어요. 잠시 후 다시 물어봐 주세요.
            </p>
          </div>
        )}

        <DisclaimerFooter text={latestDisclaimer} />
        <div ref={bottomRef} aria-hidden="true" />
      </PageShell>

      {/* 3. 하단 플로팅 Liquid Glass 입력창 */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 mx-auto w-full max-w-[480px]">
        <ChatInputBar onSend={(question) => submitQuestion(question)} disabled={isLocked} />
      </div>
    </div>
  );
}

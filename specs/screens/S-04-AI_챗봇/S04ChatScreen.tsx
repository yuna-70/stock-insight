import { AlertCircle, Clock } from 'lucide-react';
import {
  Button,
  ChatHeader,
  ChatInputBar,
  ChatMessage,
  ChatSuggestionChips,
  ChatThinking,
  DisclaimerFooter,
  PageShell,
  type ChatHeaderMood,
  type ChatMessageItem,
} from '../../ui';

/**
 * - default: 질문을 보낼 수 있는 상태
 * - thinking: 답변을 기다리는 중 (입력·추천 질문 잠금)
 * - error: 마지막 질문의 답변을 가져오지 못함
 * - rateLimited: 질문 횟수 제한에 걸림 (입력 잠금)
 */
export type S04ChatStatus = 'default' | 'thinking' | 'error' | 'rateLimited';

export interface S04ChatScreenProps {
  /** AI 닉네임 (예: '공시봇') */
  assistantName?: string;
  /** 지금까지의 대화 (브라우저에 저장된 대화를 복원해 넣는다) */
  messages: readonly ChatMessageItem[];
  status?: S04ChatStatus;
  /** 처음 화면 예시 질문 */
  examples?: readonly string[];
  /** 생각 중일 때 보여줄 진행 문구 */
  thinkingLabel?: string;
  onBack?: () => void;
  onSend?: (question: string) => void;
  onSelectSource?: (rceptNo: string) => void;
  onRetry?: () => void;
}

export function S04ChatScreen({
  assistantName,
  messages,
  status = 'default',
  examples = [],
  thinkingLabel,
  onBack,
  onSend,
  onSelectSource,
  onRetry,
}: S04ChatScreenProps) {
  const isEmpty = messages.length === 0;
  const isLocked = status === 'thinking' || status === 'rateLimited';
  const headerMood: ChatHeaderMood =
    status === 'thinking'
      ? 'thinking'
      : status === 'error' || status === 'rateLimited'
        ? 'error'
        : 'idle';

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-bg text-ink">
      {/* 1. 플로팅 Liquid Glass 헤더 — 하단 탭은 숨기고 뒤로 가기로 원래 보던 화면에 돌아간다 */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30">
        <ChatHeader assistantName={assistantName} mood={headerMood} onBack={onBack} />
      </div>

      {/* 2. 대화 영역 */}
      <div className="no-scrollbar flex-1 overflow-y-auto">
        <PageShell className="min-h-full space-y-4 pt-[calc(var(--safe-area-top)+80px)] pb-24">
          {isEmpty ? (
            <section className="flex flex-col items-center px-2 pt-14 text-center">
              <h2 className="text-title font-bold text-ink">무엇이 궁금하세요?</h2>
              <p className="mt-2 max-w-[280px] text-caption text-sub">
                회사가 직접 낸 공식 발표(공시)를 찾아서 쉬운 말로 알려드려요.
              </p>
              <ChatSuggestionChips
                suggestions={examples}
                onSelect={onSend}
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
                    onSelectSource={onSelectSource}
                    onSelectSuggestion={onSend}
                    suggestionsDisabled={isLocked}
                  />
                </li>
              ))}
            </ol>
          )}

          {status === 'thinking' && <ChatThinking label={thinkingLabel} />}

          {status === 'error' && (
            <div
              role="alert"
              className="flex items-center gap-3 rounded-lg border border-line bg-card px-3.5 py-3"
            >
              <AlertCircle className="h-5 w-5 shrink-0 text-sub" aria-hidden="true" />
              <p className="min-w-0 flex-1 text-caption text-sub">
                답변을 가져오지 못했어요. 잠시 후 다시 시도해 주세요.
              </p>
              <Button variant="secondary" size="sm" onClick={onRetry}>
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

          <DisclaimerFooter />
        </PageShell>
      </div>

      {/* 3. 플로팅 Liquid Glass 입력창 */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30">
        <ChatInputBar onSend={onSend} disabled={isLocked} />
      </div>
    </div>
  );
}

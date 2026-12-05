import { ChevronRight, FileText } from 'lucide-react';
import { cn } from '../../cn';
import { BrandSymbol } from '../../primitives/BrandSymbol';
import { ChatSuggestionChips } from '../ChatSuggestionChips';

export type ChatMessageRole = 'user' | 'assistant';

/** 답변 종류 — API `AskResponse.status`와 같은 값 */
export type ChatAnswerKind = 'answered' | 'clarify' | 'refused' | 'unknown_company';

export interface ChatSourceItem {
  rceptNo: string;
  corpName: string;
  reportName: string;
  /** YYYY.MM.DD 형식 날짜 */
  dateLabel: string;
}

export interface ChatMessageItem {
  id: string;
  role: ChatMessageRole;
  content: string;
  /** assistant 메시지만 사용 */
  kind?: ChatAnswerKind;
  /** 답변의 근거가 된 공시 (assistant · answered) */
  sources?: readonly ChatSourceItem[];
  /** 되묻기·안내 뒤에 이어서 누를 수 있는 질문 */
  suggestions?: readonly string[];
}

export interface ChatMessageProps {
  message: ChatMessageItem;
  onSelectSource?: (rceptNo: string) => void;
  onSelectSuggestion?: (suggestion: string) => void;
  /** 답변을 기다리는 중에는 추천 질문을 누를 수 없다 */
  suggestionsDisabled?: boolean;
  className?: string;
}

export function ChatMessage({
  message,
  onSelectSource,
  onSelectSuggestion,
  suggestionsDisabled = false,
  className,
}: ChatMessageProps) {
  if (message.role === 'user') {
    return (
      <div className={cn('flex justify-end', className)}>
        <p className="max-w-[80%] rounded-lg rounded-br-xs bg-primary px-3.5 py-2.5 text-body break-words whitespace-pre-wrap text-primary-fg">
          {message.content}
        </p>
      </div>
    );
  }

  const sources = message.sources ?? [];
  const suggestions = message.suggestions ?? [];

  return (
    <div className={cn('flex items-start gap-2', className)}>
      <BrandSymbol size="md" className="mt-0.5" />
      <div className="min-w-0 flex-1 space-y-2.5">
        <p className="max-w-[92%] rounded-lg rounded-tl-xs border border-line bg-card px-3.5 py-2.5 text-body break-words whitespace-pre-wrap text-ink shadow-card">
          {message.content}
        </p>

        {sources.length > 0 && (
          <div className="space-y-1.5">
            <p className="px-1 text-micro font-semibold text-faint">근거 공시 {sources.length}건</p>
            <ul className="space-y-1.5">
              {sources.map((source) => (
                <li key={source.rceptNo}>
                  <button
                    type="button"
                    onClick={() => onSelectSource?.(source.rceptNo)}
                    className="flex min-h-11 w-full cursor-pointer items-center gap-2.5 rounded-md border border-line bg-card px-3 py-2 text-left transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.99]"
                  >
                    <FileText className="h-4 w-4 shrink-0 text-sub" aria-hidden="true" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-caption font-semibold text-ink">
                        {source.corpName} · {source.reportName}
                      </span>
                      <span className="block text-micro text-faint tabular-nums">
                        {source.dateLabel}
                      </span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-faint" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <ChatSuggestionChips
          suggestions={suggestions}
          onSelect={onSelectSuggestion}
          disabled={suggestionsDisabled}
        />
      </div>
    </div>
  );
}

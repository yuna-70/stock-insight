import { useState, type FormEvent, type KeyboardEvent } from 'react';
import { ArrowUp } from 'lucide-react';
import { cn } from '../../cn';

export const CHAT_QUESTION_MAX_LENGTH = 300;

export interface ChatInputBarProps {
  /** 질문 보내기 — 앞뒤 공백을 지운 글자가 전달된다 */
  onSend?: (question: string) => void;
  /** 답변 대기 중이거나 사용 제한일 때 입력을 막는다 */
  disabled?: boolean;
  placeholder?: string;
  /** 입력창 초기값 (스토리북 시뮬레이션용) */
  defaultValue?: string;
  className?: string;
}

export function ChatInputBar({
  onSend,
  disabled = false,
  placeholder = '궁금한 회사나 내용을 물어보세요',
  defaultValue = '',
  className,
}: ChatInputBarProps) {
  const [value, setValue] = useState(defaultValue);
  const trimmed = value.trim();
  const canSend = !disabled && trimmed.length > 0;

  const send = () => {
    if (!canSend) return;
    onSend?.(trimmed);
    setValue('');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    send();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    // 한글 조합 중 Enter는 글자 확정용이라 보내지 않는다 (마지막 글자 중복 전송 방지)
    if (event.key === 'Enter' && event.nativeEvent.isComposing) {
      event.preventDefault();
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'pointer-events-none px-3 pt-2 pb-[max(12px,env(safe-area-inset-bottom))]',
        className,
      )}
    >
      <div className="liquid-glass pointer-events-auto relative flex h-[52px] items-center gap-1.5 rounded-full border-0! pr-1.5 pl-4 shadow-[inset_0_1px_0_var(--glass-highlight),var(--shadow-float)]!">
        <label className="sr-only" htmlFor="chat-question">
          질문 입력
        </label>
        <input
          id="chat-question"
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={handleKeyDown}
          maxLength={CHAT_QUESTION_MAX_LENGTH}
          disabled={disabled}
          placeholder={placeholder}
          autoComplete="off"
          enterKeyHint="send"
          className="h-full min-w-0 flex-1 border-0 bg-transparent text-body text-ink placeholder:text-faint focus:outline-none disabled:opacity-45"
        />
        <button
          type="submit"
          disabled={!canSend}
          aria-label="질문 보내기"
          className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-fg transition-all duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95 disabled:pointer-events-none disabled:opacity-35"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      </div>
    </form>
  );
}

import { cn } from '../../cn';

export interface ChatSuggestionChipsProps {
  /** 누르면 그대로 질문으로 보내는 문구 목록 */
  suggestions: readonly string[];
  onSelect?: (suggestion: string) => void;
  disabled?: boolean;
  className?: string;
}

export function ChatSuggestionChips({
  suggestions,
  onSelect,
  disabled = false,
  className,
}: ChatSuggestionChipsProps) {
  if (suggestions.length === 0) return null;

  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {suggestions.map((suggestion) => (
        <button
          key={suggestion}
          type="button"
          disabled={disabled}
          onClick={() => onSelect?.(suggestion)}
          className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-line bg-card px-3.5 text-caption font-semibold text-ink shadow-card transition-all duration-150 hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98] disabled:pointer-events-none disabled:opacity-45"
        >
          {suggestion}
        </button>
      ))}
    </div>
  );
}

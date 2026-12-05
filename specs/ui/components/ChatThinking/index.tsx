import { cn } from '../../cn';
import { BrandSymbol } from '../../primitives/BrandSymbol';

export interface ChatThinkingProps {
  /** 지금 하고 있는 일 (예: "공시 자료 찾는 중이에요") */
  label?: string;
  className?: string;
}

export function ChatThinking({ label = '공시 자료 찾는 중이에요', className }: ChatThinkingProps) {
  return (
    <div role="status" aria-live="polite" className={cn('flex items-end gap-2', className)}>
      <BrandSymbol size="md" className="motion-safe:animate-pulse" />
      <div className="flex items-center gap-2 rounded-lg rounded-bl-xs border border-line bg-card px-3.5 py-2.5 shadow-card">
        <span className="text-caption text-sub">{label}</span>
        <span aria-hidden="true" className="flex gap-1">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className="h-1.5 w-1.5 rounded-full bg-faint motion-safe:animate-bounce"
              style={{ animationDelay: `${dot * 150}ms` }}
            />
          ))}
        </span>
      </div>
    </div>
  );
}

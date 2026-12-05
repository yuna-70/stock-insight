import { ChevronLeft } from 'lucide-react';
import { cn } from '../../cn';
import { BrandSymbol } from '../../primitives/BrandSymbol';

export interface ChatHeaderProps {
  /** 헤더 제목 (챗봇 이름 확정 전 임시 문구) */
  title?: string;
  /** 제목 아래 보조 문구 */
  subtitle?: string;
  /** 뒤로 가기 — 채팅을 열기 전 보던 화면으로 돌아간다 */
  onBack?: () => void;
  className?: string;
}

export function ChatHeader({
  title = 'AI에게 물어보기',
  subtitle = '공시 자료를 찾아 쉬운 말로 알려드려요',
  onBack,
  className,
}: ChatHeaderProps) {
  return (
    <header
      className={cn('flex items-center gap-2 border-b border-line bg-bg px-2 py-2', className)}
    >
      <button
        type="button"
        onClick={onBack}
        aria-label="뒤로 가기"
        className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-95"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <BrandSymbol size="md" />
      <div className="min-w-0">
        <h1 className="truncate text-body font-bold text-ink">{title}</h1>
        {subtitle && <p className="truncate text-micro text-faint">{subtitle}</p>}
      </div>
    </header>
  );
}

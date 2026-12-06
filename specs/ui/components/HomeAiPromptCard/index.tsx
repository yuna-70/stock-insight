import { ArrowUpRight } from 'lucide-react';
import { cn } from '../../cn';
import { BrandSymbol } from '../../primitives/BrandSymbol';

export interface HomeAiPromptCardProps {
  /** AI 닉네임 — title 미지정 시 `${assistantName}에게 바로 물어보세요`로 표시된다 (기본: '젤리') */
  assistantName?: string;
  /** 섹션 제목을 직접 덮어쓸 때 사용 */
  title?: string;
  /** 보조 설명 */
  subtitle?: string;
  /** 누르면 AI 챗봇으로 바로 이어지는 추천 질문 목록 */
  prompts: readonly string[];
  /** 추천 질문 클릭 핸들러 */
  onSelectPrompt?: (prompt: string) => void;
  /** 카드 상단 클릭 시 AI 챗봇 빈 화면으로 이동 */
  onOpenChat?: () => void;
  className?: string;
}

function particleWith(word: string): string {
  const trimmed = word.trim();
  if (!trimmed) return '와';
  const lastCode = trimmed.charCodeAt(trimmed.length - 1);
  if (lastCode < 0xac00 || lastCode > 0xd7a3) return '와';
  return (lastCode - 0xac00) % 28 !== 0 ? '과' : '와';
}

export function HomeAiPromptCard({
  assistantName = '젤리',
  title,
  subtitle,
  prompts,
  onSelectPrompt,
  onOpenChat,
  className,
}: HomeAiPromptCardProps) {
  if (prompts.length === 0) return null;

  const trimmedName = assistantName.trim() || '젤리';
  const resolvedTitle = title ?? `${trimmedName}에게 바로 물어보세요`;
  const resolvedSubtitle =
    subtitle ?? `어려운 주식 ${trimmedName}${particleWith(trimmedName)} 함께 알아봐요`;

  return (
    <section aria-label={`${trimmedName} 추천 질문`} className={cn('space-y-3', className)}>
      <button
        type="button"
        onClick={onOpenChat}
        className="group flex w-full cursor-pointer items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <BrandSymbol size="md" />
        <div className="min-w-0">
          <h2 className="truncate text-body font-bold text-ink">{resolvedTitle}</h2>
          {resolvedSubtitle && <p className="truncate text-micro text-faint">{resolvedSubtitle}</p>}
        </div>
      </button>

      <ul className="space-y-2">
        {prompts.map((prompt) => (
          <li key={prompt}>
            <button
              type="button"
              onClick={() => onSelectPrompt?.(prompt)}
              className="group flex min-h-11 w-full cursor-pointer items-center justify-between gap-2.5 rounded-lg bg-card px-3.5 py-2.5 text-left shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)] transition-all duration-150 hover:shadow-float focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.99]"
            >
              <span className="min-w-0 flex-1 text-caption font-medium text-ink">{prompt}</span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-faint transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
              />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

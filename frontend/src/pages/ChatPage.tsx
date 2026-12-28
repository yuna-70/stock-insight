import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  BrandSymbol,
  Button,
  ChatHeader,
  ChatInputBar,
  DisclaimerFooter,
  PageShell,
} from '@stock-insight/specs/ui';

export function ChatPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialQuestion = searchParams.get('q')?.trim() ?? '';

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate('/');
  };

  return (
    <div className="relative min-h-dvh bg-bg text-ink">
      {/* 1. 상단 플로팅 Liquid Glass 헤더 */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-30 mx-auto w-full max-w-[480px]">
        <ChatHeader mood="idle" onBack={handleBack} />
      </div>

      {/* 2. 본문 안내 */}
      <PageShell className="min-h-dvh space-y-5 pt-[calc(var(--safe-area-top)+80px)] pb-28">
        {initialQuestion && (
          <div className="flex justify-end">
            <p className="max-w-[82%] rounded-2xl rounded-br-xs bg-primary px-4 py-2.5 text-caption leading-relaxed font-medium text-primary-fg">
              {initialQuestion}
            </p>
          </div>
        )}

        <section className="flex flex-col items-center rounded-lg bg-card px-5 py-8 text-center shadow-[0_2px_12px_rgb(17_18_21/7%),0_1px_3px_rgb(17_18_21/4%)]">
          <BrandSymbol size="lg" pose="writing" />
          <h1 className="mt-4 text-title font-bold text-ink">젤리 AI 챗봇을 준비하고 있어요</h1>
          <p className="mt-2 max-w-[280px] text-caption leading-relaxed text-sub">
            곧 공시를 근거로 쉽게 답해 드릴 예정이에요. 지금은 주요 소식에서 공시별 AI 요약과 핵심
            숫자를 바로 볼 수 있어요.
          </p>
          <Button variant="secondary" size="sm" className="mt-5" onClick={() => navigate('/news')}>
            주요 소식 보러가기
          </Button>
        </section>

        <DisclaimerFooter />
      </PageShell>

      {/* 3. 하단 플로팅 Liquid Glass 입력창 */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 mx-auto w-full max-w-[480px]">
        <ChatInputBar disabled placeholder="AI 챗봇 기능은 곧 오픈 예정이에요" />
      </div>
    </div>
  );
}

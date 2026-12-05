import { cn } from '../../cn';

export interface DisclaimerFooterProps {
  /** 면책 문구 (기본값: 표준 투자 유의 문구) */
  text?: string;
  className?: string;
}

export const DEFAULT_DISCLAIMER_TEXT = '투자 권유가 아니며, 판단의 근거는 원문 공시를 확인하세요.';

export function DisclaimerFooter({
  text = DEFAULT_DISCLAIMER_TEXT,
  className,
}: DisclaimerFooterProps) {
  return (
    <footer className={cn('py-4 text-center', className)}>
      <p className="text-micro text-faint">{text}</p>
    </footer>
  );
}

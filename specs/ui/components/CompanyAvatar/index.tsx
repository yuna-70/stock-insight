import { cn } from '../../cn';

export interface CompanyAvatarProps {
  /** 아바타 안에 표시할 1~2글자 이니셜 (예: '삼성', 'SK') */
  label: string;
  /** 배경 HEX 색상 (예: '#1b3a8c'). 미지정 시 기본 모노크롬 톤 사용 */
  color?: string;
  /** 크기: sm(36px, 목록 헤더), md(40px, 홈 피드), lg(44px, 상세 헤더) */
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: 'h-9 w-9 rounded-sm text-micro',
  md: 'h-10 w-10 rounded-md text-caption',
  lg: 'h-11 w-11 rounded-md text-caption',
} as const;

export function CompanyAvatar({ label, color, size = 'md', className }: CompanyAvatarProps) {
  const shortLabel = label.slice(0, 2);

  return (
    <span
      aria-hidden="true"
      style={color ? { backgroundColor: color } : undefined}
      className={cn(
        'inline-flex shrink-0 items-center justify-center font-bold tracking-tight text-white select-none',
        !color && 'bg-primary text-primary-fg',
        SIZE_MAP[size],
        className,
      )}
    >
      {shortLabel}
    </span>
  );
}

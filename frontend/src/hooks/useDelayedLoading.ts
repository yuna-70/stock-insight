import { useEffect, useRef, useState } from 'react';

export interface UseDelayedLoadingOptions {
  /** 로딩 스켈레톤 노출 지연 시간 (기본 300ms) */
  delayMs?: number;
  /** 한 번 노출되면 최소 유지할 시간 (기본 500ms) */
  minVisibleMs?: number;
}

/**
 * 스펙 규칙: 로딩은 0.3s 초과 시에만 스켈레톤을 노출하고,
 * 한 번 노출되면 깜빡임 방지를 위해 최소 0.5s 유지한다.
 */
export function useDelayedLoading(
  isLoading: boolean,
  { delayMs = 300, minVisibleMs = 500 }: UseDelayedLoadingOptions = {},
): boolean {
  const [visible, setVisible] = useState(false);
  const shownAtRef = useRef<number | null>(null);

  useEffect(() => {
    if (isLoading) {
      if (shownAtRef.current !== null) return;

      const timer = window.setTimeout(() => {
        shownAtRef.current = Date.now();
        setVisible(true);
      }, delayMs);

      return () => {
        window.clearTimeout(timer);
      };
    }

    const shownAt = shownAtRef.current;
    if (shownAt === null) {
      const resetTimer = window.setTimeout(() => {
        setVisible(false);
      }, 0);
      return () => {
        window.clearTimeout(resetTimer);
      };
    }

    const elapsed = Date.now() - shownAt;
    const remaining = Math.max(0, minVisibleMs - elapsed);

    const timer = window.setTimeout(() => {
      shownAtRef.current = null;
      setVisible(false);
    }, remaining);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isLoading, delayMs, minVisibleMs]);

  return visible;
}

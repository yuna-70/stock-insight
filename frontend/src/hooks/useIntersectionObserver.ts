import { useEffect, useRef } from 'react';

export interface UseIntersectionObserverOptions {
  enabled: boolean;
  onIntersect: () => void;
  rootMargin?: string;
}

export function useIntersectionObserver<T extends Element>({
  enabled,
  onIntersect,
  rootMargin = '200px',
}: UseIntersectionObserverOptions) {
  const targetRef = useRef<T | null>(null);
  const onIntersectRef = useRef(onIntersect);

  useEffect(() => {
    onIntersectRef.current = onIntersect;
  }, [onIntersect]);

  useEffect(() => {
    const node = targetRef.current;
    if (!enabled || !node || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          onIntersectRef.current();
        }
      },
      { rootMargin },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
    };
  }, [enabled, rootMargin]);

  return targetRef;
}

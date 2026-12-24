import { useCallback, useSyncExternalStore } from 'react';

const WATCHLIST_STORAGE_KEY = 'stock-insight:watchlist:v1';
const WATCHLIST_CHANGE_EVENT = 'stock-insight:watchlist-change';
const EMPTY_LIST: readonly string[] = [];

let cachedRaw: string | null | undefined;
let cachedList: readonly string[] = EMPTY_LIST;

function parseWatchlist(raw: string | null): readonly string[] {
  if (!raw) return EMPTY_LIST;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY_LIST;
    return parsed.filter((item): item is string => typeof item === 'string' && item.length > 0);
  } catch {
    return EMPTY_LIST;
  }
}

function getSnapshot(): readonly string[] {
  if (typeof window === 'undefined') return EMPTY_LIST;

  try {
    const raw = window.localStorage.getItem(WATCHLIST_STORAGE_KEY);
    if (raw === cachedRaw) return cachedList;
    cachedRaw = raw;
    cachedList = parseWatchlist(raw);
    return cachedList;
  } catch {
    return EMPTY_LIST;
  }
}

function subscribe(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') return () => undefined;

  const handleStorage = (event: StorageEvent) => {
    if (event.key === WATCHLIST_STORAGE_KEY || event.key === null) {
      onStoreChange();
    }
  };

  window.addEventListener('storage', handleStorage);
  window.addEventListener(WATCHLIST_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(WATCHLIST_CHANGE_EVENT, onStoreChange);
  };
}

function writeWatchlist(next: readonly string[]): void {
  if (typeof window === 'undefined') return;
  const serialized = JSON.stringify(next);
  try {
    window.localStorage.setItem(WATCHLIST_STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedList = next;
  } catch {
    cachedRaw = serialized;
    cachedList = next;
  }
  window.dispatchEvent(new Event(WATCHLIST_CHANGE_EVENT));
}

export function useWatchlist() {
  const stockCodes = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY_LIST);

  const isWatchlisted = useCallback(
    (stockCode: string) => stockCodes.includes(stockCode),
    [stockCodes],
  );

  const toggleWatchlist = useCallback((stockCode: string) => {
    const current = getSnapshot();
    const next = current.includes(stockCode)
      ? current.filter((code) => code !== stockCode)
      : [...current, stockCode];
    writeWatchlist(next);
    return next.includes(stockCode);
  }, []);

  return {
    stockCodes,
    isWatchlisted,
    toggleWatchlist,
  };
}

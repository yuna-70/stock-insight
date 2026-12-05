import { useState } from 'react';
import { ExternalLink, Search, X } from 'lucide-react';
import { cn } from '../../cn';
import { Badge } from '../../primitives/Badge';
import { SupportedStockChips, type SupportedStockItem } from '../SupportedStockChips';

export interface StockSearchResult {
  stockCode: string;
  corpName: string;
  isSupported: boolean;
  avatarLabel?: string;
  avatarColor?: string;
}

export interface StockSearchBarProps {
  /** 검색 가능한 전체 상장사 목록 (클라이언트 필터링 또는 서버 결과 주입) */
  candidates: readonly StockSearchResult[];
  /** 미지원 종목 안내 시 추천할 지원 종목 목록 */
  supportedStocks?: readonly SupportedStockItem[];
  /** 제어 모드: 검색어 */
  value?: string;
  /** 비제어 모드 초기 검색어 */
  defaultValue?: string;
  /** 드롭다운 강제 열림 여부 (스토리북 상태 시뮬레이션용) */
  forceDropdownOpen?: boolean;
  /** 초기 선택된 미지원 종목 (스토리북 인라인 상태 시뮬레이션용) */
  defaultUnsupportedStock?: StockSearchResult | null;
  placeholder?: string;
  onQueryChange?: (query: string) => void;
  onSelectSupported?: (stock: StockSearchResult) => void;
  className?: string;
}

function hasFinalConsonant(word: string): boolean {
  const trimmed = word.trim();
  if (!trimmed) return false;
  const lastCode = trimmed.charCodeAt(trimmed.length - 1);
  if (lastCode < 0xac00 || lastCode > 0xd7a3) return false;
  return (lastCode - 0xac00) % 28 !== 0;
}

function particleTopic(word: string): string {
  return hasFinalConsonant(word) ? '은' : '는';
}

function particleWith(word: string): string {
  return hasFinalConsonant(word) ? '과' : '와';
}

export function StockSearchBar({
  candidates,
  supportedStocks = [],
  value,
  defaultValue = '',
  forceDropdownOpen = false,
  defaultUnsupportedStock = null,
  placeholder = '종목명이나 종목코드를 검색해 보세요',
  onQueryChange,
  onSelectSupported,
  className,
}: StockSearchBarProps) {
  const [internalQuery, setInternalQuery] = useState(defaultValue);
  const [isFocused, setIsFocused] = useState(forceDropdownOpen);
  const [unsupportedStock, setUnsupportedStock] = useState<StockSearchResult | null>(
    defaultUnsupportedStock,
  );

  const query = value !== undefined ? value : internalQuery;
  const trimmedQuery = query.trim();

  const handleQueryChange = (next: string) => {
    if (value === undefined) {
      setInternalQuery(next);
    }
    setUnsupportedStock(null);
    onQueryChange?.(next);
  };

  const filtered = trimmedQuery
    ? [...candidates]
        .filter(
          (item) =>
            item.corpName.toLowerCase().includes(trimmedQuery.toLowerCase()) ||
            item.stockCode.includes(trimmedQuery),
        )
        .sort((a, b) => Number(b.isSupported) - Number(a.isSupported))
        .slice(0, 5)
    : [];

  const showDropdown =
    !unsupportedStock && trimmedQuery.length > 0 && (forceDropdownOpen || isFocused);

  const handleSelectItem = (item: StockSearchResult) => {
    if (item.isSupported) {
      setIsFocused(false);
      setUnsupportedStock(null);
      onSelectSupported?.(item);
      return;
    }
    setIsFocused(false);
    setUnsupportedStock(item);
  };

  return (
    <div className={cn('relative space-y-2.5', className)}>
      <div className="relative flex items-center">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 h-4 w-4 text-faint"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => handleQueryChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => {
            if (!forceDropdownOpen) {
              setTimeout(() => setIsFocused(false), 120);
            }
          }}
          placeholder={placeholder}
          aria-label="종목 검색"
          className="h-11 w-full rounded-md border border-line bg-soft/70 pr-10 pl-10 text-body text-ink transition-colors placeholder:text-faint focus:border-primary focus:bg-card focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query.length > 0 && (
          <button
            type="button"
            onClick={() => handleQueryChange('')}
            aria-label="검색어 지우기"
            className="absolute right-2 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-faint hover:bg-track hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {showDropdown && (
        <div
          role="listbox"
          aria-label="종목 검색 결과"
          className="overflow-hidden rounded-lg border border-line bg-card shadow-float"
        >
          {filtered.length > 0 ? (
            <ul className="divide-y divide-line">
              {filtered.map((item) => (
                <li key={item.stockCode}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={false}
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleSelectItem(item)}
                    className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors hover:bg-soft/70"
                  >
                    <div className="flex min-w-0 items-baseline gap-2">
                      <span className="truncate text-body font-semibold text-ink">
                        {item.corpName}
                      </span>
                      <span className="shrink-0 text-micro font-medium text-faint tabular-nums">
                        {item.stockCode}
                      </span>
                    </div>
                    {!item.isSupported && <Badge variant="muted">준비 중</Badge>}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-6 text-center">
              <p className="text-caption font-medium text-sub">
                ‘{trimmedQuery}’{particleWith(trimmedQuery)} 맞는 회사가 없어요
              </p>
              <p className="mt-1 text-micro text-faint">
                종목명 또는 6자리 종목코드를 확인해 주세요
              </p>
            </div>
          )}
        </div>
      )}

      {unsupportedStock && (
        <div className="space-y-3 rounded-lg border border-line bg-card p-4 shadow-card">
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <p className="text-body font-semibold text-ink">
                {unsupportedStock.corpName}
                {particleTopic(unsupportedStock.corpName)} 아직 준비 중이에요
              </p>
              <Badge variant="muted">준비 중</Badge>
            </div>
            <p className="text-caption text-sub">
              지금은 아래 지원 종목의 공시 요약을 먼저 확인할 수 있어요.
            </p>
          </div>

          {supportedStocks.length > 0 && (
            <SupportedStockChips
              stocks={supportedStocks}
              onSelectStock={(stock) =>
                onSelectSupported?.({
                  ...stock,
                  isSupported: true,
                })
              }
            />
          )}

          <div className="border-t border-line pt-2.5">
            <a
              href={`https://dart.fss.or.kr/dsab007/main.do?textCrpNm=${encodeURIComponent(unsupportedStock.corpName)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-caption font-semibold text-ink underline-offset-4 hover:underline"
            >
              DART에서 {unsupportedStock.corpName} 원문 공시 찾기
              <ExternalLink className="h-3.5 w-3.5 text-faint" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

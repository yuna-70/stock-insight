/**
 * Temporary API schema types matching current `app/schemas.py`.
 * Once BE adds `specs/api/openapi.yaml`, run `pnpm gen:api` to generate `./generated.ts`
 * and re-export types from `./generated.ts` here.
 */

export type DisclosureType = '실적' | '회사계획' | '주주환원' | '기타';
export type Scope = '당해실적' | '누계실적';

export interface NumberRow {
  item: string;
  scope: Scope;
  unit: string;
  current: number | null;
  previous: number | null;
  previous_change_pct: number | null;
  year_ago: number | null;
  year_ago_change_pct: number | null;
}

export interface SummaryInfo {
  model: string;
  prompt_version: string;
  created_at: string;
}

export interface DisclosureBase {
  rcept_no: string;
  rcept_dt: string;
  report_nm: string;
  type: DisclosureType;
  dart_url: string;
}

export interface DisclosureDetail extends DisclosureBase {
  corp_name: string;
  numbers: NumberRow[];
  summary: string | null;
  evidence: string[];
  summary_info: SummaryInfo | null;
  disclaimer: string;
}

export interface DisclosureItem extends DisclosureBase {
  summary: string | null;
}

export interface DisclosureList {
  stock_code: string;
  corp_name: string;
  disclosures: DisclosureItem[];
}

export interface StockItem {
  stock_code: string;
  corp_name: string;
}

export interface StockList {
  stocks: StockItem[];
}

export interface RecentDisclosureItem extends DisclosureItem {
  corp_name: string;
  stock_code: string;
}

export interface RecentDisclosureList {
  week_count: number;
  disclosures: RecentDisclosureItem[];
}

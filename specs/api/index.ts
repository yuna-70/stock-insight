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

/**
 * S-04 AI 챗봇 — `POST /ask` (openapi.yaml과 같은 모양)
 * status 값은 영어 코드로 둔다 (#43 type 영어 코드 방향과 같음).
 */
export type AskRole = 'user' | 'assistant';
export type AskStatus = 'answered' | 'clarify' | 'refused' | 'unknown_company';

export interface AskTurn {
  role: AskRole;
  content: string;
}

export interface AskRequest {
  question: string;
  history: AskTurn[];
}

export interface AskSource {
  rcept_no: string;
  corp_name: string;
  report_nm: string;
  rcept_dt: string;
}

export interface AskResponse {
  status: AskStatus;
  answer: string;
  sources: AskSource[];
  suggestions: string[];
  disclaimer: string;
}

/**
 * OpenAPI SSOT (`./openapi.yaml`) 기반 생성 타입 (`./generated.ts`) re-export.
 * 스펙 변경 시 `pnpm gen:api`로 `./generated.ts`를 다시 생성한다.
 */
export type { components, operations, paths } from './generated';

import type { components } from './generated';

export type DisclosureType = components['schemas']['DisclosureItem']['type'];
export type Scope = components['schemas']['NumberRow']['scope'];

export type NumberRow = components['schemas']['NumberRow'];
export type Highlight = components['schemas']['Highlight'];
export type SummaryInfo = components['schemas']['SummaryInfo'];

export type DisclosureItem = components['schemas']['DisclosureItem'];
export type DisclosureList = components['schemas']['DisclosureList'];
export type RecentDisclosureItem = components['schemas']['RecentDisclosureItem'];
export type RecentDisclosureList = components['schemas']['RecentDisclosureList'];
export type DisclosureDetail = components['schemas']['DisclosureDetail'];
export type KeyMetric = components['schemas']['KeyMetric'];
export type KeyFact = components['schemas']['KeyFact'];

export type StockItem = components['schemas']['StockItem'];
export type StockList = components['schemas']['StockList'];

export type AskTurn = components['schemas']['AskTurn'];
export type AskRole = AskTurn['role'];
export type AskRequest = components['schemas']['AskRequest'];
export type AskSource = components['schemas']['AskSource'];
export type AskResponse = components['schemas']['AskResponse'];
export type AskStatus = AskResponse['status'];

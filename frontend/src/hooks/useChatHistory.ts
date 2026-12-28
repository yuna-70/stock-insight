import { useCallback, useSyncExternalStore } from 'react';
import type { ChatAnswerKind, ChatMessageItem, ChatSourceItem } from '@stock-insight/specs/ui';

const CHAT_HISTORY_STORAGE_KEY = 'stock-insight:chat-history:v1';
const CHAT_HISTORY_CHANGE_EVENT = 'stock-insight:chat-history-change';
const MAX_STORED_MESSAGES = 50;
const EMPTY_MESSAGES: readonly StoredChatMessage[] = [];
const VALID_ANSWER_KINDS: ReadonlySet<string> = new Set<ChatAnswerKind>([
  'answered',
  'clarify',
  'refused',
  'unknown_company',
]);

export interface StoredChatMessage extends ChatMessageItem {
  disclaimer?: string;
}

let cachedRaw: string | null | undefined;
let cachedMessages: readonly StoredChatMessage[] = EMPTY_MESSAGES;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isValidSource(value: unknown): value is ChatSourceItem {
  if (!isRecord(value)) return false;
  return (
    typeof value.rceptNo === 'string' &&
    typeof value.corpName === 'string' &&
    typeof value.reportName === 'string' &&
    typeof value.dateLabel === 'string'
  );
}

function isValidStoredMessage(value: unknown): value is StoredChatMessage {
  if (!isRecord(value)) return false;
  if (typeof value.id !== 'string' || value.id.length === 0) return false;
  if (value.role !== 'user' && value.role !== 'assistant') return false;
  if (typeof value.content !== 'string') return false;

  if (value.kind !== undefined) {
    if (typeof value.kind !== 'string' || !VALID_ANSWER_KINDS.has(value.kind)) return false;
  }

  if (value.sources !== undefined) {
    if (!Array.isArray(value.sources) || !value.sources.every(isValidSource)) return false;
  }

  if (value.suggestions !== undefined) {
    if (
      !Array.isArray(value.suggestions) ||
      !value.suggestions.every((item) => typeof item === 'string')
    ) {
      return false;
    }
  }

  if (value.disclaimer !== undefined && typeof value.disclaimer !== 'string') {
    return false;
  }

  return true;
}

function parseChatHistory(raw: string | null): readonly StoredChatMessage[] {
  if (!raw) return EMPTY_MESSAGES;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY_MESSAGES;
    return parsed.filter(isValidStoredMessage).slice(-MAX_STORED_MESSAGES);
  } catch {
    return EMPTY_MESSAGES;
  }
}

export function getChatHistorySnapshot(): readonly StoredChatMessage[] {
  if (typeof window === 'undefined') return EMPTY_MESSAGES;

  try {
    const raw = window.localStorage.getItem(CHAT_HISTORY_STORAGE_KEY);
    if (raw === cachedRaw) return cachedMessages;
    cachedRaw = raw;
    cachedMessages = parseChatHistory(raw);
    return cachedMessages;
  } catch {
    return cachedMessages;
  }
}

function subscribe(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') return () => undefined;

  const handleStorage = (event: StorageEvent) => {
    if (event.key === CHAT_HISTORY_STORAGE_KEY || event.key === null) {
      onStoreChange();
    }
  };

  window.addEventListener('storage', handleStorage);
  window.addEventListener(CHAT_HISTORY_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(CHAT_HISTORY_CHANGE_EVENT, onStoreChange);
  };
}

function writeChatHistory(next: readonly StoredChatMessage[]): void {
  if (typeof window === 'undefined') return;
  const trimmed = next.slice(-MAX_STORED_MESSAGES);
  const serialized = JSON.stringify(trimmed);
  try {
    window.localStorage.setItem(CHAT_HISTORY_STORAGE_KEY, serialized);
    cachedRaw = serialized;
    cachedMessages = trimmed;
  } catch {
    cachedRaw = serialized;
    cachedMessages = trimmed;
  }
  window.dispatchEvent(new Event(CHAT_HISTORY_CHANGE_EVENT));
}

export function createChatMessageId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function appendChatMessage(message: StoredChatMessage): void {
  const current = getChatHistorySnapshot();
  writeChatHistory([...current, message]);
}

export function useChatHistory() {
  const messages = useSyncExternalStore(subscribe, getChatHistorySnapshot, () => EMPTY_MESSAGES);

  const appendMessage = useCallback((message: StoredChatMessage) => {
    appendChatMessage(message);
  }, []);

  return {
    messages,
    appendMessage,
  };
}

import { SupportedLang, SUPPORTED_LANGS } from '../config/site';
import { CATEGORIES_ORDER, SHORTS_CATALOG, ShortCategory } from '../data/shortsCatalog';

export interface ShortCueStorageState {
  favorites: string[];
  watchLater: string[];
  lastCategory: ShortCategory;
  lastShortId: string;
  autoAdvance: boolean;
  notes: string;
  shortsWatched: number;
  lang: SupportedLang | null;
}

const STORAGE_KEY = 'shortcue_state_v1';

const DEFAULT_STATE: ShortCueStorageState = {
  favorites: [],
  watchLater: [],
  lastCategory: 'general',
  lastShortId: SHORTS_CATALOG[0].id,
  autoAdvance: true,
  notes: '',
  shortsWatched: 0,
  lang: null,
};

function isValidCategory(val: unknown): val is ShortCategory {
  return typeof val === 'string' && (CATEGORIES_ORDER as readonly string[]).includes(val);
}

function isValidLang(val: unknown): val is SupportedLang {
  return typeof val === 'string' && (SUPPORTED_LANGS as readonly string[]).includes(val);
}

function sanitizeIdList(arr: unknown): string[] {
  if (!Array.isArray(arr)) return [];
  const validSet = new Set(SHORTS_CATALOG.map((s) => s.id));
  const seen = new Set<string>();
  const out: string[] = [];
  for (const item of arr) {
    if (typeof item === 'string' && validSet.has(item) && !seen.has(item)) {
      seen.add(item);
      out.push(item);
    }
  }
  return out;
}

export function loadStoredState(): ShortCueStorageState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE };
    const parsed = JSON.parse(raw) as Partial<ShortCueStorageState>;
    const validIds = new Set(SHORTS_CATALOG.map((s) => s.id));
    return {
      favorites: sanitizeIdList(parsed.favorites),
      watchLater: sanitizeIdList(parsed.watchLater),
      lastCategory: isValidCategory(parsed.lastCategory) ? parsed.lastCategory : 'general',
      lastShortId:
        typeof parsed.lastShortId === 'string' && validIds.has(parsed.lastShortId)
          ? parsed.lastShortId
          : SHORTS_CATALOG[0].id,
      autoAdvance: typeof parsed.autoAdvance === 'boolean' ? parsed.autoAdvance : true,
      notes: typeof parsed.notes === 'string' ? parsed.notes.slice(0, 10000) : '',
      shortsWatched:
        typeof parsed.shortsWatched === 'number' && Number.isFinite(parsed.shortsWatched) && parsed.shortsWatched >= 0
          ? Math.floor(parsed.shortsWatched)
          : 0,
      lang: isValidLang(parsed.lang) ? parsed.lang : null,
    };
  } catch {
    return { ...DEFAULT_STATE };
  }
}

export function saveStoredState(state: ShortCueStorageState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private browsing modes
  }
}

export interface ExportedBackupPayload {
  app: 'ShortCue';
  version: 1;
  exportedAt: string;
  favorites: string[];
  watchLater: string[];
  notes: string;
  lastCategory: ShortCategory;
  lastShortId: string;
  autoAdvance: boolean;
}

export function buildExportPayload(state: ShortCueStorageState): ExportedBackupPayload {
  return {
    app: 'ShortCue',
    version: 1,
    exportedAt: new Date().toISOString(),
    favorites: state.favorites,
    watchLater: state.watchLater,
    notes: state.notes,
    lastCategory: state.lastCategory,
    lastShortId: state.lastShortId,
    autoAdvance: state.autoAdvance,
  };
}

export function parseImportedBackup(rawText: string): Partial<ShortCueStorageState> | null {
  try {
    const parsed = JSON.parse(rawText) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return null;
    if (
      !Array.isArray(parsed.favorites) &&
      !Array.isArray(parsed.watchLater) &&
      typeof parsed.notes !== 'string'
    ) {
      return null;
    }
    const validIds = new Set(SHORTS_CATALOG.map((s) => s.id));
    const result: Partial<ShortCueStorageState> = {};
    if (Array.isArray(parsed.favorites)) {
      result.favorites = sanitizeIdList(parsed.favorites);
    }
    if (Array.isArray(parsed.watchLater)) {
      result.watchLater = sanitizeIdList(parsed.watchLater);
    }
    if (typeof parsed.notes === 'string') {
      result.notes = parsed.notes.slice(0, 10000);
    }
    if (isValidCategory(parsed.lastCategory)) {
      result.lastCategory = parsed.lastCategory;
    }
    if (typeof parsed.lastShortId === 'string' && validIds.has(parsed.lastShortId)) {
      result.lastShortId = parsed.lastShortId;
    }
    if (typeof parsed.autoAdvance === 'boolean') {
      result.autoAdvance = parsed.autoAdvance;
    }
    return result;
  } catch {
    return null;
  }
}

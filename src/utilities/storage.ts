import type { BucketListItem, UniverseProgressState } from '../types/universe';

export const STORAGE_KEY = 'our-little-universe:progress:v1';
export const CURRENT_STORAGE_VERSION = 1;

const memoryFallbackStore = new Map<string, string>();

export function createDefaultProgressState(): UniverseProgressState {
  return {
    version: CURRENT_STORAGE_VERSION,
    giftOpened: false,
    discoveredStarIds: [],
    openedLetterIds: [],
    drawnNoteIds: [],
    favoriteNoteIds: [],
    favoriteDailyIds: [],
    quizCompleted: false,
    quizBestScore: null,
    quizLastPlayedAt: null,
    surpriseUnlocked: false,
    memoryMatchBestMoves: null,
    memoryMatchBestSeconds: null,
    bucketStatusOverrides: {},
    customBucketItems: [],
    preferences: {
      reducedMotionOverride: 'system',
      soundEnabled: false,
    },
  };
}

export function sanitizeUserText(input: string, maxLength = 140): string {
  const withoutTags = input.replace(/[<>]/g, '').replace(/\s+/g, ' ').trim();
  return withoutTags.slice(0, maxLength);
}

function extractValidStrings(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return Array.from(
    new Set(value.filter((item): item is string => typeof item === 'string')),
  );
}

function sanitizeBucketItem(raw: unknown): BucketListItem | null {
  if (!raw || typeof raw !== 'object') {
    return null;
  }
  const candidate = raw as Partial<BucketListItem>;
  if (typeof candidate.id !== 'string' || typeof candidate.title !== 'string') {
    return null;
  }
  const cleanTitle = sanitizeUserText(candidate.title, 100);
  if (!cleanTitle) {
    return null;
  }
  const allowedCategories: BucketListItem['category'][] = [
    'Travel',
    'Food',
    'Cozy',
    'Adventure',
    'Milestone',
  ];
  const category = allowedCategories.includes(candidate.category as BucketListItem['category'])
    ? (candidate.category as BucketListItem['category'])
    : 'Cozy';

  return {
    id: candidate.id.slice(0, 64),
    title: cleanTitle,
    category,
    note: typeof candidate.note === 'string' ? sanitizeUserText(candidate.note, 220) : '',
    completed: Boolean(candidate.completed),
    isCustom: true,
    createdAt: typeof candidate.createdAt === 'string' ? candidate.createdAt : new Date().toISOString(),
  };
}

export function normalizeProgressState(raw: unknown): UniverseProgressState {
  const defaults = createDefaultProgressState();
  if (!raw || typeof raw !== 'object') {
    return defaults;
  }

  const data = raw as Partial<UniverseProgressState>;
  const overrides: Record<string, boolean> = {};
  if (data.bucketStatusOverrides && typeof data.bucketStatusOverrides === 'object') {
    for (const [key, val] of Object.entries(data.bucketStatusOverrides)) {
      if (typeof val === 'boolean') {
        overrides[key] = val;
      }
    }
  }

  const customBucketItems: BucketListItem[] = Array.isArray(data.customBucketItems)
    ? data.customBucketItems
        .map(sanitizeBucketItem)
        .filter((item): item is BucketListItem => item !== null)
    : [];

  const motion = data.preferences?.reducedMotionOverride;
  const reducedMotionOverride =
    motion === 'system' || motion === 'reduce' || motion === 'full' ? motion : 'system';

  return {
    version: CURRENT_STORAGE_VERSION,
    giftOpened: Boolean(data.giftOpened),
    discoveredStarIds: extractValidStrings(data.discoveredStarIds),
    openedLetterIds: extractValidStrings(data.openedLetterIds),
    drawnNoteIds: extractValidStrings(data.drawnNoteIds),
    favoriteNoteIds: extractValidStrings(data.favoriteNoteIds),
    favoriteDailyIds: extractValidStrings(data.favoriteDailyIds),
    quizCompleted: Boolean(data.quizCompleted),
    quizBestScore:
      typeof data.quizBestScore === 'number' && Number.isFinite(data.quizBestScore)
        ? Math.max(0, data.quizBestScore)
        : null,
    quizLastPlayedAt:
      typeof data.quizLastPlayedAt === 'string' ? data.quizLastPlayedAt : null,
    surpriseUnlocked: Boolean(data.surpriseUnlocked),
    memoryMatchBestMoves:
      typeof data.memoryMatchBestMoves === 'number' && Number.isFinite(data.memoryMatchBestMoves)
        ? Math.max(1, data.memoryMatchBestMoves)
        : null,
    memoryMatchBestSeconds:
      typeof data.memoryMatchBestSeconds === 'number' &&
      Number.isFinite(data.memoryMatchBestSeconds)
        ? Math.max(1, data.memoryMatchBestSeconds)
        : null,
    bucketStatusOverrides: overrides,
    customBucketItems,
    preferences: {
      reducedMotionOverride,
      soundEnabled: Boolean(data.preferences?.soundEnabled),
    },
  };
}

export function isLocalStorageAvailable(): boolean {
  try {
    const probeKey = '__universe_storage_probe__';
    window.localStorage.setItem(probeKey, '1');
    window.localStorage.removeItem(probeKey);
    return true;
  } catch {
    return false;
  }
}

export function loadProgressState(): {
  state: UniverseProgressState;
  storageAvailable: boolean;
  recoveredFromCorruption: boolean;
} {
  const storageAvailable = isLocalStorageAvailable();

  try {
    const rawText = storageAvailable
      ? window.localStorage.getItem(STORAGE_KEY)
      : memoryFallbackStore.get(STORAGE_KEY) ?? null;

    if (!rawText) {
      return {
        state: createDefaultProgressState(),
        storageAvailable,
        recoveredFromCorruption: false,
      };
    }

    const parsed: unknown = JSON.parse(rawText);
    const normalized = normalizeProgressState(parsed);
    return {
      state: normalized,
      storageAvailable,
      recoveredFromCorruption: false,
    };
  } catch {
    const fallback = createDefaultProgressState();
    saveProgressState(fallback);
    return {
      state: fallback,
      storageAvailable,
      recoveredFromCorruption: true,
    };
  }
}

export function saveProgressState(state: UniverseProgressState): boolean {
  const serialized = JSON.stringify(state);
  memoryFallbackStore.set(STORAGE_KEY, serialized);
  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
    return true;
  } catch {
    return false;
  }
}

export function clearProgressState(): UniverseProgressState {
  const fresh = createDefaultProgressState();
  memoryFallbackStore.delete(STORAGE_KEY);
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Graceful fallback when storage is restricted
  }
  saveProgressState(fresh);
  return fresh;
}

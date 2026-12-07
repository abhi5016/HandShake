import { createContext, useContext } from 'react';
import type {
  AppreciationNote,
  BucketListItem,
  ConfigValidationResult,
  UniverseConfig,
  UniverseProgressState,
} from '../types/universe';
import type { MemoryProgressSummary } from '../utilities/universeLogic';

export interface UniverseContextValue {
  config: UniverseConfig;
  validation: ConfigValidationResult;
  progress: UniverseProgressState;
  storageAvailable: boolean;
  recoveredFromCorruption: boolean;
  reducedMotion: boolean;
  memoryProgress: MemoryProgressSummary;
  mergedBucketList: BucketListItem[];
  surpriseUnlocked: boolean;
  replayGiftRequested: boolean;
  openGift: () => void;
  replayGiftOpening: () => void;
  discoverStar: (starId: string) => void;
  openLetter: (letterId: string) => void;
  pickLoveNote: () => { note: AppreciationNote | null; wasResetRequired: boolean };
  resetDrawnNotes: () => void;
  toggleFavoriteNote: (noteId: string) => void;
  toggleFavoriteDaily: (dailyId: string) => void;
  completeQuiz: (score: number) => void;
  saveMemoryMatchRecord: (moves: number, seconds: number) => void;
  toggleBucketItem: (itemId: string) => void;
  addCustomBucketItem: (
    title: string,
    category: BucketListItem['category'],
    note: string,
  ) => boolean;
  editCustomBucketItem: (
    itemId: string,
    updates: { title: string; category: BucketListItem['category']; note: string },
  ) => boolean;
  deleteCustomBucketItem: (itemId: string) => void;
  setReducedMotionOverride: (
    mode: UniverseProgressState['preferences']['reducedMotionOverride'],
  ) => void;
  toggleSound: () => void;
  resetAllProgress: () => void;
  triggerChime: (pitchMultiplier?: number) => void;
}

export const UniverseContext = createContext<UniverseContextValue | null>(null);

export function useUniverse(): UniverseContextValue {
  const context = useContext(UniverseContext);
  if (!context) {
    throw new Error('useUniverse must be used inside a UniverseProvider');
  }
  return context;
}

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { universeConfig } from '../config/universeConfig';
import type { BucketListItem, UniverseProgressState } from '../types/universe';
import {
  clearProgressState,
  loadProgressState,
  sanitizeUserText,
  saveProgressState,
} from '../utilities/storage';
import {
  calculateMemoryProgress,
  mergeBucketListItems,
  pickNonRepeatingNote,
  shouldUnlockSurprise,
  validateUniverseConfig,
} from '../utilities/universeLogic';
import { playSoftChime, syncAmbientAudio } from '../utilities/sound';
import { UniverseContext, type UniverseContextValue } from '../hooks/useUniverse';

export const UniverseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [initialLoad] = useState(() => loadProgressState());
  const [progress, setProgress] = useState<UniverseProgressState>(initialLoad.state);
  const [replayGiftRequested, setReplayGiftRequested] = useState(false);
  const [systemPrefersReducedMotion, setSystemPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  const validation = useMemo(() => validateUniverseConfig(universeConfig), []);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return undefined;
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const listener = (event: MediaQueryListEvent) => {
      setSystemPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  const reducedMotion = useMemo(() => {
    if (progress.preferences.reducedMotionOverride === 'reduce') return true;
    if (progress.preferences.reducedMotionOverride === 'full') return false;
    return systemPrefersReducedMotion;
  }, [progress.preferences.reducedMotionOverride, systemPrefersReducedMotion]);

  // Apply configured palette CSS variables and reduced-motion attribute
  useEffect(() => {
    const root = document.documentElement;
    const { themeColors } = universeConfig;
    root.style.setProperty('--color-midnight', themeColors.midnightNavy);
    root.style.setProperty('--color-deep-purple', themeColors.deepPurple);
    root.style.setProperty('--color-royal-plum', themeColors.royalPlum);
    root.style.setProperty('--color-lavender', themeColors.lavender);
    root.style.setProperty('--color-rose-pink', themeColors.rosePink);
    root.style.setProperty('--color-rose-gold', themeColors.roseGold);
    root.style.setProperty('--color-warm-cream', themeColors.warmCream);
    root.style.setProperty('--color-soft-white', themeColors.softWhite);
    root.setAttribute('data-reduced-motion', String(reducedMotion));
  }, [reducedMotion]);

  useEffect(() => {
    saveProgressState(progress);
  }, [progress]);

  useEffect(() => {
    syncAmbientAudio(progress.preferences.soundEnabled);
    return () => {
      syncAmbientAudio(false);
    };
  }, [progress.preferences.soundEnabled]);

  const memoryProgress = useMemo(
    () => calculateMemoryProgress(universeConfig.memories, progress.discoveredStarIds),
    [progress.discoveredStarIds],
  );

  const surpriseUnlocked = useMemo(
    () =>
      shouldUnlockSurprise(
        memoryProgress.allDiscovered,
        progress.quizCompleted,
        progress.surpriseUnlocked,
      ),
    [memoryProgress.allDiscovered, progress.quizCompleted, progress.surpriseUnlocked],
  );

  const mergedBucketList = useMemo(
    () =>
      mergeBucketListItems(
        universeConfig.bucketListItems,
        progress.customBucketItems,
        progress.bucketStatusOverrides,
      ),
    [progress.customBucketItems, progress.bucketStatusOverrides],
  );

  const triggerChime = useCallback(
    (pitchMultiplier = 1) => {
      playSoftChime(progress.preferences.soundEnabled, pitchMultiplier);
    },
    [progress.preferences.soundEnabled],
  );

  const openGift = useCallback(() => {
    setReplayGiftRequested(false);
    setProgress((prev) => ({
      ...prev,
      giftOpened: true,
    }));
  }, []);

  const replayGiftOpening = useCallback(() => {
    setReplayGiftRequested(true);
  }, []);

  const discoverStar = useCallback(
    (starId: string) => {
      setProgress((prev) => {
        if (prev.discoveredStarIds.includes(starId)) {
          return prev;
        }
        const nextDiscovered = [...prev.discoveredStarIds, starId];
        const nextSummary = calculateMemoryProgress(universeConfig.memories, nextDiscovered);
        return {
          ...prev,
          discoveredStarIds: nextDiscovered,
          surpriseUnlocked: shouldUnlockSurprise(
            nextSummary.allDiscovered,
            prev.quizCompleted,
            prev.surpriseUnlocked,
          ),
        };
      });
      playSoftChime(progress.preferences.soundEnabled, 1.12);
    },
    [progress.preferences.soundEnabled],
  );

  const openLetter = useCallback(
    (letterId: string) => {
      setProgress((prev) => {
        if (prev.openedLetterIds.includes(letterId)) {
          return prev;
        }
        return {
          ...prev,
          openedLetterIds: [...prev.openedLetterIds, letterId],
        };
      });
      playSoftChime(progress.preferences.soundEnabled, 0.96);
    },
    [progress.preferences.soundEnabled],
  );

  const pickLoveNote = useCallback(() => {
    const result = pickNonRepeatingNote(universeConfig.appreciationNotes, progress.drawnNoteIds);
    if (result.note) {
      const pickedId = result.note.id;
      setProgress((prev) => ({
        ...prev,
        drawnNoteIds: prev.drawnNoteIds.includes(pickedId)
          ? prev.drawnNoteIds
          : [...prev.drawnNoteIds, pickedId],
      }));
      playSoftChime(progress.preferences.soundEnabled, 1.18);
    }
    return {
      note: result.note,
      wasResetRequired: result.wasResetRequired,
    };
  }, [progress.drawnNoteIds, progress.preferences.soundEnabled]);

  const resetDrawnNotes = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      drawnNoteIds: [],
    }));
  }, []);

  const toggleFavoriteNote = useCallback((noteId: string) => {
    setProgress((prev) => {
      const exists = prev.favoriteNoteIds.includes(noteId);
      return {
        ...prev,
        favoriteNoteIds: exists
          ? prev.favoriteNoteIds.filter((id) => id !== noteId)
          : [...prev.favoriteNoteIds, noteId],
      };
    });
  }, []);

  const toggleFavoriteDaily = useCallback((dailyId: string) => {
    setProgress((prev) => {
      const exists = prev.favoriteDailyIds.includes(dailyId);
      return {
        ...prev,
        favoriteDailyIds: exists
          ? prev.favoriteDailyIds.filter((id) => id !== dailyId)
          : [...prev.favoriteDailyIds, dailyId],
      };
    });
  }, []);

  const completeQuiz = useCallback(
    (score: number) => {
      setProgress((prev) => ({
        ...prev,
        quizCompleted: true,
        quizBestScore:
          prev.quizBestScore === null ? score : Math.max(prev.quizBestScore, score),
        quizLastPlayedAt: new Date().toISOString(),
        surpriseUnlocked: true,
      }));
      playSoftChime(progress.preferences.soundEnabled, 1.25);
    },
    [progress.preferences.soundEnabled],
  );

  const saveMemoryMatchRecord = useCallback((moves: number, seconds: number) => {
    setProgress((prev) => ({
      ...prev,
      memoryMatchBestMoves:
        prev.memoryMatchBestMoves === null
          ? moves
          : Math.min(prev.memoryMatchBestMoves, moves),
      memoryMatchBestSeconds:
        prev.memoryMatchBestSeconds === null
          ? seconds
          : Math.min(prev.memoryMatchBestSeconds, seconds),
    }));
  }, []);

  const toggleBucketItem = useCallback((itemId: string) => {
    setProgress((prev) => {
      const currentMerged = mergeBucketListItems(
        universeConfig.bucketListItems,
        prev.customBucketItems,
        prev.bucketStatusOverrides,
      );
      const target = currentMerged.find((item) => item.id === itemId);
      if (!target) return prev;
      return {
        ...prev,
        bucketStatusOverrides: {
          ...prev.bucketStatusOverrides,
          [itemId]: !target.completed,
        },
      };
    });
  }, []);

  const addCustomBucketItem = useCallback(
    (title: string, category: BucketListItem['category'], note: string): boolean => {
      const cleanTitle = sanitizeUserText(title, 100);
      if (!cleanTitle) return false;
      const cleanNote = sanitizeUserText(note, 220);
      const newItem: BucketListItem = {
        id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        title: cleanTitle,
        category,
        note: cleanNote,
        completed: false,
        isCustom: true,
        createdAt: new Date().toISOString(),
      };
      setProgress((prev) => ({
        ...prev,
        customBucketItems: [newItem, ...prev.customBucketItems],
      }));
      return true;
    },
    [],
  );

  const editCustomBucketItem = useCallback(
    (
      itemId: string,
      updates: { title: string; category: BucketListItem['category']; note: string },
    ): boolean => {
      const cleanTitle = sanitizeUserText(updates.title, 100);
      if (!cleanTitle) return false;
      const cleanNote = sanitizeUserText(updates.note, 220);
      setProgress((prev) => ({
        ...prev,
        customBucketItems: prev.customBucketItems.map((item) =>
          item.id === itemId
            ? {
                ...item,
                title: cleanTitle,
                category: updates.category,
                note: cleanNote,
              }
            : item,
        ),
      }));
      return true;
    },
    [],
  );

  const deleteCustomBucketItem = useCallback((itemId: string) => {
    setProgress((prev) => {
      const nextOverrides = { ...prev.bucketStatusOverrides };
      delete nextOverrides[itemId];
      return {
        ...prev,
        customBucketItems: prev.customBucketItems.filter((item) => item.id !== itemId),
        bucketStatusOverrides: nextOverrides,
      };
    });
  }, []);

  const setReducedMotionOverride = useCallback(
    (mode: UniverseProgressState['preferences']['reducedMotionOverride']) => {
      setProgress((prev) => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          reducedMotionOverride: mode,
        },
      }));
    },
    [],
  );

  const toggleSound = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        soundEnabled: !prev.preferences.soundEnabled,
      },
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    const fresh = clearProgressState();
    setProgress(fresh);
    setReplayGiftRequested(false);
  }, []);

  const value: UniverseContextValue = {
    config: universeConfig,
    validation,
    progress,
    storageAvailable: initialLoad.storageAvailable,
    recoveredFromCorruption: initialLoad.recoveredFromCorruption,
    reducedMotion,
    memoryProgress,
    mergedBucketList,
    surpriseUnlocked,
    replayGiftRequested,
    openGift,
    replayGiftOpening,
    discoverStar,
    openLetter,
    pickLoveNote,
    resetDrawnNotes,
    toggleFavoriteNote,
    toggleFavoriteDaily,
    completeQuiz,
    saveMemoryMatchRecord,
    toggleBucketItem,
    addCustomBucketItem,
    editCustomBucketItem,
    deleteCustomBucketItem,
    setReducedMotionOverride,
    toggleSound,
    resetAllProgress,
    triggerChime,
  };

  return <UniverseContext.Provider value={value}>{children}</UniverseContext.Provider>;
};

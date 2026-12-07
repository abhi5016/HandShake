import { beforeEach, describe, expect, it } from 'vitest';
import { universeConfig } from '../config/universeConfig';
import {
  clearProgressState,
  loadProgressState,
  normalizeProgressState,
  sanitizeUserText,
  STORAGE_KEY,
} from '../utilities/storage';
import {
  calculateMemoryProgress,
  calculateQuizResult,
  getDailyMessageForDate,
  mergeBucketListItems,
  pickNonRepeatingNote,
  shouldUnlockSurprise,
  validateUniverseConfig,
} from '../utilities/universeLogic';

describe('universeLogic and storage utilities', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('computes memory discovery progress accurately and dedupes IDs', () => {
    const summary = calculateMemoryProgress(universeConfig.memories, [
      universeConfig.memories[0].id,
      universeConfig.memories[0].id,
      'unknown-star',
    ]);
    expect(summary.discoveredCount).toBe(1);
    expect(summary.totalCount).toBe(universeConfig.memories.length);
    expect(summary.allDiscovered).toBe(false);

    const all = calculateMemoryProgress(
      universeConfig.memories,
      universeConfig.memories.map((m) => m.id),
    );
    expect(all.allDiscovered).toBe(true);
    expect(all.percentage).toBe(100);
  });

  it('unlocks final surprise when all stars are discovered OR quiz is completed', () => {
    expect(shouldUnlockSurprise(false, false, false)).toBe(false);
    expect(shouldUnlockSurprise(true, false, false)).toBe(true);
    expect(shouldUnlockSurprise(false, true, false)).toBe(true);
    expect(shouldUnlockSurprise(false, false, true)).toBe(true);
  });

  it('picks non-repeating notes from the Love Jar until exhausted', () => {
    const notes = universeConfig.appreciationNotes.slice(0, 3);
    const drawn: string[] = [];

    const first = pickNonRepeatingNote(notes, drawn, () => 0);
    expect(first.note?.id).toBe(notes[0].id);
    expect(first.wasResetRequired).toBe(false);
    drawn.push(first.note!.id);

    const second = pickNonRepeatingNote(notes, drawn, () => 0);
    expect(second.note?.id).toBe(notes[1].id);
    drawn.push(second.note!.id);

    const third = pickNonRepeatingNote(notes, drawn, () => 0);
    expect(third.note?.id).toBe(notes[2].id);
    expect(third.exhaustedAfterPick).toBe(true);
    drawn.push(third.note!.id);

    const fourth = pickNonRepeatingNote(notes, drawn, () => 0);
    expect(fourth.note).toBeNull();
    expect(fourth.wasResetRequired).toBe(true);
  });

  it('returns consistent daily message throughout the same calendar day', () => {
    const morning = getDailyMessageForDate(
      universeConfig.dailyMessages,
      'Asia/Kolkata',
      new Date('2026-12-06T03:00:00Z'),
    );
    const night = getDailyMessageForDate(
      universeConfig.dailyMessages,
      'Asia/Kolkata',
      new Date('2026-12-06T17:55:00Z'),
    );
    const nextDay = getDailyMessageForDate(
      universeConfig.dailyMessages,
      'Asia/Kolkata',
      new Date('2026-12-06T19:00:00Z'),
    );

    expect(morning.dateKey).toBe(night.dateKey);
    expect(morning.message?.id).toBe(night.message?.id);
    expect(nextDay.dateKey).not.toBe(morning.dateKey);
    expect(nextDay.message?.id).not.toBe(morning.message?.id);
  });

  it('scores quiz answers gently regardless of outcome', () => {
    const answers: Record<string, number> = {};
    universeConfig.quizQuestions.forEach((q) => {
      answers[q.id] = q.correctIndex;
    });
    const perfect = calculateQuizResult(universeConfig.quizQuestions, answers);
    expect(perfect.score).toBe(universeConfig.quizQuestions.length);
    expect(perfect.percentage).toBe(100);

    const empty = calculateQuizResult(universeConfig.quizQuestions, {});
    expect(empty.score).toBe(0);
    expect(empty.headline.length).toBeGreaterThan(0);
  });

  it('merges default and custom bucket list items with completion overrides', () => {
    const defaultId = universeConfig.bucketListItems[0].id;
    const merged = mergeBucketListItems(
      universeConfig.bucketListItems,
      [
        {
          id: 'custom-1',
          title: 'Stargaze on a rooftop',
          category: 'Adventure',
          note: 'Bring warm cocoa',
          completed: false,
          isCustom: true,
        },
      ],
      { [defaultId]: true, 'custom-1': true },
    );

    expect(merged.find((i) => i.id === defaultId)?.completed).toBe(true);
    expect(merged.find((i) => i.id === 'custom-1')?.completed).toBe(true);
    expect(merged.find((i) => i.id === 'custom-1')?.isCustom).toBe(true);
  });

  it('validates centralized config schema cleanly', () => {
    const result = validateUniverseConfig(universeConfig);
    expect(result.isValid).toBe(true);
    expect(result.warnings).toEqual([]);
    expect(result.placeholderCount).toBeGreaterThan(0);
  });

  it('recovers gracefully from corrupted LocalStorage and sanitizes inputs', () => {
    window.localStorage.setItem(STORAGE_KEY, '{not-valid-json');
    const loaded = loadProgressState();
    expect(loaded.recoveredFromCorruption).toBe(true);
    expect(loaded.state.giftOpened).toBe(false);

    expect(sanitizeUserText('  <script>alert(1)</script> Watch stars  ')).toBe(
      'scriptalert(1)/script Watch stars',
    );

    const normalized = normalizeProgressState({
      discoveredStarIds: ['a', 'a', 123],
      customBucketItems: [{ id: 'c1', title: '<b>Picnic</b>', category: 'InvalidCat' }],
    });
    expect(normalized.discoveredStarIds).toEqual(['a']);
    expect(normalized.customBucketItems[0].category).toBe('Cozy');
    expect(normalized.customBucketItems[0].title).toBe('bPicnic/b');

    const cleared = clearProgressState();
    expect(cleared.discoveredStarIds).toEqual([]);
  });
});

import type {
  AppreciationNote,
  BucketListItem,
  ConfigValidationResult,
  DailyMessage,
  MemoryStar,
  QuizQuestion,
  UniverseConfig,
} from '../types/universe';
import { getZonedDateParts, isValidTimeZone, parseIsoDateParts } from './relationshipTime';

export interface MemoryProgressSummary {
  discoveredCount: number;
  totalCount: number;
  percentage: number;
  allDiscovered: boolean;
}

export interface QuizResultSummary {
  score: number;
  total: number;
  percentage: number;
  headline: string;
  message: string;
}

export interface NotePickResult {
  note: AppreciationNote | null;
  exhaustedAfterPick: boolean;
  wasResetRequired: boolean;
}

export function calculateMemoryProgress(
  memories: MemoryStar[],
  discoveredIds: string[],
): MemoryProgressSummary {
  const validIds = new Set(memories.map((m) => m.id));
  const uniqueDiscovered = new Set(discoveredIds.filter((id) => validIds.has(id)));
  const totalCount = memories.length;
  const discoveredCount = uniqueDiscovered.size;
  const percentage = totalCount === 0 ? 0 : Math.round((discoveredCount / totalCount) * 100);
  const allDiscovered = totalCount > 0 && discoveredCount >= totalCount;

  return {
    discoveredCount,
    totalCount,
    percentage,
    allDiscovered,
  };
}

export function shouldUnlockSurprise(
  allMemoriesDiscovered: boolean,
  quizCompleted: boolean,
  alreadyUnlocked = false,
): boolean {
  return alreadyUnlocked || allMemoriesDiscovered || quizCompleted;
}

export function pickNonRepeatingNote(
  notes: AppreciationNote[],
  drawnNoteIds: string[],
  randomFn: () => number = Math.random,
): NotePickResult {
  if (notes.length === 0) {
    return {
      note: null,
      exhaustedAfterPick: true,
      wasResetRequired: false,
    };
  }

  const drawnSet = new Set(drawnNoteIds);
  const remaining = notes.filter((n) => !drawnSet.has(n.id));

  if (remaining.length === 0) {
    return {
      note: null,
      exhaustedAfterPick: true,
      wasResetRequired: true,
    };
  }

  const safeRand = Math.min(0.999999, Math.max(0, randomFn()));
  const index = Math.floor(safeRand * remaining.length);
  const picked = remaining[index];

  return {
    note: picked,
    exhaustedAfterPick: remaining.length === 1,
    wasResetRequired: false,
  };
}

export function getDateKeyInTimeZone(now: Date, timeZone: string): string {
  const parts = getZonedDateParts(now, timeZone);
  const mm = String(parts.month).padStart(2, '0');
  const dd = String(parts.day).padStart(2, '0');
  return `${parts.year}-${mm}-${dd}`;
}

export function getDailyMessageIndex(dateKey: string, totalMessages: number): number {
  if (totalMessages <= 0) {
    return -1;
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
  if (match) {
    const dayEpoch = Math.floor(
      Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])) / 86_400_000,
    );
    return ((dayEpoch % totalMessages) + totalMessages) % totalMessages;
  }
  let hash = 0;
  for (let i = 0; i < dateKey.length; i += 1) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  return hash % totalMessages;
}

export function getDailyMessageForDate(
  messages: DailyMessage[],
  timeZone: string,
  now: Date = new Date(),
): { message: DailyMessage | null; dateKey: string; formattedDate: string } {
  const dateKey = getDateKeyInTimeZone(now, timeZone);
  const effectiveTz = isValidTimeZone(timeZone) ? timeZone : 'UTC';
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    timeZone: effectiveTz,
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(Number.isNaN(now.getTime()) ? new Date() : now);

  if (messages.length === 0) {
    return { message: null, dateKey, formattedDate };
  }

  const index = getDailyMessageIndex(dateKey, messages.length);
  return {
    message: messages[index] ?? messages[0],
    dateKey,
    formattedDate,
  };
}

export function calculateQuizResult(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, number>,
): QuizResultSummary {
  const total = questions.length;
  if (total === 0) {
    return {
      score: 0,
      total: 0,
      percentage: 100,
      headline: 'Our story needs no quiz to shine',
      message: 'Every star in this universe still unlocked just for you.',
    };
  }

  let score = 0;
  for (const question of questions) {
    if (selectedAnswers[question.id] === question.correctIndex) {
      score += 1;
    }
  }

  const percentage = Math.round((score / total) * 100);

  if (percentage === 100) {
    return {
      score,
      total,
      percentage,
      headline: 'Constellation Master!',
      message:
        'You remembered every single detail — and your secret final surprise is officially glowing.',
    };
  }
  if (percentage >= 70) {
    return {
      score,
      total,
      percentage,
      headline: 'True Stargazer!',
      message:
        'You know our little universe by heart — and your secret final surprise is ready for you.',
    };
  }
  return {
    score,
    total,
    percentage,
    headline: 'A Universe Full of Favorite Moments',
    message:
      'Every answer is just another excuse to laugh together and make new memories. Your secret surprise is unlocked!',
  };
}

export function mergeBucketListItems(
  defaultItems: BucketListItem[],
  customItems: BucketListItem[],
  statusOverrides: Record<string, boolean>,
): BucketListItem[] {
  const base = defaultItems.map((item) => ({
    ...item,
    completed:
      Object.prototype.hasOwnProperty.call(statusOverrides, item.id)
        ? Boolean(statusOverrides[item.id])
        : item.completed,
    isCustom: false,
  }));

  const custom = customItems.map((item) => ({
    ...item,
    completed:
      Object.prototype.hasOwnProperty.call(statusOverrides, item.id)
        ? Boolean(statusOverrides[item.id])
        : item.completed,
    isCustom: true,
  }));

  return [...base, ...custom];
}

export function validateUniverseConfig(config: UniverseConfig): ConfigValidationResult {
  const warnings: string[] = [];
  let placeholderCount = 0;

  if (!config.appName.trim()) {
    warnings.push('Application name is empty.');
  }
  if (!config.senderName.trim()) {
    warnings.push('Sender name is empty.');
  }
  if (!config.recipientNickname.trim()) {
    warnings.push('Recipient nickname is empty.');
  }
  if (config.recipientNicknameIsPlaceholder) {
    placeholderCount += 1;
  }
  if (config.relationshipStartDate !== null && !parseIsoDateParts(config.relationshipStartDate)) {
    warnings.push('Relationship start date is not a valid YYYY-MM-DD calendar date.');
  }
  if (!isValidTimeZone(config.timeZone)) {
    warnings.push(`Invalid IANA timeZone "${config.timeZone}"; falling back to UTC.`);
  }
  if (config.memories.length === 0) {
    warnings.push('No memories are configured for the Memory Constellation.');
  }
  if (config.letters.length === 0) {
    warnings.push('No Open When letters are configured.');
  }
  if (config.appreciationNotes.length === 0) {
    warnings.push('No Love Jar appreciation notes are configured.');
  }
  if (config.quizQuestions.length === 0) {
    warnings.push('No quiz questions are configured.');
  }

  for (const question of config.quizQuestions) {
    if (question.correctIndex < 0 || question.correctIndex >= question.options.length) {
      warnings.push(`Quiz question "${question.id}" has an out-of-range correctIndex.`);
    }
    if (question.isPlaceholder) placeholderCount += 1;
  }

  for (const m of config.memories) if (m.isPlaceholder) placeholderCount += 1;
  for (const l of config.letters) if (l.isPlaceholder) placeholderCount += 1;
  for (const n of config.appreciationNotes) if (n.isPlaceholder) placeholderCount += 1;
  for (const b of config.bucketListItems) if (b.isPlaceholder) placeholderCount += 1;
  for (const d of config.dailyMessages) if (d.isPlaceholder) placeholderCount += 1;
  for (const j of config.insideJokes) if (j.isPlaceholder) placeholderCount += 1;
  if (config.recipientProfile.isPlaceholder) placeholderCount += 1;
  if (config.finalSurprise.isPlaceholder) placeholderCount += 1;

  const totalPersonalizableSections =
    1 + // nickname
    1 + // recipientProfile
    1 + // finalSurprise
    config.memories.length +
    config.letters.length +
    config.appreciationNotes.length +
    config.quizQuestions.length +
    config.bucketListItems.length +
    config.dailyMessages.length +
    config.insideJokes.length;

  return {
    isValid: warnings.length === 0,
    warnings,
    placeholderCount,
    totalPersonalizableSections,
  };
}

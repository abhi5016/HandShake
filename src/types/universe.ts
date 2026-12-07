export type MemoryIllustrationId =
  | 'spark'
  | 'coffee-table'
  | 'rainy-walk'
  | 'laughter'
  | 'late-night-sky'
  | 'little-ritual'
  | 'adventure'
  | 'quiet-moment';

export interface ThemePalette {
  midnightNavy: string;
  deepPurple: string;
  royalPlum: string;
  lavender: string;
  rosePink: string;
  roseGold: string;
  warmCream: string;
  softWhite: string;
}

export interface ApprovedPhoto {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export interface MemoryStar {
  id: string;
  title: string;
  dateLabel: string;
  category: string;
  description: string;
  /** Normalized SVG coordinates on a 1000x640 starfield canvas (0-100 percentage space) */
  x: number;
  y: number;
  magnitude: 'bright' | 'medium' | 'soft';
  illustrationId: MemoryIllustrationId;
  photo?: ApprovedPhoto;
  isPlaceholder?: boolean;
}

export interface InsideJoke {
  id: string;
  title: string;
  punchline: string;
  context: string;
  isPlaceholder?: boolean;
}

export interface OpenWhenLetter {
  id: string;
  prompt: string;
  category: string;
  salutation: string;
  paragraphs: string[];
  signOff: string;
  sealAccent: 'rose' | 'lavender' | 'gold';
  isPlaceholder?: boolean;
}

export interface AppreciationNote {
  id: string;
  text: string;
  tag: string;
  isPlaceholder?: boolean;
}

export interface QuizQuestion {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctIndex: number;
  feedbackCorrect: string;
  feedbackWarm: string;
  isPlaceholder?: boolean;
}

export interface BucketListItem {
  id: string;
  title: string;
  category: 'Travel' | 'Food' | 'Cozy' | 'Adventure' | 'Milestone';
  note: string;
  completed: boolean;
  isCustom?: boolean;
  createdAt?: string;
  isPlaceholder?: boolean;
}

export interface DailyMessage {
  id: string;
  title: string;
  message: string;
  reflection: string;
  isPlaceholder?: boolean;
}

export interface MemoryMatchSymbol {
  id: string;
  label: string;
  iconKey:
    | 'star'
    | 'moon'
    | 'coffee'
    | 'heart'
    | 'book'
    | 'music'
    | 'compass'
    | 'sparkle';
  accent: string;
}

export interface FinalSurpriseContent {
  title: string;
  subtitle: string;
  paragraphs: string[];
  closingPromise: string;
  signOff: string;
  isPlaceholder?: boolean;
}

export interface RecipientProfile {
  favoriteColors: string[];
  favoriteFoods: string[];
  hobbies: string[];
  interests: string[];
  favoritePlaces: string[];
  isPlaceholder?: boolean;
}

export interface UniverseConfig {
  appName: string;
  appTitle: string;
  tagline: string;
  senderName: string;
  recipientNickname: string;
  recipientNicknameIsPlaceholder: boolean;
  openingHeadline: string;
  openingWelcomeMessage: string;
  relationshipStartDate: string | null;
  timeZone: string;
  themeColors: ThemePalette;
  recipientProfile: RecipientProfile;
  memories: MemoryStar[];
  approvedPhotos: ApprovedPhoto[];
  insideJokes: InsideJoke[];
  letters: OpenWhenLetter[];
  appreciationNotes: AppreciationNote[];
  quizQuestions: QuizQuestion[];
  bucketListItems: BucketListItem[];
  dailyMessages: DailyMessage[];
  memoryMatchSymbols: MemoryMatchSymbol[];
  finalSurprise: FinalSurpriseContent;
}

export interface ConfigValidationResult {
  isValid: boolean;
  warnings: string[];
  placeholderCount: number;
  totalPersonalizableSections: number;
}

export interface UniverseProgressState {
  version: number;
  giftOpened: boolean;
  discoveredStarIds: string[];
  openedLetterIds: string[];
  drawnNoteIds: string[];
  favoriteNoteIds: string[];
  favoriteDailyIds: string[];
  quizCompleted: boolean;
  quizBestScore: number | null;
  quizLastPlayedAt: string | null;
  surpriseUnlocked: boolean;
  memoryMatchBestMoves: number | null;
  memoryMatchBestSeconds: number | null;
  bucketStatusOverrides: Record<string, boolean>;
  customBucketItems: BucketListItem[];
  preferences: {
    reducedMotionOverride: 'system' | 'reduce' | 'full';
    soundEnabled: boolean;
  };
}

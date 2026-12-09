export type StoryCategory =
  | 'Nusantara'
  | 'Fabel'
  | 'Dunia'
  | 'Pengantar Tidur';

export type StorySource =
  | 'Koleksi Harian'
  | 'Google Gemini AI'
  | 'Internet Live'
  | 'Google Sheets'
  | 'Feed Online';

export type ThemeMode = 'dark' | 'light';

export interface Story {
  id: string;
  title: string;
  category: StoryCategory;
  origin: string;
  ageGroup: string;
  readingMinutes: number;
  summary: string;
  paragraphs: string[];
  moral: string;
  source: StorySource;
  sourceUrl?: string;
  publishedDate: string; // YYYY-MM-DD
  isDailyPick?: boolean;
  gradient: [string, string];
  iconName: string;
}

export interface AppSettings {
  geminiApiKey: string;
  useGoogleSearchGrounding: boolean;
  googleSheetsUrl: string;
  customFeedUrl: string;
  autoDailySync: boolean;
  themeMode: ThemeMode;
  fontSize: number; // 15 - 24
  speechRate: number; // 0.75 - 1.25
  naturalVoice: boolean; // use Google Gemini TTS for human-like narration
  ttsVoice: string; // Gemini prebuilt voice id
  lastSyncDate: string | null; // YYYY-MM-DD
  lastSyncAt: string | null; // ISO timestamp
  lastSyncSummary: string | null;
  readStreak: number;
  lastReadDate: string | null;
}

export interface SyncResult {
  addedStories: Story[];
  sourcesChecked: string[];
  errors: string[];
  syncedAt: string;
  summary: string;
}

export type TabKey = 'home' | 'explore' | 'favorites' | 'settings';

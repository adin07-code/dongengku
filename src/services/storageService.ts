import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppSettings, Story } from '../types/story';

const KEYS = {
  STORIES: '@dongengku/synced_stories_v1',
  SETTINGS: '@dongengku/settings_v1',
  FAVORITES: '@dongengku/favorites_v1',
  HISTORY: '@dongengku/history_v1',
};

export const DEFAULT_SETTINGS: AppSettings = {
  geminiApiKey: '',
  useGoogleSearchGrounding: true,
  googleSheetsUrl: '',
  customFeedUrl: '',
  autoDailySync: true,
  themeMode: 'light',
  fontSize: 20,
  speechRate: 0.95,
  naturalVoice: true,
  ttsVoice: 'Sulafat',
  lastSyncDate: null,
  lastSyncAt: null,
  lastSyncSummary: null,
  readStreak: 1,
  lastReadDate: null,
};

export async function loadSyncedStories(): Promise<Story[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.STORIES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveSyncedStories(stories: Story[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.STORIES, JSON.stringify(stories));
  } catch (err) {
    console.warn('Gagal menyimpan cerita ke cache:', err);
  }
}

export async function loadSettings(): Promise<AppSettings> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.SETTINGS);
    if (!raw) return { ...DEFAULT_SETTINGS };
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  } catch (err) {
    console.warn('Gagal menyimpan pengaturan:', err);
  }
}

export async function loadFavorites(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.FAVORITES);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveFavorites(ids: string[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.FAVORITES, JSON.stringify(ids));
  } catch (err) {
    console.warn('Gagal menyimpan favorit:', err);
  }
}

export async function loadHistory(): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(KEYS.HISTORY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveHistory(ids: string[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEYS.HISTORY, JSON.stringify(ids.slice(0, 30)));
  } catch (err) {
    console.warn('Gagal menyimpan riwayat:', err);
  }
}

export async function clearSyncedCache(): Promise<void> {
  try {
    await AsyncStorage.removeItem(KEYS.STORIES);
  } catch (err) {
    console.warn('Gagal menghapus cache:', err);
  }
}

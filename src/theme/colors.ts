import { ThemeMode } from '../types/story';

export interface ThemePalette {
  mode: ThemeMode;
  bg: string;
  surface: string;
  surfaceElevated: string;
  surfaceHighlight: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentSoft: string;
  accentText: string;
  secondaryAccent: string;
  secondarySoft: string;
  success: string;
  successSoft: string;
  danger: string;
  dangerSoft: string;
  tabBarBg: string;
  readingHighlightBg: string;
  readingHighlightBorder: string;
  moralBg: string;
  moralBorder: string;
}

// Siang hari: cerah, hangat, penuh warna
export const LIGHT_THEME: ThemePalette = {
  mode: 'light',
  bg: '#FFF4D6',
  surface: '#FFFFFF',
  surfaceElevated: '#FFF9EA',
  surfaceHighlight: '#FFE8A8',
  border: '#FFD27A',
  textPrimary: '#3B2A5A',
  textSecondary: '#5E4B84',
  textMuted: '#8E7BB0',
  accent: '#FF7A2F',
  accentSoft: 'rgba(255, 122, 47, 0.15)',
  accentText: '#FFFFFF',
  secondaryAccent: '#8B5CF6',
  secondarySoft: 'rgba(139, 92, 246, 0.14)',
  success: '#12B886',
  successSoft: 'rgba(18, 184, 134, 0.16)',
  danger: '#F0476F',
  dangerSoft: 'rgba(240, 71, 111, 0.14)',
  tabBarBg: '#FFFFFF',
  readingHighlightBg: '#FFE27A',
  readingHighlightBorder: '#FF7A2F',
  moralBg: '#E9F9E4',
  moralBorder: '#7ED957',
};

// Malam hari: biru ungu lembut seperti langit bintang
export const DARK_THEME: ThemePalette = {
  mode: 'dark',
  bg: '#1D1B4B',
  surface: '#2B2870',
  surfaceElevated: '#37348F',
  surfaceHighlight: '#454197',
  border: '#5B57B8',
  textPrimary: '#FFF8E1',
  textSecondary: '#DAD6FF',
  textMuted: '#A9A4E6',
  accent: '#FFC933',
  accentSoft: 'rgba(255, 201, 51, 0.2)',
  accentText: '#2A1B5E',
  secondaryAccent: '#B79CFF',
  secondarySoft: 'rgba(183, 156, 255, 0.2)',
  success: '#4ADE9B',
  successSoft: 'rgba(74, 222, 155, 0.18)',
  danger: '#FF7A9C',
  dangerSoft: 'rgba(255, 122, 156, 0.2)',
  tabBarBg: '#26235F',
  readingHighlightBg: 'rgba(255, 201, 51, 0.25)',
  readingHighlightBorder: '#FFC933',
  moralBg: 'rgba(74, 222, 155, 0.14)',
  moralBorder: 'rgba(74, 222, 155, 0.5)',
};

export function getTheme(mode: ThemeMode): ThemePalette {
  return mode === 'dark' ? DARK_THEME : LIGHT_THEME;
}

// Warna-warni cerah untuk tiap kategori
export const CATEGORY_GRADIENTS: Record<string, [string, string]> = {
  Nusantara: ['#FF8A3D', '#FF5E8A'],
  Fabel: ['#2DD4A7', '#3BA7FF'],
  Dunia: ['#A66BFF', '#FF6FB5'],
  'Pengantar Tidur': ['#5B6CFF', '#9B6BFF'],
};

export function getStoryGradient(story: {
  category: string;
}): [string, string] {
  return CATEGORY_GRADIENTS[story.category] || ['#FF8A3D', '#FF5E8A'];
}

export const STORY_CATEGORIES = [
  'Semua',
  'Nusantara',
  'Fabel',
  'Dunia',
  'Pengantar Tidur',
] as const;

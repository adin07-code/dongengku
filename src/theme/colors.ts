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

export const DARK_THEME: ThemePalette = {
  mode: 'dark',
  bg: '#0B1120',
  surface: '#131C31',
  surfaceElevated: '#1A2540',
  surfaceHighlight: '#223052',
  border: '#253354',
  textPrimary: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#8B9BB8',
  accent: '#F59E0B',
  accentSoft: 'rgba(245, 158, 11, 0.16)',
  accentText: '#111827',
  secondaryAccent: '#818CF8',
  secondarySoft: 'rgba(129, 140, 248, 0.16)',
  success: '#34D399',
  successSoft: 'rgba(52, 211, 153, 0.15)',
  danger: '#FB7185',
  dangerSoft: 'rgba(251, 113, 133, 0.15)',
  tabBarBg: '#0F172A',
  readingHighlightBg: 'rgba(245, 158, 11, 0.15)',
  readingHighlightBorder: '#F59E0B',
  moralBg: 'rgba(129, 140, 248, 0.12)',
  moralBorder: 'rgba(129, 140, 248, 0.35)',
};

export const LIGHT_THEME: ThemePalette = {
  mode: 'light',
  bg: '#FFFBF2',
  surface: '#FFFFFF',
  surfaceElevated: '#FFF7E6',
  surfaceHighlight: '#FEF0D4',
  border: '#EADEC8',
  textPrimary: '#1E293B',
  textSecondary: '#475569',
  textMuted: '#7C8BA1',
  accent: '#D97706',
  accentSoft: 'rgba(217, 119, 6, 0.12)',
  accentText: '#FFFFFF',
  secondaryAccent: '#4F46E5',
  secondarySoft: 'rgba(79, 70, 229, 0.1)',
  success: '#059669',
  successSoft: 'rgba(5, 150, 105, 0.12)',
  danger: '#E11D48',
  dangerSoft: 'rgba(225, 29, 72, 0.1)',
  tabBarBg: '#FFFFFF',
  readingHighlightBg: 'rgba(245, 158, 11, 0.16)',
  readingHighlightBorder: '#D97706',
  moralBg: 'rgba(79, 70, 229, 0.07)',
  moralBorder: 'rgba(79, 70, 229, 0.25)',
};

export function getTheme(mode: ThemeMode): ThemePalette {
  return mode === 'dark' ? DARK_THEME : LIGHT_THEME;
}

export const CATEGORY_GRADIENTS: Record<string, [string, string]> = {
  Nusantara: ['#1E3A8A', '#7C3AED'],
  Fabel: ['#065F46', '#0D9488'],
  Dunia: ['#9A3412', '#DB2777'],
  'Pengantar Tidur': ['#1E1B4B', '#312E81'],
};

export const STORY_CATEGORIES = [
  'Semua',
  'Nusantara',
  'Fabel',
  'Dunia',
  'Pengantar Tidur',
] as const;

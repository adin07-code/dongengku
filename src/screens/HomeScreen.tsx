import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { Text } from '../components/Text';
import { AppSettings, Story } from '../types/story';
import { STORY_CATEGORIES, ThemePalette } from '../theme/colors';
import {
  formatIndonesianDate,
  formatRelativeTime,
  getIndonesianGreeting,
} from '../utils/dateUtils';
import { getCategoryEmoji } from '../utils/emoji';
import { CompactStoryCard, FeaturedStoryCard } from '../components/StoryCard';

interface HomeScreenProps {
  stories: Story[];
  featuredStory: Story;
  settings: AppSettings;
  theme: ThemePalette;
  favorites: string[];
  isSyncing: boolean;
  onOpenStory: (story: Story, autoPlay?: boolean) => void;
  onToggleFavorite: (storyId: string) => void;
  onSyncNow: () => void;
  onOpenGeminiCreator: () => void;
  onToggleTheme: () => void;
  onOpenSettings: () => void;
}

const GREETING_EMOJI: Record<string, string> = {
  sunny: '☀️',
  'partly-sunny': '⛅',
  moon: '🌙',
};

export const HomeScreen: React.FC<HomeScreenProps> = ({
  stories,
  featuredStory,
  settings,
  theme,
  favorites,
  isSyncing,
  onOpenStory,
  onToggleFavorite,
  onSyncNow,
  onOpenGeminiCreator,
  onToggleTheme,
  onOpenSettings,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const greeting = useMemo(() => getIndonesianGreeting(), []);

  const filteredStories = useMemo(() => {
    const others = stories.filter((s) => s.id !== featuredStory.id);
    if (selectedCategory === 'Semua') return others;
    return others.filter((s) => s.category === selectedCategory);
  }, [stories, featuredStory.id, selectedCategory]);

  const onlineCount = useMemo(
    () => stories.filter((s) => s.source !== 'Koleksi Harian').length,
    [stories]
  );

  const streak = Math.min(settings.readStreak, 7);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.bg }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header dengan maskot */}
      <View style={styles.headerRow}>
        <View style={[styles.mascot, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          <Text style={styles.mascotEmoji}>🦉</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.greetingTitle, { color: theme.textPrimary }]}>
            {GREETING_EMOJI[greeting.icon]} {greeting.greeting}, Teman Kecil!
          </Text>
          <Text style={[styles.dateText, { color: theme.textMuted }]}>
            {formatIndonesianDate()}
          </Text>
        </View>
        <TouchableOpacity
          onPress={onToggleTheme}
          style={[
            styles.themeBtn,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
          accessibilityLabel="Ganti Tema Siang atau Malam"
        >
          <Text style={styles.themeEmoji}>
            {theme.mode === 'dark' ? '☀️' : '🌙'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Bintang kebiasaan membaca */}
      <View
        style={[
          styles.streakCard,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.streakTitle, { color: theme.textPrimary }]}>
          Bintang Membacaku 🔥 {settings.readStreak} hari
        </Text>
        <View style={styles.starRow}>
          {Array.from({ length: 7 }).map((_, i) => (
            <Text
              key={i}
              style={[styles.star, { opacity: i < streak ? 1 : 0.28 }]}
            >
              ⭐
            </Text>
          ))}
        </View>
      </View>

      {/* Dongeng hari ini */}
      <FeaturedStoryCard
        story={featuredStory}
        theme={theme}
        isFavorite={favorites.includes(featuredStory.id)}
        onPressRead={() => onOpenStory(featuredStory, false)}
        onPressListen={() => onOpenStory(featuredStory, true)}
        onToggleFavorite={() => onToggleFavorite(featuredStory.id)}
      />

      {/* Aksi cepat */}
      <View style={styles.quickGrid}>
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={onOpenGeminiCreator}
          style={[styles.quickCard, { backgroundColor: '#E9DDFF', borderColor: '#B79CFF' }]}
        >
          <Text style={styles.quickEmoji}>🪄</Text>
          <Text style={[styles.quickTitle, { color: '#4B2A9A' }]}>
            Buat Dongeng Ajaib
          </Text>
          <Text style={[styles.quickSub, { color: '#6B4FB8' }]}>
            Dibuat oleh AI Gemini
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.88}
          onPress={onSyncNow}
          disabled={isSyncing}
          style={[styles.quickCard, { backgroundColor: '#D7F6E8', borderColor: '#5FD6A1' }]}
        >
          {isSyncing ? (
            <ActivityIndicator size="large" color="#12B886" style={{ marginVertical: 6 }} />
          ) : (
            <Text style={styles.quickEmoji}>🎈</Text>
          )}
          <Text style={[styles.quickTitle, { color: '#0B6B4C' }]}>
            {isSyncing ? 'Mencari cerita...' : 'Cari Cerita Baru'}
          </Text>
          <Text style={[styles.quickSub, { color: '#1B8A66' }]} numberOfLines={1}>
            {settings.lastSyncAt
              ? `${onlineCount} baru • ${formatRelativeTime(settings.lastSyncAt)}`
              : 'Dari internet'}
          </Text>
        </TouchableOpacity>
      </View>

      {!settings.geminiApiKey && !settings.googleSheetsUrl && (
        <TouchableOpacity
          onPress={onOpenSettings}
          activeOpacity={0.85}
          style={[
            styles.tipBanner,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <Text style={styles.tipEmoji}>👨‍👩‍👧</Text>
          <Text style={[styles.tipText, { color: theme.textSecondary }]}>
            Untuk Ayah & Bunda: hubungkan Google agar dongeng AI terbuat otomatis.
          </Text>
          <Text style={styles.tipEmoji}>👉</Text>
        </TouchableOpacity>
      )}

      {/* Rak buku */}
      <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
        📚 Rak Buku Dongeng ({stories.length})
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryScroll}
      >
        {STORY_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <TouchableOpacity
              key={cat}
              onPress={() => setSelectedCategory(cat)}
              style={[
                styles.catPill,
                {
                  backgroundColor: active ? theme.accent : theme.surface,
                  borderColor: active ? theme.accent : theme.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.catPillText,
                  { color: active ? theme.accentText : theme.textSecondary },
                ]}
              >
                {getCategoryEmoji(cat)} {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.listWrap}>
        {filteredStories.length === 0 ? (
          <View
            style={[
              styles.emptyCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              Belum ada dongeng "{selectedCategory}". Yuk cari cerita baru!
            </Text>
          </View>
        ) : (
          filteredStories.map((story) => (
            <CompactStoryCard
              key={story.id}
              story={story}
              theme={theme}
              isFavorite={favorites.includes(story.id)}
              onPress={() => onOpenStory(story, false)}
              onToggleFavorite={() => onToggleFavorite(story.id)}
            />
          ))
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 16, paddingBottom: 28 },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 14,
  },
  mascot: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mascotEmoji: { fontSize: 32 },
  greetingTitle: { fontSize: 21, fontWeight: '700', lineHeight: 27 },
  dateText: { fontSize: 13, marginTop: 2, fontWeight: '500' },
  themeBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  themeEmoji: { fontSize: 22 },
  streakCard: {
    borderRadius: 24,
    borderWidth: 3,
    padding: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  streakTitle: { fontSize: 15, fontWeight: '700', marginBottom: 6 },
  starRow: { flexDirection: 'row', gap: 6 },
  star: { fontSize: 24 },
  quickGrid: { flexDirection: 'row', gap: 12, marginTop: 18, marginBottom: 14 },
  quickCard: {
    flex: 1,
    padding: 14,
    borderRadius: 26,
    borderWidth: 3,
    borderBottomWidth: 6,
    alignItems: 'center',
  },
  quickEmoji: { fontSize: 38, marginBottom: 4 },
  quickTitle: { fontSize: 15, fontWeight: '700', textAlign: 'center' },
  quickSub: { fontSize: 12, marginTop: 2, textAlign: 'center', fontWeight: '500' },
  tipBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 20,
    borderWidth: 2.5,
    marginBottom: 16,
  },
  tipEmoji: { fontSize: 22 },
  tipText: { flex: 1, fontSize: 13, lineHeight: 18, fontWeight: '500' },
  sectionTitle: { fontSize: 20, fontWeight: '700', marginBottom: 10, marginTop: 4 },
  categoryScroll: { gap: 8, paddingBottom: 14 },
  catPill: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 999,
    borderWidth: 2.5,
  },
  catPillText: { fontSize: 14, fontWeight: '700' },
  listWrap: { marginTop: 2 },
  emptyCard: {
    padding: 24,
    borderRadius: 24,
    borderWidth: 2.5,
    alignItems: 'center',
    gap: 8,
  },
  emptyEmoji: { fontSize: 40 },
  emptyText: { fontSize: 14, textAlign: 'center', lineHeight: 21 },
});

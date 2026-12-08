import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppSettings, Story } from '../types/story';
import { STORY_CATEGORIES, ThemePalette } from '../theme/colors';
import {
  formatIndonesianDate,
  formatRelativeTime,
  getIndonesianGreeting,
} from '../utils/dateUtils';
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

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.bg }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Header */}
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <View style={styles.greetingLine}>
            <Ionicons name={greeting.icon} size={18} color={theme.accent} />
            <Text style={[styles.greetingTitle, { color: theme.textPrimary }]}>
              {greeting.greeting}
            </Text>
          </View>
          <Text style={[styles.dateText, { color: theme.textMuted }]}>
            {formatIndonesianDate()}
          </Text>
        </View>

        <View style={styles.headerActions}>
          <View
            style={[
              styles.streakBadge,
              { backgroundColor: theme.accentSoft, borderColor: theme.accent },
            ]}
          >
            <Ionicons name="flame" size={14} color={theme.accent} />
            <Text style={[styles.streakText, { color: theme.accent }]}>
              {settings.readStreak} Hr
            </Text>
          </View>

          <TouchableOpacity
            onPress={onToggleTheme}
            style={[
              styles.themeBtn,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
              },
            ]}
            accessibilityLabel="Ganti Tema Siang atau Malam"
          >
            <Ionicons
              name={theme.mode === 'dark' ? 'sunny-outline' : 'moon-outline'}
              size={18}
              color={theme.accent}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Live Google & Internet Daily Sync Bar */}
      <View
        style={[
          styles.syncBanner,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        <View style={styles.syncLeft}>
          <View
            style={[
              styles.syncDotWrap,
              { backgroundColor: theme.successSoft },
            ]}
          >
            <Ionicons name="wifi" size={16} color={theme.success} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.syncTitle, { color: theme.textPrimary }]}>
              Update Harian Internet & Google
            </Text>
            <Text
              style={[styles.syncSub, { color: theme.textMuted }]}
              numberOfLines={1}
            >
              {isSyncing
                ? 'Mengambil dongeng baru dari internet...'
                : settings.lastSyncAt
                  ? `${onlineCount} cerita online • ${formatRelativeTime(settings.lastSyncAt)}`
                  : 'Terhubung ke Internet & Google Gemini'}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={onSyncNow}
          disabled={isSyncing}
          style={[
            styles.syncBtn,
            { backgroundColor: theme.accentSoft, borderColor: theme.accent },
          ]}
        >
          {isSyncing ? (
            <ActivityIndicator size="small" color={theme.accent} />
          ) : (
            <>
              <Ionicons name="refresh" size={14} color={theme.accent} />
              <Text style={[styles.syncBtnText, { color: theme.accent }]}>
                Perbarui
              </Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      {/* Hero Daily Story Card */}
      <FeaturedStoryCard
        story={featuredStory}
        theme={theme}
        isFavorite={favorites.includes(featuredStory.id)}
        onPressRead={() => onOpenStory(featuredStory, false)}
        onPressListen={() => onOpenStory(featuredStory, true)}
        onToggleFavorite={() => onToggleFavorite(featuredStory.id)}
      />

      {/* Quick Actions: Google Gemini AI + Internet Live Fetch */}
      <View style={styles.quickGrid}>
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={onOpenGeminiCreator}
          style={[
            styles.quickCard,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
            },
          ]}
        >
          <View
            style={[
              styles.quickIcon,
              { backgroundColor: theme.secondarySoft },
            ]}
          >
            <Ionicons name="sparkles" size={20} color={theme.secondaryAccent} />
          </View>
          <Text style={[styles.quickTitle, { color: theme.textPrimary }]}>
            Buat Dongeng AI
          </Text>
          <Text style={[styles.quickSub, { color: theme.textMuted }]}>
            Google Gemini & Search
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.88}
          onPress={onSyncNow}
          disabled={isSyncing}
          style={[
            styles.quickCard,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
            },
          ]}
        >
          <View
            style={[styles.quickIcon, { backgroundColor: theme.successSoft }]}
          >
            <Ionicons name="cloud-download" size={20} color={theme.success} />
          </View>
          <Text style={[styles.quickTitle, { color: theme.textPrimary }]}>
            Cerita Baru Online
          </Text>
          <Text style={[styles.quickSub, { color: theme.textMuted }]}>
            Ambil dari Internet
          </Text>
        </TouchableOpacity>
      </View>

      {/* Google Connection Status Hint if not configured yet */}
      {!settings.geminiApiKey && !settings.googleSheetsUrl && (
        <TouchableOpacity
          onPress={onOpenSettings}
          activeOpacity={0.85}
          style={[
            styles.tipBanner,
            {
              backgroundColor: theme.secondarySoft,
              borderColor: theme.moralBorder,
            },
          ]}
        >
          <Ionicons
            name="logo-google"
            size={18}
            color={theme.secondaryAccent}
          />
          <Text style={[styles.tipText, { color: theme.textSecondary }]}>
            Ingin cerita AI otomatis atau sinkronisasi Google Sheets? Ketuk
            untuk menghubungkan akun Google API Anda.
          </Text>
          <Ionicons
            name="chevron-forward"
            size={16}
            color={theme.secondaryAccent}
          />
        </TouchableOpacity>
      )}

      {/* Category Filter */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
          Perpustakaan Dongeng ({stories.length})
        </Text>
      </View>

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
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Story List */}
      <View style={styles.listWrap}>
        {filteredStories.length === 0 ? (
          <View
            style={[
              styles.emptyCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <Ionicons name="book-outline" size={30} color={theme.textMuted} />
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              Belum ada dongeng lain di kategori "{selectedCategory}". Coba ambil
              cerita baru dari internet!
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
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 28,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  greetingLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  greetingTitle: {
    fontSize: 21,
    fontWeight: '800',
  },
  dateText: {
    fontSize: 12.5,
    marginTop: 3,
    fontWeight: '500',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  streakText: {
    fontSize: 12,
    fontWeight: '800',
  },
  themeBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  syncBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
    gap: 10,
  },
  syncLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  syncDotWrap: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  syncTitle: {
    fontSize: 13,
    fontWeight: '700',
  },
  syncSub: {
    fontSize: 11.5,
    marginTop: 1,
  },
  syncBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 11,
    borderWidth: 1,
    minWidth: 88,
    justifyContent: 'center',
  },
  syncBtnText: {
    fontSize: 12,
    fontWeight: '800',
  },
  quickGrid: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
    marginBottom: 14,
  },
  quickCard: {
    flex: 1,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1,
  },
  quickIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  quickTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 2,
  },
  quickSub: {
    fontSize: 11.5,
  },
  tipBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 16,
  },
  tipText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
  },
  categoryScroll: {
    gap: 8,
    paddingBottom: 14,
  },
  catPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  catPillText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  listWrap: {
    marginTop: 2,
  },
  emptyCard: {
    padding: 24,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    gap: 10,
  },
  emptyText: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
  },
});

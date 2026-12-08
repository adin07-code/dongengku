import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Text } from '../components/Text';
import { Ionicons } from '@expo/vector-icons';
import { Story } from '../types/story';
import { ThemePalette } from '../theme/colors';
import { CompactStoryCard } from '../components/StoryCard';

interface ExploreScreenProps {
  stories: Story[];
  theme: ThemePalette;
  favorites: string[];
  isSearchingInternet: boolean;
  internetError: string | null;
  onOpenStory: (story: Story, autoPlay?: boolean) => void;
  onToggleFavorite: (storyId: string) => void;
  onSearchInternetStory: (keyword: string) => void;
  onOpenGeminiCreator: () => void;
}

const TRENDING_FOLKLORE = [
  'Bawang Merah dan Bawang Putih',
  'Malin Kundang',
  'Sangkuriang',
  'Roro Jonggrang',
  'Lutung Kasarung',
  'Cindelaras',
  'Putri Mandalika',
  'Pinokio',
];

const SOURCE_FILTERS = [
  'Semua',
  'Dari Internet',
  'Nusantara',
  'Fabel',
  'Dunia',
  'Pengantar Tidur',
] as const;

export const ExploreScreen: React.FC<ExploreScreenProps> = ({
  stories,
  theme,
  favorites,
  isSearchingInternet,
  internetError,
  onOpenStory,
  onToggleFavorite,
  onSearchInternetStory,
  onOpenGeminiCreator,
}) => {
  const [internetQuery, setInternetQuery] = useState('');
  const [localQuery, setLocalQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>('Semua');

  const filteredStories = useMemo(() => {
    return stories.filter((story) => {
      if (activeFilter === 'Dari Internet') {
        if (story.source === 'Koleksi Harian') return false;
      } else if (activeFilter !== 'Semua') {
        if (story.category !== activeFilter) return false;
      }

      if (localQuery.trim()) {
        const q = localQuery.toLowerCase();
        return (
          story.title.toLowerCase().includes(q) ||
          story.summary.toLowerCase().includes(q) ||
          story.origin.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [stories, activeFilter, localQuery]);

  const handleSubmitInternet = () => {
    if (!internetQuery.trim()) return;
    onSearchInternetStory(internetQuery.trim());
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.bg }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.screenTitle, { color: theme.textPrimary }]}>
        🧭 Jelajah Cerita Baru
      </Text>
      <Text style={[styles.screenSub, { color: theme.textMuted }]}>
        Cari dongeng seru dari seluruh dunia, langsung dari internet! 🌍
      </Text>

      {/* Live Internet Story Importer Box */}
      <View
        style={[
          styles.internetBox,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        <View style={styles.internetHeader}>
          <View
            style={[
              styles.globeBadge,
              { backgroundColor: theme.secondarySoft },
            ]}
          >
            <Ionicons name="globe" size={18} color={theme.secondaryAccent} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.boxTitle, { color: theme.textPrimary }]}>
              Ambil Dongeng Baru dari Internet
            </Text>
            <Text style={[styles.boxSub, { color: theme.textMuted }]}>
              Terhubung langsung ke ensiklopedia cerita rakyat online
            </Text>
          </View>
        </View>

        <View style={styles.searchRow}>
          <TextInput
            value={internetQuery}
            onChangeText={setInternetQuery}
            onSubmitEditing={handleSubmitInternet}
            placeholder="Cari kisah, mis: Malin Kundang"
            placeholderTextColor={theme.textMuted}
            style={[
              styles.internetInput,
              {
                backgroundColor: theme.surfaceElevated,
                borderColor: theme.border,
                color: theme.textPrimary,
              },
            ]}
          />
          <TouchableOpacity
            onPress={handleSubmitInternet}
            disabled={isSearchingInternet || !internetQuery.trim()}
            style={[
              styles.fetchBtn,
              {
                backgroundColor: theme.accent,
                opacity: !internetQuery.trim() && !isSearchingInternet ? 0.55 : 1,
              },
            ]}
          >
            {isSearchingInternet ? (
              <ActivityIndicator size="small" color={theme.accentText} />
            ) : (
              <Ionicons name="download-outline" size={19} color={theme.accentText} />
            )}
          </TouchableOpacity>
        </View>

        {internetError && (
          <View
            style={[styles.errBox, { backgroundColor: theme.dangerSoft }]}
          >
            <Ionicons name="alert-circle" size={16} color={theme.danger} />
            <Text style={[styles.errText, { color: theme.danger }]}>
              {internetError}
            </Text>
          </View>
        )}

        <Text style={[styles.trendingLabel, { color: theme.textSecondary }]}>
          Populer di Internet (Ketuk untuk langsung unduh & baca):
        </Text>
        <View style={styles.trendingWrap}>
          {TRENDING_FOLKLORE.map((topic) => (
            <TouchableOpacity
              key={topic}
              disabled={isSearchingInternet}
              onPress={() => {
                setInternetQuery(topic);
                onSearchInternetStory(topic);
              }}
              style={[
                styles.trendingChip,
                {
                  backgroundColor: theme.surfaceElevated,
                  borderColor: theme.border,
                },
              ]}
            >
              <Ionicons
                name="cloud-download-outline"
                size={12}
                color={theme.accent}
              />
              <Text
                style={[styles.trendingChipText, { color: theme.textPrimary }]}
              >
                {topic}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          onPress={onOpenGeminiCreator}
          style={[
            styles.geminiStrip,
            {
              backgroundColor: theme.secondarySoft,
              borderColor: theme.moralBorder,
            },
          ]}
        >
          <Ionicons name="sparkles" size={17} color={theme.secondaryAccent} />
          <Text
            style={[styles.geminiStripText, { color: theme.textPrimary }]}
          >
            Atau buat dongeng orisinal baru dengan Google Gemini AI
          </Text>
          <Ionicons
            name="arrow-forward"
            size={16}
            color={theme.secondaryAccent}
          />
        </TouchableOpacity>
      </View>

      {/* Local Library Filter */}
      <Text style={[styles.sectionTitle, { color: theme.textPrimary }]}>
        Semua Koleksi Tersimpan ({filteredStories.length})
      </Text>

      <View
        style={[
          styles.localSearchBar,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        <Ionicons name="search" size={17} color={theme.textMuted} />
        <TextInput
          value={localQuery}
          onChangeText={setLocalQuery}
          placeholder="Filter judul atau daerah di koleksi..."
          placeholderTextColor={theme.textMuted}
          style={[styles.localSearchInput, { color: theme.textPrimary }]}
        />
        {localQuery.length > 0 && (
          <TouchableOpacity onPress={() => setLocalQuery('')}>
            <Ionicons name="close-circle" size={18} color={theme.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterScroll}
      >
        {SOURCE_FILTERS.map((f) => {
          const active = activeFilter === f;
          return (
            <TouchableOpacity
              key={f}
              onPress={() => setActiveFilter(f)}
              style={[
                styles.filterPill,
                {
                  backgroundColor: active ? theme.accent : theme.surface,
                  borderColor: active ? theme.accent : theme.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  { color: active ? theme.accentText : theme.textSecondary },
                ]}
              >
                {f}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {filteredStories.length === 0 ? (
        <View
          style={[
            styles.emptyBox,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <Ionicons name="search-outline" size={32} color={theme.textMuted} />
          <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
            Tidak ada dongeng yang cocok. Coba unduh dongeng baru lewat kotak
            pencarian internet di atas!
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
  screenTitle: {
    fontSize: 22,
    fontWeight: '800',
  },
  screenSub: {
    fontSize: 13,
    marginTop: 4,
    marginBottom: 16,
  },
  internetBox: {
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    marginBottom: 20,
  },
  internetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  globeBadge: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boxTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  boxSub: {
    fontSize: 11.5,
    marginTop: 1,
  },
  searchRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  internetInput: {
    flex: 1,
    height: 48,
    borderRadius: 16,
    borderWidth: 2,
    paddingHorizontal: 12,
    fontSize: 14,
    fontFamily: 'Fredoka_500Medium',
  },
  fetchBtn: {
    width: 48,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },
  errText: {
    fontSize: 12,
    flex: 1,
  },
  trendingLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 8,
  },
  trendingWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginBottom: 12,
  },
  trendingChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  trendingChipText: {
    fontSize: 11.5,
    fontWeight: '600',
  },
  geminiStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 11,
    borderRadius: 12,
    borderWidth: 1,
  },
  geminiStripText: {
    flex: 1,
    fontSize: 12,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    marginBottom: 10,
  },
  localSearchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  localSearchInput: {
    flex: 1,
    fontSize: 13.5,
  },
  filterScroll: {
    gap: 8,
    paddingBottom: 14,
  },
  filterPill: {
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 12,
    fontWeight: '700',
  },
  emptyBox: {
    padding: 26,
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

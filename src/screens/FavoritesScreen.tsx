import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { Text } from '../components/Text';
import { Ionicons } from '@expo/vector-icons';
import { Story } from '../types/story';
import { ThemePalette } from '../theme/colors';
import { CompactStoryCard } from '../components/StoryCard';

interface FavoritesScreenProps {
  stories: Story[];
  favorites: string[];
  history: string[];
  theme: ThemePalette;
  onOpenStory: (story: Story, autoPlay?: boolean) => void;
  onToggleFavorite: (storyId: string) => void;
}

export const FavoritesScreen: React.FC<FavoritesScreenProps> = ({
  stories,
  favorites,
  history,
  theme,
  onOpenStory,
  onToggleFavorite,
}) => {
  const [segment, setSegment] = useState<'favorites' | 'history'>('favorites');

  const storyMap = useMemo(() => {
    const map = new Map<string, Story>();
    stories.forEach((s) => map.set(s.id, s));
    return map;
  }, [stories]);

  const favoriteStories = useMemo(
    () =>
      favorites
        .map((id) => storyMap.get(id))
        .filter((s): s is Story => Boolean(s)),
    [favorites, storyMap]
  );

  const historyStories = useMemo(
    () =>
      history
        .map((id) => storyMap.get(id))
        .filter((s): s is Story => Boolean(s)),
    [history, storyMap]
  );

  const displayed = segment === 'favorites' ? favoriteStories : historyStories;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.bg }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.title, { color: theme.textPrimary }]}>
        💖 Dongeng Kesukaanku
      </Text>
      <Text style={[styles.subtitle, { color: theme.textMuted }]}>
        Tersimpan otomatis di perangkat agar bisa dibaca ulang tanpa internet
      </Text>

      <View
        style={[
          styles.offlineBadge,
          { backgroundColor: theme.successSoft, borderColor: theme.success },
        ]}
      >
        <Ionicons name="checkmark-circle" size={16} color={theme.success} />
        <Text style={[styles.offlineText, { color: theme.success }]}>
          Mode Offline Aktif — {stories.length} dongeng siap dibaca kapan saja
        </Text>
      </View>

      {/* Segment Switch */}
      <View
        style={[
          styles.segmentWrap,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        <TouchableOpacity
          onPress={() => setSegment('favorites')}
          style={[
            styles.segmentBtn,
            segment === 'favorites' && { backgroundColor: theme.accent },
          ]}
        >
          <Ionicons
            name="heart"
            size={15}
            color={
              segment === 'favorites' ? theme.accentText : theme.textSecondary
            }
          />
          <Text
            style={[
              styles.segmentText,
              {
                color:
                  segment === 'favorites'
                    ? theme.accentText
                    : theme.textSecondary,
              },
            ]}
          >
            Favorit ({favoriteStories.length})
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setSegment('history')}
          style={[
            styles.segmentBtn,
            segment === 'history' && { backgroundColor: theme.accent },
          ]}
        >
          <Ionicons
            name="time"
            size={15}
            color={
              segment === 'history' ? theme.accentText : theme.textSecondary
            }
          />
          <Text
            style={[
              styles.segmentText,
              {
                color:
                  segment === 'history'
                    ? theme.accentText
                    : theme.textSecondary,
              },
            ]}
          >
            Riwayat ({historyStories.length})
          </Text>
        </TouchableOpacity>
      </View>

      {displayed.length === 0 ? (
        <View
          style={[
            styles.emptyCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <Ionicons
            name={segment === 'favorites' ? 'heart-outline' : 'time-outline'}
            size={36}
            color={theme.textMuted}
          />
          <Text style={[styles.emptyTitle, { color: theme.textPrimary }]}>
            {segment === 'favorites'
              ? 'Belum Ada Dongeng Favorit'
              : 'Belum Ada Riwayat Bacaan'}
          </Text>
          <Text style={[styles.emptySub, { color: theme.textSecondary }]}>
            {segment === 'favorites'
              ? 'Ketuk ikon hati pada dongeng kesukaan anak agar mudah ditemukan lagi sebelum tidur.'
              : 'Dongeng yang baru saja Anda baca atau dengarkan akan otomatis muncul di sini.'}
          </Text>
        </View>
      ) : (
        displayed.map((story) => (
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
  title: {
    fontSize: 22,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 13,
    marginTop: 4,
    marginBottom: 14,
  },
  offlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 16,
  },
  offlineText: {
    fontSize: 12,
    fontWeight: '700',
    flex: 1,
  },
  segmentWrap: {
    flexDirection: 'row',
    padding: 4,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 16,
  },
  segmentBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: 10,
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '700',
  },
  emptyCard: {
    padding: 28,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    gap: 8,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginTop: 4,
  },
  emptySub: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
  },
});

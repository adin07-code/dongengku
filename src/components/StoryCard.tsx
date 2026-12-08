import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from './Text';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Story } from '../types/story';
import { getStoryGradient, ThemePalette } from '../theme/colors';
import { getStoryEmoji } from '../utils/emoji';

interface FeaturedStoryCardProps {
  story: Story;
  theme: ThemePalette;
  isFavorite: boolean;
  onPressRead: () => void;
  onPressListen: () => void;
  onToggleFavorite: () => void;
}

export const FeaturedStoryCard: React.FC<FeaturedStoryCardProps> = ({
  story,
  isFavorite,
  onPressRead,
  onPressListen,
  onToggleFavorite,
}) => {
  const isOnline = story.source !== 'Koleksi Harian';
  return (
    <TouchableOpacity
      activeOpacity={0.93}
      onPress={onPressRead}
      style={styles.featuredWrapper}
    >
      <LinearGradient
        colors={getStoryGradient(story)}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.featuredGradient}
      >
        {/* Dekorasi gelembung lucu */}
        <View style={styles.bubbleA} />
        <View style={styles.bubbleB} />
        <View style={styles.bubbleC} />
        <Text style={styles.sparkleA}>✨</Text>
        <Text style={styles.sparkleB}>⭐</Text>

        <View style={styles.featuredTopRow}>
          <View style={styles.dailyBadge}>
            <Text style={styles.dailyBadgeText}>🎁 Dongeng Hari Ini</Text>
          </View>
          <TouchableOpacity
            onPress={onToggleFavorite}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            style={styles.favCircleBtn}
          >
            <Text style={styles.favEmoji}>{isFavorite ? '💖' : '🤍'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.emojiStage}>
          <Text style={styles.heroEmoji}>{getStoryEmoji(story)}</Text>
        </View>

        <Text style={styles.featuredTitle} numberOfLines={2}>
          {story.title}
        </Text>
        <Text style={styles.featuredSummary} numberOfLines={2}>
          {story.summary}
        </Text>

        <View style={styles.metaRow}>
          <View style={styles.metaChip}>
            <Text style={styles.metaText}>⏱️ {story.readingMinutes} menit</Text>
          </View>
          <View style={styles.metaChip}>
            <Text style={styles.metaText}>🧒 {story.ageGroup}</Text>
          </View>
          {isOnline && (
            <View style={styles.metaChip}>
              <Text style={styles.metaText}>🌐 Baru dari internet</Text>
            </View>
          )}
        </View>

        <View style={styles.ctaRow}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={onPressListen}
            style={styles.listenCtaBtn}
          >
            <Text style={styles.listenCtaText}>🔊 Dengarkan</Text>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={onPressRead}
            style={styles.readCtaBtn}
          >
            <Text style={styles.readCtaText}>📖 Baca</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

interface CompactStoryCardProps {
  story: Story;
  theme: ThemePalette;
  isFavorite: boolean;
  onPress: () => void;
  onToggleFavorite: () => void;
}

export const CompactStoryCard: React.FC<CompactStoryCardProps> = ({
  story,
  theme,
  isFavorite,
  onPress,
  onToggleFavorite,
}) => {
  const isOnline = story.source !== 'Koleksi Harian';
  const [c1] = getStoryGradient(story);

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={onPress}
      style={[
        styles.compactCard,
        {
          backgroundColor: theme.surface,
          borderColor: c1,
        },
      ]}
    >
      <LinearGradient
        colors={getStoryGradient(story)}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.compactArtwork}
      >
        <Text style={styles.compactEmoji}>{getStoryEmoji(story)}</Text>
      </LinearGradient>

      <View style={styles.compactContent}>
        <View style={styles.compactTopRow}>
          <View style={styles.compactTags}>
            <View style={[styles.categoryPill, { backgroundColor: c1 }]}>
              <Text style={styles.categoryPillText}>{story.category}</Text>
            </View>
            {isOnline && (
              <View
                style={[
                  styles.onlinePill,
                  { backgroundColor: theme.secondarySoft },
                ]}
              >
                <Text
                  style={[
                    styles.onlinePillText,
                    { color: theme.secondaryAccent },
                  ]}
                  numberOfLines={1}
                >
                  🌐 Baru
                </Text>
              </View>
            )}
          </View>
          <TouchableOpacity
            onPress={onToggleFavorite}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={styles.compactFav}>{isFavorite ? '💖' : '🤍'}</Text>
          </TouchableOpacity>
        </View>

        <Text
          style={[styles.compactTitle, { color: theme.textPrimary }]}
          numberOfLines={2}
        >
          {story.title}
        </Text>

        <View style={styles.compactFooter}>
          <Text style={[styles.compactMeta, { color: theme.textMuted }]}>
            ⏱️ {story.readingMinutes} menit
          </Text>
          <View style={[styles.listenMini, { backgroundColor: theme.accentSoft }]}>
            <Ionicons name="volume-high" size={13} color={theme.accent} />
            <Text style={[styles.listenMiniText, { color: theme.accent }]}>
              Dengarkan
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  featuredWrapper: {
    borderRadius: 32,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 14,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.85)',
  },
  featuredGradient: {
    padding: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  bubbleA: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(255,255,255,0.22)',
  },
  bubbleB: {
    position: 'absolute',
    bottom: 60,
    left: -40,
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  bubbleC: {
    position: 'absolute',
    bottom: -30,
    right: 40,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  sparkleA: { position: 'absolute', top: 70, left: 22, fontSize: 20 },
  sparkleB: { position: 'absolute', top: 100, right: 26, fontSize: 22 },
  featuredTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dailyBadge: {
    backgroundColor: '#FFF3B0',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: '#FFC933',
  },
  dailyBadgeText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#7A4A00',
  },
  favCircleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favEmoji: { fontSize: 22 },
  emojiStage: {
    alignSelf: 'center',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.88)',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 12,
    borderWidth: 4,
    borderColor: '#FFFFFF',
  },
  heroEmoji: { fontSize: 66 },
  featuredTitle: {
    fontSize: 25,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 32,
    textAlign: 'center',
    marginBottom: 6,
    textShadowColor: 'rgba(0,0,0,0.25)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  featuredSummary: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.95)',
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 12,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 16,
  },
  metaChip: {
    backgroundColor: 'rgba(255,255,255,0.28)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  metaText: { fontSize: 12.5, color: '#FFFFFF', fontWeight: '600' },
  ctaRow: { flexDirection: 'row', gap: 10 },
  listenCtaBtn: {
    flex: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFE14D',
    paddingVertical: 14,
    borderRadius: 22,
    borderBottomWidth: 5,
    borderBottomColor: '#E0A800',
  },
  listenCtaText: { fontSize: 16, fontWeight: '700', color: '#5A3A00' },
  readCtaBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 14,
    borderRadius: 22,
    borderBottomWidth: 5,
    borderBottomColor: '#D8D2F2',
  },
  readCtaText: { fontSize: 16, fontWeight: '700', color: '#5B3FB0' },
  compactCard: {
    flexDirection: 'row',
    borderRadius: 26,
    padding: 12,
    borderWidth: 2.5,
    borderBottomWidth: 5,
    gap: 12,
    marginBottom: 14,
  },
  compactArtwork: {
    width: 84,
    height: 94,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactEmoji: { fontSize: 44 },
  compactContent: { flex: 1, justifyContent: 'space-between' },
  compactTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  compactTags: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 1,
    paddingRight: 8,
  },
  categoryPill: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  categoryPillText: { fontSize: 11.5, fontWeight: '700', color: '#FFFFFF' },
  onlinePill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  onlinePillText: { fontSize: 11, fontWeight: '700' },
  compactFav: { fontSize: 21 },
  compactTitle: {
    fontSize: 17,
    fontWeight: '700',
    lineHeight: 22,
    marginBottom: 6,
  },
  compactFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  compactMeta: { fontSize: 12.5, fontWeight: '600' },
  listenMini: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  listenMiniText: { fontSize: 12, fontWeight: '700' },
});

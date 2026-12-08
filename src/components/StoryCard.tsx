import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Story } from '../types/story';
import { ThemePalette } from '../theme/colors';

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
  return (
    <TouchableOpacity
      activeOpacity={0.92}
      onPress={onPressRead}
      style={styles.featuredWrapper}
    >
      <LinearGradient
        colors={story.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.featuredGradient}
      >
        {/* Subtle decorative background orbs */}
        <View style={styles.orbTopRight} />
        <View style={styles.orbBottomLeft} />

        <View style={styles.featuredTopRow}>
          <View style={styles.badgeRow}>
            <View style={styles.dailyBadge}>
              <Ionicons name="sparkles" size={12} color="#111827" />
              <Text style={styles.dailyBadgeText}>DONGENG HARI INI</Text>
            </View>
            <View style={styles.sourceBadge}>
              <Ionicons
                name={
                  story.source === 'Google Gemini AI'
                    ? 'sparkles-outline'
                    : story.source === 'Internet Live'
                      ? 'globe-outline'
                      : story.source === 'Google Sheets'
                        ? 'cloud-done-outline'
                        : 'book-outline'
                }
                size={12}
                color="#F8FAFC"
              />
              <Text style={styles.sourceBadgeText}>{story.source}</Text>
            </View>
          </View>

          <TouchableOpacity
            onPress={onToggleFavorite}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            style={styles.favCircleBtn}
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={20}
              color={isFavorite ? '#FB7185' : '#FFFFFF'}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.featuredCenter}>
          <View style={styles.heroIconWrap}>
            <Ionicons
              name={(story.iconName as any) || 'book'}
              size={30}
              color="#FDE68A"
            />
          </View>
          <Text style={styles.featuredTitle} numberOfLines={2}>
            {story.title}
          </Text>
          <Text style={styles.featuredSummary} numberOfLines={3}>
            {story.summary}
          </Text>
        </View>

        <View style={styles.metaRow}>
          <View style={styles.metaChip}>
            <Ionicons name="bookmark-outline" size={13} color="#E2E8F0" />
            <Text style={styles.metaText}>{story.category}</Text>
          </View>
          <View style={styles.metaChip}>
            <Ionicons name="time-outline" size={13} color="#E2E8F0" />
            <Text style={styles.metaText}>{story.readingMinutes} mnt</Text>
          </View>
          <View style={styles.metaChip}>
            <Ionicons name="happy-outline" size={13} color="#E2E8F0" />
            <Text style={styles.metaText}>{story.ageGroup}</Text>
          </View>
        </View>

        <View style={styles.ctaRow}>
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={onPressListen}
            style={styles.listenCtaBtn}
          >
            <Ionicons name="volume-high" size={18} color="#111827" />
            <Text style={styles.listenCtaText}>Dengarkan</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.85}
            onPress={onPressRead}
            style={styles.readCtaBtn}
          >
            <Ionicons name="book-outline" size={18} color="#FFFFFF" />
            <Text style={styles.readCtaText}>Baca Cerita</Text>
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

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={onPress}
      style={[
        styles.compactCard,
        {
          backgroundColor: theme.surface,
          borderColor: theme.border,
        },
      ]}
    >
      <LinearGradient
        colors={story.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.compactArtwork}
      >
        <Ionicons
          name={(story.iconName as any) || 'book'}
          size={26}
          color="#FEF3C7"
        />
        {isOnline && (
          <View style={styles.onlineMiniDot}>
            <Ionicons name="globe" size={10} color="#111827" />
          </View>
        )}
      </LinearGradient>

      <View style={styles.compactContent}>
        <View style={styles.compactTopRow}>
          <View style={styles.compactTags}>
            <View
              style={[
                styles.categoryPill,
                { backgroundColor: theme.accentSoft },
              ]}
            >
              <Text style={[styles.categoryPillText, { color: theme.accent }]}>
                {story.category}
              </Text>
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
                  {story.source}
                </Text>
              </View>
            )}
          </View>

          <TouchableOpacity
            onPress={onToggleFavorite}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={19}
              color={isFavorite ? theme.danger : theme.textMuted}
            />
          </TouchableOpacity>
        </View>

        <Text
          style={[styles.compactTitle, { color: theme.textPrimary }]}
          numberOfLines={1}
        >
          {story.title}
        </Text>
        <Text
          style={[styles.compactSummary, { color: theme.textSecondary }]}
          numberOfLines={2}
        >
          {story.summary}
        </Text>

        <View style={styles.compactFooter}>
          <Text style={[styles.compactMeta, { color: theme.textMuted }]}>
            {story.origin} • {story.readingMinutes} mnt
          </Text>
          <View style={styles.audioReadyBadge}>
            <Ionicons name="volume-medium" size={13} color={theme.accent} />
            <Text style={[styles.audioReadyText, { color: theme.accent }]}>
              Audio
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  featuredWrapper: {
    borderRadius: 24,
    overflow: 'hidden',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
  },
  featuredGradient: {
    padding: 20,
    position: 'relative',
    overflow: 'hidden',
  },
  orbTopRight: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  orbBottomLeft: {
    position: 'absolute',
    bottom: -55,
    left: -30,
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: 'rgba(253, 224, 71, 0.08)',
  },
  featuredTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    flex: 1,
    paddingRight: 8,
  },
  dailyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FDE68A',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  dailyBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#111827',
    letterSpacing: 0.5,
  },
  sourceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(15, 23, 42, 0.42)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
  },
  sourceBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  favCircleBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(15, 23, 42, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredCenter: {
    marginBottom: 14,
  },
  heroIconWrap: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  featuredTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    lineHeight: 29,
    marginBottom: 8,
  },
  featuredSummary: {
    fontSize: 14,
    color: 'rgba(241, 245, 249, 0.9)',
    lineHeight: 21,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 16,
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: '#E2E8F0',
    fontWeight: '500',
  },
  ctaRow: {
    flexDirection: 'row',
    gap: 10,
  },
  listenCtaBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#FBBF24',
    paddingVertical: 12,
    borderRadius: 14,
  },
  listenCtaText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#111827',
  },
  readCtaBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: 'rgba(15, 23, 42, 0.38)',
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  readCtaText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  compactCard: {
    flexDirection: 'row',
    borderRadius: 18,
    padding: 12,
    borderWidth: 1,
    gap: 12,
    marginBottom: 12,
  },
  compactArtwork: {
    width: 72,
    height: 92,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  onlineMiniDot: {
    position: 'absolute',
    bottom: 6,
    right: 6,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#FDE68A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactContent: {
    flex: 1,
    justifyContent: 'space-between',
  },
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
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  categoryPillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  onlinePill: {
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 8,
    maxWidth: 115,
  },
  onlinePillText: {
    fontSize: 10,
    fontWeight: '700',
  },
  compactTitle: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 3,
  },
  compactSummary: {
    fontSize: 12.5,
    lineHeight: 18,
    marginBottom: 6,
  },
  compactFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  compactMeta: {
    fontSize: 11.5,
    fontWeight: '500',
  },
  audioReadyBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  audioReadyText: {
    fontSize: 11,
    fontWeight: '700',
  },
});

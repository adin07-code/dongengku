import React, { useEffect, useState } from 'react';
import {
  Linking,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { Text } from '../components/Text';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Story } from '../types/story';
import { getStoryGradient, ThemePalette } from '../theme/colors';
import { getStoryEmoji } from '../utils/emoji';
import { useStoryNarration, NarrationOptions } from '../hooks/useStoryNarration';
import { formatIndonesianDate } from '../utils/dateUtils';

interface StoryReaderScreenProps {
  story: Story;
  theme: ThemePalette;
  fontSize: number;
  defaultSpeechRate: number;
  isFavorite: boolean;
  autoPlayAudio: boolean;
  onBack: () => void;
  onToggleFavorite: () => void;
  onChangeFontSize: (delta: number) => void;
  onToggleTheme: () => void;
  onChangeDefaultRate: (rate: number) => void;
  onFinishReading: () => void;
  narrationOptions?: NarrationOptions;
}

const SPEED_OPTIONS = [
  { label: '0.75x', value: 0.75 },
  { label: '0.9x', value: 0.9 },
  { label: '1.0x', value: 1.0 },
  { label: '1.15x', value: 1.15 },
];

function formatCountdown(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const StoryReaderScreen: React.FC<StoryReaderScreenProps> = ({
  story,
  theme,
  fontSize,
  defaultSpeechRate,
  isFavorite,
  autoPlayAudio,
  onBack,
  onToggleFavorite,
  onChangeFontSize,
  onToggleTheme,
  onChangeDefaultRate,
  onFinishReading,
  narrationOptions,
}) => {
  const [markedDone, setMarkedDone] = useState(false);

  const narration = useStoryNarration(story, defaultSpeechRate, narrationOptions);

  useEffect(() => {
    setMarkedDone(false);
  }, [story.id]);

  useEffect(() => {
    if (autoPlayAudio) {
      const t = setTimeout(() => {
        narration.playFromParagraph(0);
      }, 350);
      return () => clearTimeout(t);
    }
  }, [autoPlayAudio, story.id]);

  const handleBack = () => {
    narration.stop();
    onBack();
  };

  const handleSelectRate = (val: number) => {
    narration.changeRate(val);
    onChangeDefaultRate(val);
  };

  const totalSections = story.paragraphs.length;
  const activeStepLabel = narration.isLoadingAudio
    ? '✨ Menyiapkan suara pendongeng...'
    : narration.activeParagraphIndex === -1
      ? narration.engine === 'gemini'
        ? '🎙️ Suara natural siap! Ketuk Putar'
        : 'Ketuk tombol Putar atau sentuh paragraf mana saja'
      : narration.activeParagraphIndex >= totalSections
        ? 'Membacakan Pesan Moral...'
        : `Membacakan paragraf ${narration.activeParagraphIndex + 1} dari ${totalSections}`;

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {/* Top Toolbar */}
      <View
        style={[
          styles.topBar,
          { backgroundColor: theme.surface, borderBottomColor: theme.border },
        ]}
      >
        <TouchableOpacity
          onPress={handleBack}
          style={[
            styles.iconCircle,
            { backgroundColor: theme.surfaceElevated },
          ]}
          accessibilityLabel="Kembali"
        >
          <Ionicons name="arrow-back" size={20} color={theme.textPrimary} />
        </TouchableOpacity>

        <View style={styles.topActions}>
          <TouchableOpacity
            onPress={() => onChangeFontSize(-1)}
            style={[
              styles.fontBtn,
              {
                backgroundColor: theme.surfaceElevated,
                borderColor: theme.border,
              },
            ]}
          >
            <Text style={[styles.fontBtnText, { color: theme.textPrimary }]}>
              A-
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => onChangeFontSize(1)}
            style={[
              styles.fontBtn,
              {
                backgroundColor: theme.surfaceElevated,
                borderColor: theme.border,
              },
            ]}
          >
            <Text style={[styles.fontBtnText, { color: theme.textPrimary }]}>
              A+
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onToggleTheme}
            style={[
              styles.iconCircle,
              { backgroundColor: theme.surfaceElevated },
            ]}
            accessibilityLabel="Ubah Tema"
          >
            <Ionicons
              name={theme.mode === 'dark' ? 'sunny-outline' : 'moon-outline'}
              size={19}
              color={theme.accent}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onToggleFavorite}
            style={[
              styles.iconCircle,
              { backgroundColor: theme.surfaceElevated },
            ]}
            accessibilityLabel="Favorit"
          >
            <Ionicons
              name={isFavorite ? 'heart' : 'heart-outline'}
              size={20}
              color={isFavorite ? theme.danger : theme.textPrimary}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Storybook Cover Header */}
        <LinearGradient
          colors={getStoryGradient(story)}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.coverCard}
        >
          <View style={styles.coverBadges}>
            <View style={styles.coverBadge}>
              <Text style={styles.coverBadgeText}>{story.category}</Text>
            </View>
            <View style={styles.coverBadge}>
              <Ionicons name="globe-outline" size={12} color="#F8FAFC" />
              <Text style={styles.coverBadgeText}>{story.source}</Text>
            </View>
          </View>

          <View style={styles.coverIconWrap}>
            <Text style={styles.coverEmoji}>{getStoryEmoji(story)}</Text>
          </View>

          <Text style={styles.coverTitle}>{story.title}</Text>
          <Text style={styles.coverMeta}>
            {story.origin} • {story.ageGroup} • {story.readingMinutes} menit baca
          </Text>
          <Text style={styles.coverDate}>
            Diperbarui {formatIndonesianDate(story.publishedDate)}
          </Text>
        </LinearGradient>

        {/* Audio Narration Player Studio */}
        <View
          style={[
            styles.playerCard,
            {
              backgroundColor: theme.surface,
              borderColor: narration.isPlaying ? theme.accent : theme.border,
            },
          ]}
        >
          <View style={styles.playerHeader}>
            <View style={styles.playerTitleGroup}>
              <View
                style={[
                  styles.soundWaveBadge,
                  { backgroundColor: theme.accentSoft },
                ]}
              >
                <Ionicons name="volume-high" size={18} color={theme.accent} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.playerTitle, { color: theme.textPrimary }]}>
                  Dengarkan Dongeng 🎧
                </Text>
                <Text
                  style={[styles.playerStatus, { color: theme.textSecondary }]}
                  numberOfLines={1}
                >
                  {activeStepLabel}
                </Text>
              </View>
            </View>

            <TouchableOpacity
              onPress={narration.cycleSleepTimer}
              style={[
                styles.timerPill,
                {
                  backgroundColor:
                    narration.sleepTimerMinutes > 0
                      ? theme.secondarySoft
                      : theme.surfaceElevated,
                  borderColor:
                    narration.sleepTimerMinutes > 0
                      ? theme.secondaryAccent
                      : theme.border,
                },
              ]}
            >
              <Ionicons
                name="moon-outline"
                size={13}
                color={
                  narration.sleepTimerMinutes > 0
                    ? theme.secondaryAccent
                    : theme.textMuted
                }
              />
              <Text
                style={[
                  styles.timerText,
                  {
                    color:
                      narration.sleepTimerMinutes > 0
                        ? theme.secondaryAccent
                        : theme.textSecondary,
                  },
                ]}
              >
                {narration.remainingSleepSeconds > 0
                  ? formatCountdown(narration.remainingSleepSeconds)
                  : narration.sleepTimerMinutes > 0
                    ? `${narration.sleepTimerMinutes}m`
                    : 'Timer'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Controls */}
          <View style={styles.controlsRow}>
            <TouchableOpacity
              onPress={narration.prevParagraph}
              style={[
                styles.controlBtnSmall,
                { backgroundColor: theme.surfaceElevated },
              ]}
              accessibilityLabel="Paragraf sebelumnya"
            >
              <Ionicons
                name="play-skip-back"
                size={18}
                color={theme.textPrimary}
              />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={narration.togglePlayPause}
              style={[styles.playBigBtn, { backgroundColor: theme.accent }]}
              accessibilityLabel={narration.isPlaying ? 'Jeda' : 'Putar'}
            >
              <Ionicons
                name={narration.isPlaying ? 'pause' : 'play'}
                size={22}
                color={theme.accentText}
              />
              <Text style={[styles.playBigText, { color: theme.accentText }]}>
                {narration.isLoadingAudio
                  ? 'Sebentar ya...'
                  : narration.isPlaying
                    ? 'Jeda'
                    : narration.isPaused
                      ? 'Lanjutkan'
                      : 'Bacakan untukku!'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={narration.nextParagraph}
              style={[
                styles.controlBtnSmall,
                { backgroundColor: theme.surfaceElevated },
              ]}
              accessibilityLabel="Paragraf berikutnya"
            >
              <Ionicons
                name="play-skip-forward"
                size={18}
                color={theme.textPrimary}
              />
            </TouchableOpacity>

            {(narration.isPlaying || narration.isPaused) && (
              <TouchableOpacity
                onPress={narration.stop}
                style={[
                  styles.controlBtnSmall,
                  { backgroundColor: theme.dangerSoft },
                ]}
                accessibilityLabel="Berhenti"
              >
                <Ionicons name="stop" size={18} color={theme.danger} />
              </TouchableOpacity>
            )}
          </View>

          <Text style={[styles.engineLabel, { color: theme.textMuted }]}>
            {narration.engine === 'gemini'
              ? '🎙️ Suara: pendongeng natural (Google Gemini)'
              : '🔈 Suara: bawaan perangkat — aktifkan suara natural di Pojok Orang Tua'}
          </Text>

          {/* Speed Selector */}
          <View style={styles.speedRow}>
            <Text style={[styles.speedLabel, { color: theme.textMuted }]}>
              Kecepatan suara:
            </Text>
            <View style={styles.speedPills}>
              {SPEED_OPTIONS.map((opt) => {
                const active = Math.abs(narration.rate - opt.value) < 0.03;
                return (
                  <TouchableOpacity
                    key={opt.label}
                    onPress={() => handleSelectRate(opt.value)}
                    style={[
                      styles.speedPill,
                      {
                        backgroundColor: active
                          ? theme.accentSoft
                          : theme.surfaceElevated,
                        borderColor: active ? theme.accent : theme.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.speedPillText,
                        { color: active ? theme.accent : theme.textSecondary },
                      ]}
                    >
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>

        {/* Story Paragraphs */}
        <View style={styles.storyBody}>
          {story.paragraphs.map((paragraph, idx) => {
            const isSpeakingThis = narration.activeParagraphIndex === idx;
            return (
              <TouchableOpacity
                key={`${story.id}-p-${idx}`}
                activeOpacity={0.85}
                onPress={() => narration.playFromParagraph(idx)}
                style={[
                  styles.paragraphBox,
                  isSpeakingThis && {
                    backgroundColor: theme.readingHighlightBg,
                    borderLeftColor: theme.readingHighlightBorder,
                    borderLeftWidth: 4,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.paragraphText,
                    {
                      color: theme.textPrimary,
                      fontSize,
                      lineHeight: Math.round(fontSize * 1.65),
                    },
                  ]}
                >
                  {paragraph}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Moral Card */}
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => narration.playFromParagraph(story.paragraphs.length)}
          style={[
            styles.moralCard,
            {
              backgroundColor:
                narration.activeParagraphIndex === story.paragraphs.length
                  ? theme.readingHighlightBg
                  : theme.moralBg,
              borderColor:
                narration.activeParagraphIndex === story.paragraphs.length
                  ? theme.readingHighlightBorder
                  : theme.moralBorder,
            },
          ]}
        >
          <View style={styles.moralHeader}>
            <Ionicons name="bulb" size={20} color={theme.accent} />
            <Text style={[styles.moralLabel, { color: theme.accent }]}>
              Pesan Moral Hari Ini
            </Text>
          </View>
          <Text
            style={[
              styles.moralText,
              { color: theme.textPrimary, fontSize: Math.max(15, fontSize - 1) },
            ]}
          >
            "{story.moral}"
          </Text>
        </TouchableOpacity>

        {/* Source attribution if from web */}
        {story.sourceUrl && (
          <TouchableOpacity
            onPress={() => Linking.openURL(story.sourceUrl!)}
            style={[
              styles.sourceLinkBox,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <Ionicons
              name="open-outline"
              size={16}
              color={theme.secondaryAccent}
            />
            <Text
              style={[
                styles.sourceLinkText,
                { color: theme.secondaryAccent },
              ]}
              numberOfLines={1}
            >
              Sumber Internet: {story.sourceUrl}
            </Text>
          </TouchableOpacity>
        )}

        {/* Finish Reading Button */}
        <TouchableOpacity
          activeOpacity={0.88}
          onPress={() => {
            if (!markedDone) {
              setMarkedDone(true);
              onFinishReading();
            }
          }}
          style={[
            styles.finishBtn,
            {
              backgroundColor: markedDone ? theme.successSoft : theme.accent,
              borderColor: markedDone ? theme.success : theme.accent,
            },
          ]}
        >
          <Ionicons
            name={markedDone ? 'checkmark-circle' : 'ribbon-outline'}
            size={20}
            color={markedDone ? theme.success : theme.accentText}
          />
          <Text
            style={[
              styles.finishBtnText,
              { color: markedDone ? theme.success : theme.accentText },
            ]}
          >
            {markedDone
              ? 'Hebat! Kamu dapat bintang ⭐'
              : 'Selesai! Ambil bintang ⭐'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fontBtn: {
    paddingHorizontal: 10,
    height: 36,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fontBtnText: {
    fontSize: 13,
    fontWeight: '800',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 42,
  },
  coverCard: {
    borderRadius: 32,
    padding: 22,
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.85)',
  },
  coverBadges: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  coverBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(15, 23, 42, 0.36)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  coverBadgeText: {
    color: '#F8FAFC',
    fontSize: 11,
    fontWeight: '700',
  },
  coverIconWrap: {
    width: 108,
    height: 108,
    borderRadius: 54,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    backgroundColor: 'rgba(255, 255, 255, 0.88)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  coverEmoji: {
    fontSize: 60,
  },
  coverTitle: {
    fontSize: 27,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    lineHeight: 30,
    marginBottom: 8,
  },
  coverMeta: {
    fontSize: 13,
    color: 'rgba(241, 245, 249, 0.92)',
    fontWeight: '600',
    textAlign: 'center',
  },
  coverDate: {
    fontSize: 11.5,
    color: 'rgba(226, 232, 240, 0.78)',
    marginTop: 4,
  },
  playerCard: {
    borderRadius: 26,
    padding: 15,
    borderWidth: 3,
    marginBottom: 18,
  },
  playerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 12,
  },
  playerTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  soundWaveBadge: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playerTitle: {
    fontSize: 14,
    fontWeight: '800',
  },
  playerStatus: {
    fontSize: 11.5,
    marginTop: 1,
  },
  timerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  timerText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  controlBtnSmall: {
    width: 42,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playBigBtn: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  playBigText: {
    fontSize: 14,
    fontWeight: '800',
  },
  engineLabel: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 10,
  },
  speedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  speedLabel: {
    fontSize: 11.5,
    fontWeight: '600',
  },
  speedPills: {
    flexDirection: 'row',
    gap: 6,
  },
  speedPill: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
  },
  speedPillText: {
    fontSize: 11.5,
    fontWeight: '700',
  },
  storyBody: {
    gap: 8,
    marginBottom: 20,
  },
  paragraphBox: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  paragraphText: {
    fontWeight: '400',
    letterSpacing: 0.15,
  },
  moralCard: {
    borderRadius: 26,
    padding: 18,
    borderWidth: 3,
    marginBottom: 16,
  },
  moralHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  moralLabel: {
    fontSize: 13.5,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  moralText: {
    fontStyle: 'italic',
    lineHeight: 24,
    fontWeight: '500',
  },
  sourceLinkBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 16,
  },
  sourceLinkText: {
    fontSize: 12,
    fontWeight: '600',
    flex: 1,
  },
  finishBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 17,
    borderRadius: 28,
    borderWidth: 3,
    borderBottomWidth: 6,
  },
  finishBtnText: {
    fontSize: 17,
    fontWeight: '700',
  },
});

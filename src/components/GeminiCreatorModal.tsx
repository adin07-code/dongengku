import React, { useState } from 'react';
import {
  ActivityIndicator,
  Modal,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Text } from './Text';
import { Ionicons } from '@expo/vector-icons';
import { StoryCategory } from '../types/story';
import { ThemePalette } from '../theme/colors';

interface GeminiCreatorModalProps {
  visible: boolean;
  theme: ThemePalette;
  hasGeminiKey: boolean;
  useGrounding: boolean;
  isLoading: boolean;
  errorMessage: string | null;
  onClose: () => void;
  onGenerateWithGemini: (topic: string, category: StoryCategory) => void;
  onFetchInternetFallback: () => void;
  onGoToSettings: () => void;
}

const PROMPT_IDEAS = [
  'Kancil dan Lentera Bulan',
  'Naga Kecil yang Suka Membaca',
  'Petualangan Burung Cenderawasih',
  'Anak Nelayan dan Lumba-Lumba Emas',
  'Kelinci yang Belajar Berbagi',
  'Istana Awan Pengantar Tidur',
];

const CATEGORIES: StoryCategory[] = [
  'Pengantar Tidur',
  'Nusantara',
  'Fabel',
  'Dunia',
];

export const GeminiCreatorModal: React.FC<GeminiCreatorModalProps> = ({
  visible,
  theme,
  hasGeminiKey,
  useGrounding,
  isLoading,
  errorMessage,
  onClose,
  onGenerateWithGemini,
  onFetchInternetFallback,
  onGoToSettings,
}) => {
  const [topic, setTopic] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<StoryCategory>('Pengantar Tidur');

  const handleGenerate = () => {
    onGenerateWithGemini(topic.trim(), selectedCategory);
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <View
          style={[
            styles.sheet,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <View style={styles.header}>
            <View style={styles.titleRow}>
              <View
                style={[
                  styles.iconBox,
                  { backgroundColor: theme.secondarySoft },
                ]}
              >
                <Ionicons
                  name="sparkles"
                  size={20}
                  color={theme.secondaryAccent}
                />
              </View>
              <View>
                <Text style={[styles.title, { color: theme.textPrimary }]}>
                  Buat Dongeng Baru
                </Text>
                <Text style={[styles.subtitle, { color: theme.textMuted }]}>
                  Google Gemini AI {useGrounding ? '+ Google Search' : ''}
                </Text>
              </View>
            </View>
            <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
              <Ionicons name="close" size={22} color={theme.textSecondary} />
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            {!hasGeminiKey && (
              <View
                style={[
                  styles.noticeBox,
                  {
                    backgroundColor: theme.accentSoft,
                    borderColor: theme.accent,
                  },
                ]}
              >
                <Ionicons
                  name="key-outline"
                  size={20}
                  color={theme.accent}
                  style={{ marginTop: 2 }}
                />
                <View style={{ flex: 1 }}>
                  <Text
                    style={[styles.noticeTitle, { color: theme.textPrimary }]}
                  >
                    Hubungkan Google Gemini API Key
                  </Text>
                  <Text
                    style={[styles.noticeText, { color: theme.textSecondary }]}
                  >
                    Untuk membuat dongeng baru sesuai imajinasi tiap hari dengan
                    AI Google, masukkan Gemini API Key gratis di menu Koneksi &
                    Pengaturan. Atau langsung ambil dongeng terbaru dari internet
                    di bawah!
                  </Text>
                  <View style={styles.noticeActions}>
                    <TouchableOpacity
                      onPress={() => {
                        onClose();
                        onGoToSettings();
                      }}
                      style={[
                        styles.noticePrimaryBtn,
                        { backgroundColor: theme.accent },
                      ]}
                    >
                      <Text
                        style={[
                          styles.noticePrimaryBtnText,
                          { color: theme.accentText },
                        ]}
                      >
                        Atur API Key
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={onFetchInternetFallback}
                      disabled={isLoading}
                      style={[
                        styles.noticeSecondaryBtn,
                        { borderColor: theme.border },
                      ]}
                    >
                      <Text
                        style={[
                          styles.noticeSecondaryBtnText,
                          { color: theme.textPrimary },
                        ]}
                      >
                        Ambil dari Internet
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )}

            <Text style={[styles.label, { color: theme.textPrimary }]}>
              Ide atau Tokoh Dongeng (Opsional)
            </Text>
            <TextInput
              value={topic}
              onChangeText={setTopic}
              placeholder="Contoh: Kucing kecil yang berani naik perahu bintang..."
              placeholderTextColor={theme.textMuted}
              multiline
              style={[
                styles.input,
                {
                  backgroundColor: theme.surfaceElevated,
                  borderColor: theme.border,
                  color: theme.textPrimary,
                },
              ]}
            />

            <Text style={[styles.label, { color: theme.textPrimary }]}>
              Inspirasi Cepat
            </Text>
            <View style={styles.chipsWrap}>
              {PROMPT_IDEAS.map((idea) => (
                <TouchableOpacity
                  key={idea}
                  onPress={() => setTopic(idea)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor:
                        topic === idea
                          ? theme.accentSoft
                          : theme.surfaceElevated,
                      borderColor:
                        topic === idea ? theme.accent : theme.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      {
                        color:
                          topic === idea ? theme.accent : theme.textSecondary,
                      },
                    ]}
                  >
                    {idea}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={[styles.label, { color: theme.textPrimary }]}>
              Kategori Cerita
            </Text>
            <View style={styles.chipsWrap}>
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setSelectedCategory(cat)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor:
                        selectedCategory === cat
                          ? theme.secondarySoft
                          : theme.surfaceElevated,
                      borderColor:
                        selectedCategory === cat
                          ? theme.secondaryAccent
                          : theme.border,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      {
                        color:
                          selectedCategory === cat
                            ? theme.secondaryAccent
                            : theme.textSecondary,
                      },
                    ]}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {errorMessage && (
              <View
                style={[
                  styles.errorBox,
                  { backgroundColor: theme.dangerSoft },
                ]}
              >
                <Ionicons
                  name="alert-circle"
                  size={18}
                  color={theme.danger}
                />
                <Text style={[styles.errorText, { color: theme.danger }]}>
                  {errorMessage}
                </Text>
              </View>
            )}

            <TouchableOpacity
              activeOpacity={0.88}
              disabled={isLoading || !hasGeminiKey}
              onPress={handleGenerate}
              style={[
                styles.submitBtn,
                {
                  backgroundColor: hasGeminiKey
                    ? theme.accent
                    : theme.surfaceHighlight,
                  opacity: isLoading ? 0.75 : 1,
                },
              ]}
            >
              {isLoading ? (
                <>
                  <ActivityIndicator
                    size="small"
                    color={hasGeminiKey ? theme.accentText : theme.textMuted}
                  />
                  <Text
                    style={[
                      styles.submitBtnText,
                      {
                        color: hasGeminiKey
                          ? theme.accentText
                          : theme.textMuted,
                      },
                    ]}
                  >
                    Sedang Merangkai Dongeng...
                  </Text>
                </>
              ) : (
                <>
                  <Ionicons
                    name="sparkles"
                    size={18}
                    color={hasGeminiKey ? theme.accentText : theme.textMuted}
                  />
                  <Text
                    style={[
                      styles.submitBtnText,
                      {
                        color: hasGeminiKey
                          ? theme.accentText
                          : theme.textMuted,
                      },
                    ]}
                  >
                    Buat Dongeng dengan Google Gemini
                  </Text>
                </>
              )}
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(2, 6, 23, 0.72)',
    justifyContent: 'flex-end',
  },
  sheet: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 20,
    maxHeight: '88%',
    borderTopWidth: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBox: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  closeBtn: {
    padding: 6,
  },
  noticeBox: {
    flexDirection: 'row',
    gap: 10,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    marginBottom: 16,
  },
  noticeTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    marginBottom: 4,
  },
  noticeText: {
    fontSize: 12.5,
    lineHeight: 18,
    marginBottom: 10,
  },
  noticeActions: {
    flexDirection: 'row',
    gap: 8,
  },
  noticePrimaryBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  noticePrimaryBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },
  noticeSecondaryBtn: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  noticeSecondaryBtnText: {
    fontSize: 12,
    fontWeight: '600',
  },
  label: {
    fontSize: 13.5,
    fontWeight: '700',
    marginBottom: 8,
    marginTop: 4,
  },
  input: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    fontSize: 14,
    minHeight: 74,
    textAlignVertical: 'top',
    marginBottom: 14,
  },
  chipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 12,
    borderRadius: 12,
    marginBottom: 14,
  },
  errorText: {
    fontSize: 12.5,
    flex: 1,
    lineHeight: 18,
  },
  submitBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 15,
    borderRadius: 16,
    marginTop: 6,
    marginBottom: 10,
  },
  submitBtnText: {
    fontSize: 14.5,
    fontWeight: '800',
  },
});

import React, { useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  ScrollView,
  StyleSheet,
  Switch,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Text } from '../components/Text';
import { Ionicons } from '@expo/vector-icons';
import { AppSettings } from '../types/story';
import { ThemePalette } from '../theme/colors';
import { formatRelativeTime } from '../utils/dateUtils';
import { STORYTELLER_VOICES } from '../services/ttsService';

interface SettingsScreenProps {
  settings: AppSettings;
  theme: ThemePalette;
  onlineStoryCount: number;
  isSyncing: boolean;
  onUpdateSettings: (partial: Partial<AppSettings>) => void;
  onSyncAllNow: () => void;
  onTestGeminiNow: () => void;
  onTestSheetsNow: () => void;
  onResetCache: () => void;
  onPreviewVoice: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  settings,
  theme,
  onlineStoryCount,
  isSyncing,
  onUpdateSettings,
  onSyncAllNow,
  onTestGeminiNow,
  onTestSheetsNow,
  onResetCache,
  onPreviewVoice,
}) => {
  const [showKey, setShowKey] = useState(false);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.bg }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.screenTitle, { color: theme.textPrimary }]}>
        👨‍👩‍👧 Pojok Orang Tua
      </Text>
      <Text style={[styles.screenSub, { color: theme.textMuted }]}>
        Atur sumber cerita baru harian dari Google Gemini, Google Sheets, dan
        Internet
      </Text>

      {/* Section 1: Auto Daily Sync */}
      <View
        style={[
          styles.card,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        <View style={styles.cardHeader}>
          <View
            style={[styles.cardIcon, { backgroundColor: theme.successSoft }]}
          >
            <Ionicons name="sync" size={18} color={theme.success} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>
              Pembaruan Otomatis Harian
            </Text>
            <Text style={[styles.cardSub, { color: theme.textMuted }]}>
              Terakhir sinkron: {formatRelativeTime(settings.lastSyncAt)}
            </Text>
          </View>
        </View>

        <View style={styles.switchRow}>
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Text style={[styles.rowTitle, { color: theme.textPrimary }]}>
              Otomatis Ambil Dongeng Baru Tiap Hari
            </Text>
            <Text style={[styles.rowSub, { color: theme.textMuted }]}>
              Saat berganti tanggal baru, aplikasi otomatis mengunduh dongeng
              baru dari Google & Internet.
            </Text>
          </View>
          <Switch
            value={settings.autoDailySync}
            onValueChange={(val) => onUpdateSettings({ autoDailySync: val })}
            trackColor={{ false: theme.border, true: theme.accent }}
            thumbColor="#FFFFFF"
          />
        </View>

        {settings.lastSyncSummary && (
          <View
            style={[
              styles.statusPill,
              { backgroundColor: theme.surfaceElevated },
            ]}
          >
            <Ionicons
              name="information-circle-outline"
              size={15}
              color={theme.accent}
            />
            <Text
              style={[styles.statusPillText, { color: theme.textSecondary }]}
            >
              {settings.lastSyncSummary}
            </Text>
          </View>
        )}

        <TouchableOpacity
          onPress={onSyncAllNow}
          disabled={isSyncing}
          style={[styles.primaryBtn, { backgroundColor: theme.accent }]}
        >
          {isSyncing ? (
            <ActivityIndicator size="small" color={theme.accentText} />
          ) : (
            <Ionicons
              name="cloud-download"
              size={18}
              color={theme.accentText}
            />
          )}
          <Text style={[styles.primaryBtnText, { color: theme.accentText }]}>
            {isSyncing
              ? 'Menyinkronkan...'
              : 'Sinkronkan Semua Sumber Sekarang'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Section 2: Google Gemini AI */}
      <View
        style={[
          styles.card,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        <View style={styles.cardHeader}>
          <View
            style={[styles.cardIcon, { backgroundColor: theme.secondarySoft }]}
          >
            <Ionicons name="sparkles" size={18} color={theme.secondaryAccent} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>
              Google Gemini AI + Search
            </Text>
            <Text style={[styles.cardSub, { color: theme.textMuted }]}>
              Membuat dongeng baru yang unik tiap hari otomatis
            </Text>
          </View>
        </View>

        <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>
          Google Gemini API Key
        </Text>
        <View style={styles.inputRow}>
          <TextInput
            value={settings.geminiApiKey}
            onChangeText={(text) =>
              onUpdateSettings({ geminiApiKey: text.trim() })
            }
            placeholder="Tempel AIzaSy... di sini"
            placeholderTextColor={theme.textMuted}
            secureTextEntry={!showKey}
            autoCapitalize="none"
            autoCorrect={false}
            style={[
              styles.input,
              {
                backgroundColor: theme.surfaceElevated,
                borderColor: theme.border,
                color: theme.textPrimary,
                flex: 1,
              },
            ]}
          />
          <TouchableOpacity
            onPress={() => setShowKey((prev) => !prev)}
            style={[
              styles.eyeBtn,
              {
                backgroundColor: theme.surfaceElevated,
                borderColor: theme.border,
              },
            ]}
          >
            <Ionicons
              name={showKey ? 'eye-off-outline' : 'eye-outline'}
              size={18}
              color={theme.textSecondary}
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => Linking.openURL('https://aistudio.google.com/apikey')}
          style={styles.helpLinkRow}
        >
          <Ionicons
            name="open-outline"
            size={14}
            color={theme.secondaryAccent}
          />
          <Text
            style={[styles.helpLinkText, { color: theme.secondaryAccent }]}
          >
            Dapatkan Gemini API Key gratis di Google AI Studio
          </Text>
        </TouchableOpacity>

        <View style={[styles.switchRow, { marginTop: 10 }]}>
          <View style={{ flex: 1, paddingRight: 12 }}>
            <Text style={[styles.rowTitle, { color: theme.textPrimary }]}>
              Aktifkan Google Search Grounding
            </Text>
            <Text style={[styles.rowSub, { color: theme.textMuted }]}>
              Izinkan Gemini mencari inspirasi kisah Nusantara & dunia terbaru
              dari Google Search.
            </Text>
          </View>
          <Switch
            value={settings.useGoogleSearchGrounding}
            onValueChange={(val) =>
              onUpdateSettings({ useGoogleSearchGrounding: val })
            }
            trackColor={{ false: theme.border, true: theme.secondaryAccent }}
            thumbColor="#FFFFFF"
          />
        </View>

        <TouchableOpacity
          onPress={onTestGeminiNow}
          disabled={isSyncing || !settings.geminiApiKey.trim()}
          style={[
            styles.secondaryBtn,
            {
              borderColor: theme.secondaryAccent,
              backgroundColor: theme.secondarySoft,
              opacity: !settings.geminiApiKey.trim() ? 0.5 : 1,
            },
          ]}
        >
          <Ionicons name="sparkles-outline" size={16} color={theme.secondaryAccent} />
          <Text
            style={[styles.secondaryBtnText, { color: theme.secondaryAccent }]}
          >
            Uji Koneksi & Buat 1 Dongeng Baru
          </Text>
        </TouchableOpacity>
      </View>

      {/* Section 3: Google Sheets & Custom Feed */}
      <View
        style={[
          styles.card,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        <View style={styles.cardHeader}>
          <View style={[styles.cardIcon, { backgroundColor: theme.accentSoft }]}>
            <Ionicons name="grid-outline" size={18} color={theme.accent} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>
              Google Sheets & Feed Internet
            </Text>
            <Text style={[styles.cardSub, { color: theme.textMuted }]}>
              Kelola daftar dongeng harian Anda sendiri di Google Sheets
            </Text>
          </View>
        </View>

        <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>
          Link Google Sheets (Publik / Publish CSV)
        </Text>
        <TextInput
          value={settings.googleSheetsUrl}
          onChangeText={(text) =>
            onUpdateSettings({ googleSheetsUrl: text.trim() })
          }
          placeholder="https://docs.google.com/spreadsheets/d/..."
          placeholderTextColor={theme.textMuted}
          autoCapitalize="none"
          autoCorrect={false}
          style={[
            styles.input,
            {
              backgroundColor: theme.surfaceElevated,
              borderColor: theme.border,
              color: theme.textPrimary,
              marginBottom: 8,
            },
          ]}
        />
        <Text style={[styles.hintText, { color: theme.textMuted }]}>
          Format kolom baris 1: judul, kategori, asal, usia, ringkasan, isi,
          pesan_moral (pisahkan paragraf di kolom isi dengan || atau baris
          kosong).
        </Text>

        <Text
          style={[
            styles.fieldLabel,
            { color: theme.textSecondary, marginTop: 12 },
          ]}
        >
          URL Feed JSON Internet (Opsional)
        </Text>
        <TextInput
          value={settings.customFeedUrl}
          onChangeText={(text) =>
            onUpdateSettings({ customFeedUrl: text.trim() })
          }
          placeholder="https://contoh.com/dongeng-harian.json"
          placeholderTextColor={theme.textMuted}
          autoCapitalize="none"
          autoCorrect={false}
          style={[
            styles.input,
            {
              backgroundColor: theme.surfaceElevated,
              borderColor: theme.border,
              color: theme.textPrimary,
              marginBottom: 12,
            },
          ]}
        />

        <TouchableOpacity
          onPress={onTestSheetsNow}
          disabled={
            isSyncing ||
            (!settings.googleSheetsUrl.trim() && !settings.customFeedUrl.trim())
          }
          style={[
            styles.secondaryBtn,
            {
              borderColor: theme.accent,
              backgroundColor: theme.accentSoft,
              opacity:
                !settings.googleSheetsUrl.trim() &&
                !settings.customFeedUrl.trim()
                  ? 0.5
                  : 1,
            },
          ]}
        >
          <Ionicons name="cloud-upload-outline" size={16} color={theme.accent} />
          <Text style={[styles.secondaryBtnText, { color: theme.accent }]}>
            Sinkronkan Google Sheets / Feed
          </Text>
        </TouchableOpacity>
      </View>

      {/* Section: Suara Pendongeng Natural */}
      <View
        style={[
          styles.card,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        <View style={styles.cardHeader}>
          <View style={[styles.cardIcon, { backgroundColor: theme.accentSoft }]}>
            <Text style={{ fontSize: 20 }}>🎙️</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>
              Suara Pendongeng Natural
            </Text>
            <Text style={[styles.cardSub, { color: theme.textMuted }]}>
              Terdengar seperti manusia, bukan robot
            </Text>
          </View>
        </View>

        <View style={styles.switchRow}>
          <View style={{ flex: 1, paddingRight: 14 }}>
            <Text style={[styles.rowTitle, { color: theme.textPrimary }]}>
              Pakai suara Google Gemini
            </Text>
            <Text style={[styles.rowSub, { color: theme.textMuted }]}>
              {settings.geminiApiKey.trim()
                ? 'Aktif. Dongeng dibacakan dengan intonasi hangat dan jeda yang alami.'
                : 'Butuh Gemini API Key (isi di bagian Google Gemini di atas). Tanpa itu, dipakai suara bawaan perangkat.'}
            </Text>
          </View>
          <Switch
            value={settings.naturalVoice}
            onValueChange={(val) => onUpdateSettings({ naturalVoice: val })}
            trackColor={{ false: theme.border, true: theme.accent }}
            thumbColor="#FFFFFF"
          />
        </View>

        <Text style={[styles.fieldLabel, { color: theme.textSecondary }]}>
          Pilih pendongeng
        </Text>
        <View style={styles.voiceWrap}>
          {STORYTELLER_VOICES.map((v) => {
            const active = settings.ttsVoice === v.id;
            return (
              <TouchableOpacity
                key={v.id}
                onPress={() => onUpdateSettings({ ttsVoice: v.id })}
                style={[
                  styles.voiceChip,
                  {
                    backgroundColor: active ? theme.accentSoft : theme.surfaceElevated,
                    borderColor: active ? theme.accent : theme.border,
                  },
                ]}
              >
                <Text style={styles.voiceEmoji}>{v.emoji}</Text>
                <View>
                  <Text style={[styles.voiceName, { color: theme.textPrimary }]}>
                    {v.label}
                  </Text>
                  <Text style={[styles.voiceDesc, { color: theme.textMuted }]}>
                    {v.desc}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <TouchableOpacity
          onPress={onPreviewVoice}
          disabled={!settings.geminiApiKey.trim()}
          style={[
            styles.secondaryBtn,
            {
              borderColor: theme.accent,
              backgroundColor: theme.accentSoft,
              opacity: !settings.geminiApiKey.trim() ? 0.5 : 1,
            },
          ]}
        >
          <Ionicons name="volume-high" size={16} color={theme.accent} />
          <Text style={[styles.secondaryBtnText, { color: theme.accent }]}>
            Dengarkan contoh suara
          </Text>
        </TouchableOpacity>
      </View>

      {/* Section 4: Appearance & Audio Preferences */}
      <View
        style={[
          styles.card,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        <Text
          style={[
            styles.cardTitle,
            { color: theme.textPrimary, marginBottom: 12 },
          ]}
        >
          Tampilan & Suara
        </Text>

        <View style={styles.switchRow}>
          <View style={{ flex: 1, paddingRight: 14 }}>
            <Text style={[styles.rowTitle, { color: theme.textPrimary }]}>
              Mode Tidur (Gelap)
            </Text>
            <Text style={[styles.rowSub, { color: theme.textMuted }]}>
              Nyaman di mata saat membacakan dongeng malam hari
            </Text>
          </View>
          <Switch
            value={settings.themeMode === 'dark'}
            onValueChange={(val) =>
              onUpdateSettings({ themeMode: val ? 'dark' : 'light' })
            }
            trackColor={{ false: theme.border, true: theme.accent }}
            thumbColor="#FFFFFF"
          />
        </View>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        <View style={styles.cacheRow}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.rowTitle, { color: theme.textPrimary }]}>
              Cache Dongeng Online ({onlineStoryCount} cerita)
            </Text>
            <Text style={[styles.rowSub, { color: theme.textMuted }]}>
              Hapus cerita hasil unduhan online jika ingin mulai dari awal
            </Text>
          </View>
          <TouchableOpacity
            onPress={onResetCache}
            style={[styles.dangerBtn, { backgroundColor: theme.dangerSoft }]}
          >
            <Text style={[styles.dangerBtnText, { color: theme.danger }]}>
              Reset
            </Text>
          </TouchableOpacity>
        </View>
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
    paddingBottom: 34,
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
  card: {
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  cardIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 15.5,
    fontWeight: '800',
  },
  cardSub: {
    fontSize: 11.5,
    marginTop: 1,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  rowTitle: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  rowSub: {
    fontSize: 12,
    marginTop: 2,
    lineHeight: 17,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    padding: 10,
    borderRadius: 12,
    marginBottom: 12,
  },
  statusPillText: {
    fontSize: 12,
    flex: 1,
    lineHeight: 17,
  },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderRadius: 14,
  },
  primaryBtnText: {
    fontSize: 13.5,
    fontWeight: '800',
  },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    paddingVertical: 11,
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 4,
  },
  secondaryBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
  fieldLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    marginBottom: 6,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 6,
  },
  input: {
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    fontSize: 13.5,
    fontFamily: 'Fredoka_500Medium',
  },
  eyeBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  helpLinkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 4,
  },
  helpLinkText: {
    fontSize: 12,
    fontWeight: '600',
  },
  hintText: {
    fontSize: 11.5,
    lineHeight: 17,
  },
  voiceWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  voiceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 2,
  },
  voiceEmoji: { fontSize: 22 },
  voiceName: { fontSize: 13, fontWeight: '700' },
  voiceDesc: { fontSize: 11, fontWeight: '500' },
  divider: {
    height: 1,
    marginVertical: 12,
  },
  cacheRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dangerBtn: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  dangerBtnText: {
    fontSize: 12.5,
    fontWeight: '800',
  },
});

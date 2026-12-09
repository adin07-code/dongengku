import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { Text } from './src/components/Text';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import {
  Fredoka_400Regular,
  Fredoka_500Medium,
  Fredoka_600SemiBold,
  Fredoka_700Bold,
} from '@expo-google-fonts/fredoka';

import {
  AppSettings,
  Story,
  StoryCategory,
  TabKey,
} from './src/types/story';
import { getTheme } from './src/theme/colors';
import {
  INITIAL_STORIES,
  selectDailyFeaturedStory,
} from './src/data/initialStories';
import {
  clearSyncedCache,
  DEFAULT_SETTINGS,
  loadFavorites,
  loadHistory,
  loadSettings,
  loadSyncedStories,
  saveFavorites,
  saveHistory,
  saveSettings,
  saveSyncedStories,
} from './src/services/storageService';
import {
  fetchCustomJsonFeedStories,
  fetchGoogleSheetsStories,
  fetchInternetFolkloreStory,
  generateGeminiStory,
  syncDailyStoriesFromInternet,
} from './src/services/storySyncService';
import { getTodayDateString } from './src/utils/dateUtils';
import { playVoicePreview } from './src/services/ttsService';

import { HomeScreen } from './src/screens/HomeScreen';
import { ExploreScreen } from './src/screens/ExploreScreen';
import { FavoritesScreen } from './src/screens/FavoritesScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { StoryReaderScreen } from './src/screens/StoryReaderScreen';
import { GeminiCreatorModal } from './src/components/GeminiCreatorModal';

function mergeStories(synced: Story[], builtIn: Story[]): Story[] {
  const seen = new Set<string>();
  const result: Story[] = [];
  for (const s of [...synced, ...builtIn]) {
    if (!seen.has(s.id)) {
      seen.add(s.id);
      result.push(s);
    }
  }
  return result;
}

function MainApp() {
  const [fontsLoaded] = useFonts({
    Fredoka_400Regular,
    Fredoka_500Medium,
    Fredoka_600SemiBold,
    Fredoka_700Bold,
  });
  const [ready, setReady] = useState(false);
  const [syncedStories, setSyncedStories] = useState<Story[]>([]);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);

  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [autoPlayAudio, setAutoPlayAudio] = useState(false);

  const [isSyncing, setIsSyncing] = useState(false);
  const [isSearchingInternet, setIsSearchingInternet] = useState(false);
  const [internetError, setInternetError] = useState<string | null>(null);

  const [geminiModalOpen, setGeminiModalOpen] = useState(false);
  const [isGeneratingGemini, setIsGeneratingGemini] = useState(false);
  const [geminiError, setGeminiError] = useState<string | null>(null);

  const [toast, setToast] = useState<{
    message: string;
    tone: 'success' | 'info' | 'error';
  } | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const theme = useMemo(() => getTheme(settings.themeMode), [settings.themeMode]);

  const allStories = useMemo(
    () => mergeStories(syncedStories, INITIAL_STORIES),
    [syncedStories]
  );

  const featuredStory = useMemo(
    () => selectDailyFeaturedStory(allStories),
    [allStories]
  );

  const showToast = useCallback(
    (message: string, tone: 'success' | 'info' | 'error' = 'info') => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      setToast({ message, tone });
      toastTimerRef.current = setTimeout(() => {
        setToast(null);
      }, 3600);
    },
    []
  );

  const updateSettings = useCallback((partial: Partial<AppSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      saveSettings(next);
      return next;
    });
  }, []);

  const addNewStoriesToCache = useCallback((newItems: Story[]) => {
    if (newItems.length === 0) return;
    setSyncedStories((prev) => {
      const merged = mergeStories(newItems, prev);
      saveSyncedStories(merged);
      return merged;
    });
  }, []);

  const runDailySync = useCallback(
    async (
      currentSettings: AppSettings,
      currentStories: Story[],
      forceFresh: boolean = false,
      silent: boolean = false
    ) => {
      setIsSyncing(true);
      try {
        const result = await syncDailyStoriesFromInternet(
          currentSettings,
          currentStories,
          forceFresh
        );
        if (result.addedStories.length > 0) {
          addNewStoriesToCache(result.addedStories);
        }
        const todayStr = getTodayDateString();
        const nextSettings: AppSettings = {
          ...currentSettings,
          lastSyncDate: todayStr,
          lastSyncAt: result.syncedAt,
          lastSyncSummary: result.summary,
        };
        setSettings(nextSettings);
        saveSettings(nextSettings);

        if (!silent) {
          if (result.addedStories.length > 0) {
            showToast(
              `Baru! "${result.addedStories[0].title}" berhasil ditambahkan.`,
              'success'
            );
          } else if (result.errors.length > 0) {
            showToast(result.errors[0], 'error');
          } else {
            showToast('Semua koleksi dongeng sudah paling baru!', 'info');
          }
        }
      } catch (err: any) {
        if (!silent) {
          showToast(
            err?.message || 'Gagal terhubung ke internet untuk memperbarui cerita.',
            'error'
          );
        }
      } finally {
        setIsSyncing(false);
      }
    },
    [addNewStoriesToCache, showToast]
  );

  // Initial load & automatic daily sync check
  useEffect(() => {
    let mounted = true;
    (async () => {
      const [loadedStories, loadedSettings, loadedFavs, loadedHistory] =
        await Promise.all([
          loadSyncedStories(),
          loadSettings(),
          loadFavorites(),
          loadHistory(),
        ]);

      if (!mounted) return;
      setSyncedStories(loadedStories);
      setSettings(loadedSettings);
      setFavorites(loadedFavs);
      setHistory(loadedHistory);
      setReady(true);

      const todayStr = getTodayDateString();
      if (
        loadedSettings.autoDailySync &&
        loadedSettings.lastSyncDate !== todayStr
      ) {
        const merged = mergeStories(loadedStories, INITIAL_STORIES);
        runDailySync(loadedSettings, merged, false, false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [runDailySync]);

  const handleOpenStory = useCallback(
    (story: Story, autoPlay: boolean = false) => {
      setActiveStory(story);
      setAutoPlayAudio(autoPlay);
      setHistory((prev) => {
        const next = [story.id, ...prev.filter((id) => id !== story.id)].slice(
          0,
          30
        );
        saveHistory(next);
        return next;
      });
    },
    []
  );

  const handleToggleFavorite = useCallback(
    (storyId: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(storyId);
        const next = exists
          ? prev.filter((id) => id !== storyId)
          : [storyId, ...prev];
        saveFavorites(next);
        showToast(
          exists ? 'Dihapus dari favorit' : 'Disimpan ke dongeng favorit',
          'info'
        );
        return next;
      });
    },
    [showToast]
  );

  const handleFinishReading = useCallback(() => {
    const todayStr = getTodayDateString();
    if (settings.lastReadDate !== todayStr) {
      const nextStreak = settings.lastReadDate ? settings.readStreak + 1 : 1;
      updateSettings({
        readStreak: nextStreak,
        lastReadDate: todayStr,
      });
      showToast(`Hebat! Kebiasaan membaca dongeng: ${nextStreak} hari!`, 'success');
    } else {
      showToast('Dongeng selesai dibaca. Selamat beristirahat!', 'success');
    }
  }, [settings.lastReadDate, settings.readStreak, updateSettings, showToast]);

  const handleSearchInternetStory = useCallback(
    async (keyword: string) => {
      setIsSearchingInternet(true);
      setInternetError(null);
      try {
        const existingIds = new Set(allStories.map((s) => s.id));
        const fetched = await fetchInternetFolkloreStory(existingIds, keyword);
        addNewStoriesToCache([fetched]);
        updateSettings({
          lastSyncAt: new Date().toISOString(),
          lastSyncSummary: `Berhasil mengunduh "${fetched.title}" dari Internet`,
        });
        showToast(`Dongeng "${fetched.title}" berhasil diunduh!`, 'success');
        handleOpenStory(fetched, false);
      } catch (err: any) {
        setInternetError(
          err?.message || 'Tidak dapat mengambil cerita dari internet.'
        );
      } finally {
        setIsSearchingInternet(false);
      }
    },
    [allStories, addNewStoriesToCache, updateSettings, showToast, handleOpenStory]
  );

  const handleGenerateGeminiStory = useCallback(
    async (topic: string, category: StoryCategory) => {
      setIsGeneratingGemini(true);
      setGeminiError(null);
      try {
        const created = await generateGeminiStory({
          apiKey: settings.geminiApiKey,
          topic: topic || undefined,
          category,
          useGoogleSearchGrounding: settings.useGoogleSearchGrounding,
          existingTitles: allStories.map((s) => s.title),
        });
        addNewStoriesToCache([created]);
        updateSettings({
          lastSyncDate: getTodayDateString(),
          lastSyncAt: new Date().toISOString(),
          lastSyncSummary: `Dongeng baru dibuat Google Gemini AI: "${created.title}"`,
        });
        setGeminiModalOpen(false);
        showToast(`Dongeng AI "${created.title}" siap dibaca!`, 'success');
        handleOpenStory(created, false);
      } catch (err: any) {
        setGeminiError(
          err?.message || 'Gagal membuat dongeng dari Google Gemini AI.'
        );
      } finally {
        setIsGeneratingGemini(false);
      }
    },
    [
      settings.geminiApiKey,
      settings.useGoogleSearchGrounding,
      allStories,
      addNewStoriesToCache,
      updateSettings,
      showToast,
      handleOpenStory,
    ]
  );

  const handleTestSheetsOrFeed = useCallback(async () => {
    setIsSyncing(true);
    try {
      const imported: Story[] = [];
      if (settings.googleSheetsUrl.trim()) {
        const fromSheets = await fetchGoogleSheetsStories(
          settings.googleSheetsUrl
        );
        imported.push(...fromSheets);
      }
      if (settings.customFeedUrl.trim()) {
        const fromFeed = await fetchCustomJsonFeedStories(
          settings.customFeedUrl
        );
        imported.push(...fromFeed);
      }
      if (imported.length > 0) {
        addNewStoriesToCache(imported);
        updateSettings({
          lastSyncAt: new Date().toISOString(),
          lastSyncSummary: `${imported.length} cerita berhasil disinkronkan dari Google Sheets / Feed`,
        });
        showToast(
          `Berhasil sinkron ${imported.length} dongeng dari Google Sheets / Feed!`,
          'success'
        );
      } else {
        showToast('Tidak ada cerita baru yang ditemukan di sumber tersebut.', 'info');
      }
    } catch (err: any) {
      showToast(
        err?.message || 'Gagal sinkronisasi Google Sheets / Feed.',
        'error'
      );
    } finally {
      setIsSyncing(false);
    }
  }, [
    settings.googleSheetsUrl,
    settings.customFeedUrl,
    addNewStoriesToCache,
    updateSettings,
    showToast,
  ]);

  const handleResetCache = useCallback(async () => {
    await clearSyncedCache();
    setSyncedStories([]);
    updateSettings({
      lastSyncDate: null,
      lastSyncAt: null,
      lastSyncSummary: 'Cache online telah dibersihkan',
    });
    showToast('Cache dongeng online berhasil dibersihkan.', 'info');
  }, [updateSettings, showToast]);

  const handleChangeFontSize = useCallback(
    (delta: number) => {
      const nextSize = Math.max(14, Math.min(24, settings.fontSize + delta));
      updateSettings({ fontSize: nextSize });
    },
    [settings.fontSize, updateSettings]
  );

  const handleToggleTheme = useCallback(() => {
    updateSettings({
      themeMode: settings.themeMode === 'dark' ? 'light' : 'dark',
    });
  }, [settings.themeMode, updateSettings]);

  const navItems: {
    key: TabKey;
    label: string;
    emoji: string;
  }[] = [
    { key: 'home', label: 'Hari Ini', emoji: '🏠' },
    { key: 'explore', label: 'Jelajah', emoji: '🧭' },
    { key: 'favorites', label: 'Favorit', emoji: '💖' },
    { key: 'settings', label: 'Orang Tua', emoji: '👨‍👧' },
  ];

  const appShell = (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.bg }]}
      edges={['top', 'bottom']}
    >
      <StatusBar style={theme.mode === 'dark' ? 'light' : 'dark'} />

      {/* Toast Notification */}
      {toast && (
        <View
          style={[
            styles.toastBanner,
            {
              backgroundColor:
                toast.tone === 'error'
                  ? theme.danger
                  : toast.tone === 'success'
                    ? theme.success
                    : theme.surfaceElevated,
              borderColor: theme.border,
            },
          ]}
        >
          <Ionicons
            name={
              toast.tone === 'error'
                ? 'alert-circle'
                : toast.tone === 'success'
                  ? 'checkmark-circle'
                  : 'information-circle'
            }
            size={17}
            color={toast.tone === 'info' ? theme.accent : '#FFFFFF'}
          />
          <Text
            style={[
              styles.toastText,
              { color: toast.tone === 'info' ? theme.textPrimary : '#FFFFFF' },
            ]}
            numberOfLines={2}
          >
            {toast.message}
          </Text>
        </View>
      )}

      {/* Main Content */}
      {!ready || !fontsLoaded ? (
        <View style={styles.splashWrap}>
          <Text style={{ fontSize: 72 }}>🦉</Text>
          <Text style={[styles.splashTitle, { color: theme.textPrimary }]}>
            DongengKu
          </Text>
          <Text style={[styles.splashSub, { color: theme.textMuted }]}>
            Menyiapkan dongeng hari ini...
          </Text>
        </View>
      ) : activeStory ? (
        <StoryReaderScreen
          story={activeStory}
          theme={theme}
          fontSize={settings.fontSize}
          defaultSpeechRate={settings.speechRate}
          isFavorite={favorites.includes(activeStory.id)}
          autoPlayAudio={autoPlayAudio}
          onBack={() => {
            setActiveStory(null);
            setAutoPlayAudio(false);
          }}
          onToggleFavorite={() => handleToggleFavorite(activeStory.id)}
          onChangeFontSize={handleChangeFontSize}
          onToggleTheme={handleToggleTheme}
          onChangeDefaultRate={(rate) => updateSettings({ speechRate: rate })}
          onFinishReading={handleFinishReading}
          narrationOptions={{
            apiKey: settings.geminiApiKey,
            voiceId: settings.ttsVoice,
            useNaturalVoice: settings.naturalVoice,
            onNotice: (msg) => showToast(msg, 'info'),
          }}
        />
      ) : (
        <>
          <View style={styles.screenArea}>
            {activeTab === 'home' && (
              <HomeScreen
                stories={allStories}
                featuredStory={featuredStory}
                settings={settings}
                theme={theme}
                favorites={favorites}
                isSyncing={isSyncing}
                onOpenStory={handleOpenStory}
                onToggleFavorite={handleToggleFavorite}
                onSyncNow={() => runDailySync(settings, allStories, true, false)}
                onOpenGeminiCreator={() => {
                  setGeminiError(null);
                  setGeminiModalOpen(true);
                }}
                onToggleTheme={handleToggleTheme}
                onOpenSettings={() => setActiveTab('settings')}
              />
            )}

            {activeTab === 'explore' && (
              <ExploreScreen
                stories={allStories}
                theme={theme}
                favorites={favorites}
                isSearchingInternet={isSearchingInternet}
                internetError={internetError}
                onOpenStory={handleOpenStory}
                onToggleFavorite={handleToggleFavorite}
                onSearchInternetStory={handleSearchInternetStory}
                onOpenGeminiCreator={() => {
                  setGeminiError(null);
                  setGeminiModalOpen(true);
                }}
              />
            )}

            {activeTab === 'favorites' && (
              <FavoritesScreen
                stories={allStories}
                favorites={favorites}
                history={history}
                theme={theme}
                onOpenStory={handleOpenStory}
                onToggleFavorite={handleToggleFavorite}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsScreen
                settings={settings}
                theme={theme}
                onlineStoryCount={syncedStories.length}
                isSyncing={isSyncing}
                onUpdateSettings={updateSettings}
                onSyncAllNow={() =>
                  runDailySync(settings, allStories, true, false)
                }
                onTestGeminiNow={() =>
                  handleGenerateGeminiStory('', 'Pengantar Tidur')
                }
                onTestSheetsNow={handleTestSheetsOrFeed}
                onResetCache={handleResetCache}
                onPreviewVoice={async () => {
                  try {
                    await playVoicePreview(settings.geminiApiKey, settings.ttsVoice);
                  } catch (err: any) {
                    showToast(err?.message || 'Gagal memutar contoh suara.', 'error');
                  }
                }}
              />
            )}
          </View>

          {/* Bottom Tab Bar */}
          <View
            style={[
              styles.tabBar,
              {
                backgroundColor: theme.tabBarBg,
                borderTopColor: theme.border,
              },
            ]}
          >
            {navItems.map((item) => {
              const active = activeTab === item.key;
              return (
                <TouchableOpacity
                  key={item.key}
                  onPress={() => setActiveTab(item.key)}
                  style={styles.tabBtn}
                  activeOpacity={0.75}
                >
                  <View
                    style={[
                      styles.tabIconWrap,
                      active && { backgroundColor: theme.accentSoft },
                    ]}
                  >
                    <Text
                      style={[
                        styles.tabEmoji,
                        { opacity: active ? 1 : 0.55, transform: [{ scale: active ? 1.15 : 1 }] },
                      ]}
                    >
                      {item.emoji}
                    </Text>
                  </View>
                  <Text
                    style={[
                      styles.tabLabel,
                      {
                        color: active ? theme.accent : theme.textMuted,
                        fontWeight: active ? '800' : '600',
                      },
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </>
      )}

      {/* Google Gemini Story Creator Modal */}
      <GeminiCreatorModal
        visible={geminiModalOpen}
        theme={theme}
        hasGeminiKey={Boolean(settings.geminiApiKey.trim())}
        useGrounding={settings.useGoogleSearchGrounding}
        isLoading={isGeneratingGemini || isSyncing}
        errorMessage={geminiError}
        onClose={() => setGeminiModalOpen(false)}
        onGenerateWithGemini={handleGenerateGeminiStory}
        onFetchInternetFallback={async () => {
          setGeminiModalOpen(false);
          await runDailySync(settings, allStories, true, false);
        }}
        onGoToSettings={() => setActiveTab('settings')}
      />
    </SafeAreaView>
  );

  // On desktop web browsers, render inside a sleek mobile viewport frame
  if (Platform.OS === 'web') {
    return (
      <View
        style={[
          styles.webOuterBg,
          { backgroundColor: theme.mode === 'dark' ? '#050914' : '#EFE7D6' },
        ]}
      >
        <View
          style={[
            styles.webMobileFrame,
            {
              backgroundColor: theme.bg,
              borderColor: theme.border,
            },
          ]}
        >
          {appShell}
        </View>
      </View>
    );
  }

  return appShell;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <MainApp />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  webOuterBg: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100%' as any,
  },
  webMobileFrame: {
    flex: 1,
    width: '100%',
    maxWidth: 460,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    overflow: 'hidden',
  },
  safeArea: {
    flex: 1,
  },
  screenArea: {
    flex: 1,
  },
  splashWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  splashTitle: {
    fontSize: 24,
    fontWeight: '800',
  },
  splashSub: {
    fontSize: 13.5,
  },
  toastBanner: {
    position: 'absolute',
    top: 14,
    left: 16,
    right: 16,
    zIndex: 100,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 11,
    borderRadius: 14,
    borderWidth: 1,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  toastText: {
    fontSize: 12.5,
    fontWeight: '700',
    flex: 1,
    lineHeight: 17,
  },
  tabBar: {
    flexDirection: 'row',
    borderTopWidth: 3,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 8,
    paddingBottom: 8,
    paddingHorizontal: 8,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  tabIconWrap: {
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 18,
  },
  tabEmoji: {
    fontSize: 26,
  },
  tabLabel: {
    fontSize: 12,
  },
});

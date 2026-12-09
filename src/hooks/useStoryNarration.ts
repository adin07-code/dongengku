import { useCallback, useEffect, useRef, useState } from 'react';
import * as Speech from 'expo-speech';
import { createAudioPlayer, AudioPlayer } from 'expo-audio';
import { Story } from '../types/story';
import {
  DEFAULT_VOICE_ID,
  MORAL_STYLE,
  STORYTELLER_STYLE,
  synthesizeGeminiSpeech,
  wavBase64ToPlayableUri,
} from '../services/ttsService';

export interface NarrationOptions {
  apiKey?: string;
  voiceId?: string;
  useNaturalVoice?: boolean;
  onNotice?: (message: string) => void;
}

export type NarrationEngine = 'gemini' | 'device';

/** Picks the most natural-sounding Indonesian voice available on this device/browser. */
function pickBestIndonesianVoice(voices: Speech.Voice[]): Speech.Voice | undefined {
  const indonesian = voices.filter(
    (v) =>
      v.language?.toLowerCase().replace('_', '-').startsWith('id') ||
      v.name?.toLowerCase().includes('indonesia')
  );
  if (indonesian.length === 0) return undefined;

  const score = (v: Speech.Voice) => {
    const name = (v.name || '').toLowerCase();
    let s = 0;
    if (/natural|neural|online/.test(name)) s += 12; // Microsoft Edge "Natural" voices
    if (/premium|enhanced|studio|wavenet/.test(name)) s += 9;
    if (/google/.test(name)) s += 6;
    if (v.quality && String(v.quality).toLowerCase() === 'enhanced') s += 8;
    if (/gadis|female|wanita/.test(name)) s += 2; // warm storyteller feel
    return s;
  };

  return [...indonesian].sort((a, b) => score(b) - score(a))[0];
}

/** Splits a paragraph into sentences so we can add natural pauses between them. */
function splitIntoSentences(text: string): string[] {
  const parts = text.match(/[^.!?…]+[.!?…]+["”')]*|[^.!?…]+$/g);
  const cleaned = (parts || [text]).map((s) => s.trim()).filter(Boolean);
  // Merge very short fragments (e.g. 'Dr.' or one-word) into the next sentence
  const merged: string[] = [];
  for (const s of cleaned) {
    if (merged.length > 0 && merged[merged.length - 1].length < 14) {
      merged[merged.length - 1] += ` ${s}`;
    } else {
      merged.push(s);
    }
  }
  return merged;
}

export function useStoryNarration(
  story: Story | null,
  initialRate: number = 0.9,
  options: NarrationOptions = {}
) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [activeParagraphIndex, setActiveParagraphIndex] = useState(-1);
  const [rate, setRate] = useState(initialRate);
  const [sleepTimerMinutes, setSleepTimerMinutes] = useState(0);
  const [remainingSleepSeconds, setRemainingSleepSeconds] = useState(0);
  const [deviceVoice, setDeviceVoice] = useState<Speech.Voice | undefined>(undefined);
  const [engine, setEngine] = useState<NarrationEngine>('device');

  const sessionRef = useRef(0);
  const nextTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rateRef = useRef(rate);
  rateRef.current = rate;

  const optionsRef = useRef(options);
  optionsRef.current = options;

  const playerRef = useRef<AudioPlayer | null>(null);
  const currentPlayRef = useRef<{ index: number; session: number } | null>(null);
  const hasSourceRef = useRef(false);
  const forceDeviceRef = useRef(false);
  const audioCacheRef = useRef<Map<string, Promise<string>>>(new Map());
  const speakIndexRef = useRef<(index: number, session: number) => void>(() => {});

  const wantsNatural = () =>
    Boolean(
      optionsRef.current.useNaturalVoice &&
        optionsRef.current.apiKey?.trim() &&
        !forceDeviceRef.current
    );

  // Which engine will be used (for UI labelling)
  useEffect(() => {
    forceDeviceRef.current = false;
    setEngine(
      options.useNaturalVoice && options.apiKey?.trim() ? 'gemini' : 'device'
    );
  }, [options.useNaturalVoice, options.apiKey, options.voiceId]);

  useEffect(() => {
    setRate(initialRate);
  }, [initialRate]);

  // Discover the best Indonesian device voice
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const voices = await Speech.getAvailableVoicesAsync();
        if (!mounted || !Array.isArray(voices)) return;
        setDeviceVoice(pickBestIndonesianVoice(voices));
      } catch {
        // fall back to default id-ID
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const clearPendingTimer = useCallback(() => {
    if (nextTimerRef.current) {
      clearTimeout(nextTimerRef.current);
      nextTimerRef.current = null;
    }
  }, []);

  const scheduleNext = useCallback(
    (index: number, session: number, delay: number) => {
      clearPendingTimer();
      nextTimerRef.current = setTimeout(() => {
        speakIndexRef.current(index + 1, session);
      }, delay);
    },
    [clearPendingTimer]
  );

  const ensurePlayer = useCallback((): AudioPlayer => {
    if (playerRef.current) return playerRef.current;
    const player = createAudioPlayer(null);
    player.addListener('playbackStatusUpdate', (status: any) => {
      if (!status?.didJustFinish) return;
      const current = currentPlayRef.current;
      if (!current || current.session !== sessionRef.current) return;
      currentPlayRef.current = null;
      hasSourceRef.current = false;
      scheduleNext(current.index, current.session, 450);
    });
    playerRef.current = player;
    return player;
  }, [scheduleNext]);

  const stop = useCallback(() => {
    sessionRef.current += 1;
    clearPendingTimer();
    currentPlayRef.current = null;
    hasSourceRef.current = false;
    try {
      Speech.stop();
    } catch {
      // ignore
    }
    try {
      playerRef.current?.pause();
    } catch {
      // ignore
    }
    setIsPlaying(false);
    setIsPaused(false);
    setIsLoadingAudio(false);
    setActiveParagraphIndex(-1);
  }, [clearPendingTimer]);

  // Stop narration when story changes / unmount
  useEffect(() => {
    stop();
    return () => {
      stop();
    };
  }, [story?.id, stop]);

  // Release the audio player on unmount
  useEffect(() => {
    return () => {
      try {
        playerRef.current?.release();
      } catch {
        // ignore
      }
      playerRef.current = null;
    };
  }, []);

  // Sleep timer countdown
  useEffect(() => {
    if (remainingSleepSeconds <= 0) return;
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setRemainingSleepSeconds((prev) => {
        if (prev <= 1) {
          stop();
          setSleepTimerMinutes(0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, remainingSleepSeconds, stop]);

  const getTextForIndex = useCallback(
    (index: number, natural: boolean): string => {
      if (!story) return '';
      const total = story.paragraphs.length;
      if (index === total) {
        return natural
          ? `Pesan moral dari cerita ini... <short pause> ${story.moral}`
          : `Pesan moral dari cerita ini: ${story.moral}`;
      }
      if (index === 0) {
        return natural
          ? `${story.title}. <short pause> ${story.paragraphs[0]}`
          : `${story.title}. ${story.paragraphs[0]}`;
      }
      return story.paragraphs[index];
    },
    [story]
  );

  /** --- Natural voice (Google Gemini TTS) --- */
  const getAudioUri = useCallback(
    (index: number): Promise<string> => {
      const voice = optionsRef.current.voiceId || DEFAULT_VOICE_ID;
      const key = `${story?.id}|${voice}|${index}`;
      const cached = audioCacheRef.current.get(key);
      if (cached) return cached;

      const isMoral = story ? index === story.paragraphs.length : false;
      const promise = (async () => {
        const base64 = await synthesizeGeminiSpeech({
          apiKey: optionsRef.current.apiKey || '',
          voice,
          text: getTextForIndex(index, true),
          style: isMoral ? MORAL_STYLE : STORYTELLER_STYLE,
        });
        return wavBase64ToPlayableUri(base64, key);
      })();

      audioCacheRef.current.set(key, promise);
      promise.catch(() => audioCacheRef.current.delete(key));
      return promise;
    },
    [story, getTextForIndex]
  );

  /** --- Device voice (expo-speech) with sentence-level pacing --- */
  const speakDevice = useCallback(
    (index: number, session: number) => {
      const sentences = splitIntoSentences(getTextForIndex(index, false));
      try {
        Speech.stop();
      } catch {
        // ignore
      }

      const speakSentence = (si: number) => {
        if (session !== sessionRef.current) return;
        if (si >= sentences.length) {
          scheduleNext(index, session, 600);
          return;
        }
        const sentence = sentences[si];
        const isQuestion = /\?["”')]*$/.test(sentence);
        const isExclaim = /!["”')]*$/.test(sentence);
        const pitch = isQuestion ? 1.12 : isExclaim ? 1.1 : 1.04;
        const pauseAfter = isQuestion || isExclaim ? 330 : 420;

        Speech.speak(sentence, {
          language: 'id-ID',
          voice: deviceVoice?.identifier,
          rate: rateRef.current,
          pitch,
          onDone: () => {
            if (session !== sessionRef.current) return;
            clearPendingTimer();
            nextTimerRef.current = setTimeout(() => speakSentence(si + 1), pauseAfter);
          },
          onError: () => {
            if (session !== sessionRef.current) return;
            setIsPlaying(false);
            setIsPaused(false);
          },
        });
      };

      speakSentence(0);
    },
    [getTextForIndex, deviceVoice, scheduleNext, clearPendingTimer]
  );

  const speakGemini = useCallback(
    async (index: number, session: number) => {
      setIsLoadingAudio(true);
      try {
        const uri = await getAudioUri(index);
        if (session !== sessionRef.current) return;
        setIsLoadingAudio(false);

        const player = ensurePlayer();
        currentPlayRef.current = { index, session };
        hasSourceRef.current = true;
        player.replace({ uri });
        player.setPlaybackRate(rateRef.current, 'high');
        player.play();

        // Prefetch the next paragraph so the story flows without gaps
        if (story && index + 1 <= story.paragraphs.length) {
          getAudioUri(index + 1).catch(() => {});
        }
      } catch (err: any) {
        if (session !== sessionRef.current) return;
        setIsLoadingAudio(false);
        forceDeviceRef.current = true;
        setEngine('device');
        optionsRef.current.onNotice?.(
          `${err?.message || 'Suara Gemini gagal.'} Memakai suara perangkat.`
        );
        speakDevice(index, session);
      }
    },
    [getAudioUri, ensurePlayer, story, speakDevice]
  );

  const speakIndex = useCallback(
    (index: number, session: number) => {
      if (!story) return;
      if (session !== sessionRef.current) return;

      if (index > story.paragraphs.length) {
        setIsPlaying(false);
        setIsPaused(false);
        setActiveParagraphIndex(-1);
        currentPlayRef.current = null;
        return;
      }

      setActiveParagraphIndex(index);
      setIsPlaying(true);
      setIsPaused(false);

      if (wantsNatural()) {
        speakGemini(index, session);
      } else {
        speakDevice(index, session);
      }
    },
    [story, speakGemini, speakDevice]
  );
  speakIndexRef.current = speakIndex;

  const playFromParagraph = useCallback(
    (index: number = 0) => {
      if (!story) return;
      const clamped = Math.max(0, Math.min(index, story.paragraphs.length));
      sessionRef.current += 1;
      clearPendingTimer();
      currentPlayRef.current = null;
      try {
        playerRef.current?.pause();
      } catch {
        // ignore
      }
      speakIndex(clamped, sessionRef.current);
    },
    [story, clearPendingTimer, speakIndex]
  );

  const togglePlayPause = useCallback(() => {
    if (!story) return;
    if (isPlaying || isLoadingAudio) {
      if (engine === 'gemini' && hasSourceRef.current && playerRef.current) {
        // True pause: keep position inside the current paragraph
        try {
          playerRef.current.pause();
        } catch {
          // ignore
        }
        clearPendingTimer();
        setIsPlaying(false);
        setIsPaused(true);
        return;
      }
      sessionRef.current += 1;
      clearPendingTimer();
      currentPlayRef.current = null;
      try {
        Speech.stop();
        playerRef.current?.pause();
      } catch {
        // ignore
      }
      setIsLoadingAudio(false);
      setIsPlaying(false);
      setIsPaused(true);
    } else if (isPaused && activeParagraphIndex >= 0) {
      if (engine === 'gemini' && hasSourceRef.current && playerRef.current) {
        try {
          playerRef.current.play();
          setIsPlaying(true);
          setIsPaused(false);
          return;
        } catch {
          // fall through to restart paragraph
        }
      }
      playFromParagraph(activeParagraphIndex);
    } else {
      playFromParagraph(0);
    }
  }, [
    story,
    isPlaying,
    isLoadingAudio,
    isPaused,
    engine,
    activeParagraphIndex,
    clearPendingTimer,
    playFromParagraph,
  ]);

  const nextParagraph = useCallback(() => {
    if (!story) return;
    const nextIdx =
      activeParagraphIndex < 0
        ? 0
        : Math.min(activeParagraphIndex + 1, story.paragraphs.length);
    playFromParagraph(nextIdx);
  }, [story, activeParagraphIndex, playFromParagraph]);

  const prevParagraph = useCallback(() => {
    if (!story) return;
    playFromParagraph(Math.max(0, activeParagraphIndex - 1));
  }, [story, activeParagraphIndex, playFromParagraph]);

  const changeRate = useCallback(
    (newRate: number) => {
      setRate(newRate);
      rateRef.current = newRate;
      if (engine === 'gemini' && playerRef.current) {
        try {
          playerRef.current.setPlaybackRate(newRate, 'high');
        } catch {
          // ignore
        }
      } else if (isPlaying && activeParagraphIndex >= 0) {
        playFromParagraph(activeParagraphIndex);
      }
    },
    [engine, isPlaying, activeParagraphIndex, playFromParagraph]
  );

  const cycleSleepTimer = useCallback(() => {
    const options = [0, 5, 10, 15, 30];
    const currentIdx = options.indexOf(sleepTimerMinutes);
    const nextMinutes = options[(currentIdx + 1) % options.length];
    setSleepTimerMinutes(nextMinutes);
    setRemainingSleepSeconds(nextMinutes * 60);
  }, [sleepTimerMinutes]);

  return {
    isPlaying,
    isPaused,
    isLoadingAudio,
    activeParagraphIndex,
    rate,
    sleepTimerMinutes,
    remainingSleepSeconds,
    engine,
    voiceName: deviceVoice?.name ?? null,
    playFromParagraph,
    togglePlayPause,
    stop,
    nextParagraph,
    prevParagraph,
    changeRate,
    cycleSleepTimer,
  };
}

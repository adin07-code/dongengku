import { useCallback, useEffect, useRef, useState } from 'react';
import * as Speech from 'expo-speech';
import { Story } from '../types/story';

export interface NarrationState {
  isPlaying: boolean;
  isPaused: boolean;
  activeParagraphIndex: number; // -1 = idle, 0..N-1 = paragraph, N = moral
  rate: number;
  sleepTimerMinutes: number; // 0 = off
  remainingSleepSeconds: number;
  voiceName: string | null;
}

export function useStoryNarration(story: Story | null, initialRate: number = 0.9) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeParagraphIndex, setActiveParagraphIndex] = useState(-1);
  const [rate, setRate] = useState(initialRate);
  const [sleepTimerMinutes, setSleepTimerMinutes] = useState(0);
  const [remainingSleepSeconds, setRemainingSleepSeconds] = useState(0);
  const [voiceId, setVoiceId] = useState<string | undefined>(undefined);
  const [voiceName, setVoiceName] = useState<string | null>(null);

  const sessionRef = useRef(0);
  const nextTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rateRef = useRef(rate);
  rateRef.current = rate;

  useEffect(() => {
    setRate(initialRate);
  }, [initialRate]);

  // Discover best Indonesian voice on device/browser
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const voices = await Speech.getAvailableVoicesAsync();
        if (!mounted || !Array.isArray(voices)) return;
        const idVoice =
          voices.find((v) => v.language?.toLowerCase().startsWith('id')) ||
          voices.find((v) => v.name?.toLowerCase().includes('indonesia'));
        if (idVoice) {
          setVoiceId(idVoice.identifier);
          setVoiceName(idVoice.name || idVoice.language);
        }
      } catch {
        // Fallback to default id-ID language code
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

  const stop = useCallback(() => {
    sessionRef.current += 1;
    clearPendingTimer();
    try {
      Speech.stop();
    } catch {
      // ignore on unsupported environments
    }
    setIsPlaying(false);
    setIsPaused(false);
    setActiveParagraphIndex(-1);
  }, [clearPendingTimer]);

  // Stop narration whenever story changes or component unmounts
  useEffect(() => {
    stop();
    return () => {
      stop();
    };
  }, [story?.id, stop]);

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

  const speakIndex = useCallback(
    (index: number, currentSession: number) => {
      if (!story) return;
      if (currentSession !== sessionRef.current) return;

      const totalParagraphs = story.paragraphs.length;
      if (index > totalParagraphs) {
        // Finished entire story + moral
        setIsPlaying(false);
        setIsPaused(false);
        setActiveParagraphIndex(-1);
        return;
      }

      setActiveParagraphIndex(index);
      setIsPlaying(true);
      setIsPaused(false);

      const textToSpeak =
        index === totalParagraphs
          ? `Pesan moral dari cerita ini: ${story.moral}`
          : index === 0
            ? `${story.title}. ${story.paragraphs[0]}`
            : story.paragraphs[index];

      try {
        Speech.stop();
      } catch {
        // ignore
      }

      Speech.speak(textToSpeak, {
        language: 'id-ID',
        voice: voiceId,
        rate: rateRef.current,
        pitch: 1.0,
        onDone: () => {
          if (currentSession !== sessionRef.current) return;
          clearPendingTimer();
          nextTimerRef.current = setTimeout(() => {
            speakIndex(index + 1, currentSession);
          }, 350);
        },
        onError: () => {
          if (currentSession !== sessionRef.current) return;
          setIsPlaying(false);
          setIsPaused(false);
        },
      });
    },
    [story, voiceId, clearPendingTimer]
  );

  const playFromParagraph = useCallback(
    (index: number = 0) => {
      if (!story) return;
      const clamped = Math.max(0, Math.min(index, story.paragraphs.length));
      sessionRef.current += 1;
      clearPendingTimer();
      speakIndex(clamped, sessionRef.current);
    },
    [story, clearPendingTimer, speakIndex]
  );

  const togglePlayPause = useCallback(() => {
    if (!story) return;
    if (isPlaying) {
      // Pause: stop speech cleanly while preserving activeParagraphIndex
      sessionRef.current += 1;
      clearPendingTimer();
      try {
        Speech.stop();
      } catch {
        // ignore
      }
      setIsPlaying(false);
      setIsPaused(true);
    } else if (isPaused && activeParagraphIndex >= 0) {
      playFromParagraph(activeParagraphIndex);
    } else {
      playFromParagraph(0);
    }
  }, [story, isPlaying, isPaused, activeParagraphIndex, clearPendingTimer, playFromParagraph]);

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
    const prevIdx = Math.max(0, activeParagraphIndex - 1);
    playFromParagraph(prevIdx);
  }, [story, activeParagraphIndex, playFromParagraph]);

  const changeRate = useCallback(
    (newRate: number) => {
      setRate(newRate);
      rateRef.current = newRate;
      if (isPlaying && activeParagraphIndex >= 0) {
        playFromParagraph(activeParagraphIndex);
      }
    },
    [isPlaying, activeParagraphIndex, playFromParagraph]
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
    activeParagraphIndex,
    rate,
    sleepTimerMinutes,
    remainingSleepSeconds,
    voiceName,
    playFromParagraph,
    togglePlayPause,
    stop,
    nextParagraph,
    prevParagraph,
    changeRate,
    cycleSleepTimer,
  };
}

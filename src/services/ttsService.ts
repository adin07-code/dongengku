import { Platform } from 'react-native';

/**
 * Natural voice narration through Google Gemini TTS.
 * Docs: https://ai.google.dev/gemini-api/docs/speech-generation
 * - Endpoint: POST /v1beta/interactions (Gemini 3.8 TTS models)
 * - Unary response returns a complete WAV (24 kHz, mono, 16-bit) as base64
 *   in steps[].content[] where type === 'audio'.
 */

export interface VoiceOption {
  id: string;
  label: string;
  desc: string;
  emoji: string;
}

// Suara-suara Gemini yang cocok untuk mendongeng
export const STORYTELLER_VOICES: VoiceOption[] = [
  { id: 'Sulafat', label: 'Kak Sulafat', desc: 'Hangat', emoji: '🧡' },
  { id: 'Vindemiatrix', label: 'Bunda Vinde', desc: 'Lembut', emoji: '🌸' },
  { id: 'Achernar', label: 'Kak Achernar', desc: 'Menenangkan', emoji: '🌙' },
  { id: 'Achird', label: 'Kak Achird', desc: 'Ramah', emoji: '😊' },
  { id: 'Leda', label: 'Kak Leda', desc: 'Ceria muda', emoji: '🎀' },
  { id: 'Puck', label: 'Kak Puck', desc: 'Ceria', emoji: '🎈' },
  { id: 'Charon', label: 'Ayah Charon', desc: 'Bijak', emoji: '🧔' },
  { id: 'Gacrux', label: 'Nenek Gacrux', desc: 'Dewasa', emoji: '👵' },
];

export const DEFAULT_VOICE_ID = 'Sulafat';

const TTS_MODELS = ['gemini-3.8-flash-tts', 'gemini-3.8-flash-lite-tts'];

export const STORYTELLER_STYLE =
  'bercerita dengan hangat, lembut, dan penuh kasih seperti seorang ibu yang mendongeng untuk anak kecil sebelum tidur, intonasi ekspresif dan hidup, tempo santai, jeda yang alami, bahasa Indonesia yang luwes dan tidak kaku';

export const MORAL_STYLE =
  'lembut, bijak, dan hangat, sedikit lebih pelan seperti memberi nasihat sayang kepada anak';

function extractAudioBase64(json: any): string | null {
  const steps: any[] = Array.isArray(json?.steps) ? json.steps : [];
  for (let i = steps.length - 1; i >= 0; i--) {
    const content: any[] = Array.isArray(steps[i]?.content) ? steps[i].content : [];
    for (let j = content.length - 1; j >= 0; j--) {
      if (content[j]?.type === 'audio' && typeof content[j]?.data === 'string') {
        return content[j].data;
      }
    }
  }
  // Fallback for alternative response shapes
  const alt = json?.output_audio?.data || json?.outputAudio?.data;
  return typeof alt === 'string' ? alt : null;
}

/** Calls Gemini TTS and returns base64-encoded WAV audio. */
export async function synthesizeGeminiSpeech(options: {
  apiKey: string;
  text: string;
  voice: string;
  style?: string;
}): Promise<string> {
  const { apiKey, text, voice, style = STORYTELLER_STYLE } = options;
  const key = apiKey.trim();
  if (!key) throw new Error('API Key Google Gemini belum diisi.');

  let lastError = 'Gagal membuat suara dari Google Gemini.';

  for (const model of TTS_MODELS) {
    try {
      const response = await fetch(
        'https://generativelanguage.googleapis.com/v1beta/interactions',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': key,
          },
          body: JSON.stringify({
            model,
            input: [
              {
                type: 'user_input',
                content: [
                  {
                    type: 'text',
                    text,
                    annotations: [{ type: 'speech_metadata', style }],
                  },
                ],
              },
            ],
            response_format: { type: 'audio' },
            generation_config: { speech_config: [{ voice }] },
          }),
        }
      );

      if (!response.ok) {
        let message = `HTTP ${response.status}`;
        try {
          const err = await response.json();
          if (err?.error?.message) message = err.error.message;
        } catch {
          // ignore
        }
        lastError = `Google Gemini TTS: ${message}`;
        // Bad key / quota will not be fixed by another model
        if (response.status === 400 || response.status === 401 || response.status === 403 || response.status === 429) {
          throw new Error(lastError);
        }
        continue;
      }

      const json = await response.json();
      const data = extractAudioBase64(json);
      if (data) return data;
      lastError = 'Google Gemini TTS tidak mengembalikan audio.';
    } catch (err: any) {
      lastError = err?.message || lastError;
      if (/Google Gemini TTS: /.test(lastError)) throw new Error(lastError);
    }
  }

  throw new Error(lastError);
}

function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

/** Turns base64 WAV into a playable URI for expo-audio (blob URL on web, cache file on native). */
export async function wavBase64ToPlayableUri(
  base64: string,
  fileKey: string
): Promise<string> {
  if (Platform.OS === 'web') {
    const blob = new Blob([base64ToBytes(base64) as BlobPart], { type: 'audio/wav' });
    return URL.createObjectURL(blob);
  }
  const { File, Paths } = require('expo-file-system');
  const safeName = `tts-${fileKey.replace(/[^a-zA-Z0-9_-]/g, '_')}.wav`;
  const file = new File(Paths.cache, safeName);
  try {
    if (file.exists) file.delete();
  } catch {
    // ignore
  }
  file.create();
  await file.write(base64ToBytes(base64));
  return file.uri;
}

/** Short sample for the "Coba Suara" button in settings. */
export async function playVoicePreview(apiKey: string, voice: string) {
  const { createAudioPlayer } = require('expo-audio');
  const base64 = await synthesizeGeminiSpeech({
    apiKey,
    voice,
    text: 'Halo, teman kecil! <short pause> Yuk, kita dengarkan dongeng seru hari ini bersama-sama.',
  });
  const uri = await wavBase64ToPlayableUri(base64, `preview-${voice}`);
  const player = createAudioPlayer({ uri });
  player.play();
  return player;
}

import { Story } from '../types/story';

const KEYWORD_EMOJI: [RegExp, string][] = [
  [/timun/i, '🥒'],
  [/keong/i, '🐚'],
  [/kunang|bintang/i, '✨'],
  [/kancil|rusa/i, '🦌'],
  [/bulan|awan|mimpi|tidur/i, '🌙'],
  [/kereta/i, '🚂'],
  [/momotaro|persik/i, '🍑'],
  [/tupai/i, '🐿️'],
  [/gabus|ikan|nelayan|lumba/i, '🐟'],
  [/toba|danau/i, '🏞️'],
  [/malin|kapal|perahu|boat/i, '⛵'],
  [/sangkuriang|tangkuban/i, '⛰️'],
  [/prambanan|candi|jonggrang/i, '🛕'],
  [/lutung|monyet|kera/i, '🐒'],
  [/ayam|cindelaras/i, '🐓'],
  [/bawang/i, '🧅'],
  [/pinokio/i, '🤥'],
  [/hansel|gretel/i, '🍬'],
  [/cinderella|sepatu/i, '👠'],
  [/salju|kurcaci/i, '❄️'],
  [/aladdin|lampu/i, '🧞'],
  [/naga/i, '🐉'],
  [/kelinci/i, '🐰'],
  [/burung|cenderawasih/i, '🦜'],
  [/putri|mandalika/i, '👸'],
  [/batu/i, '🪨'],
];

const CATEGORY_EMOJI: Record<string, string> = {
  Nusantara: '🏝️',
  Fabel: '🦊',
  Dunia: '🏰',
  'Pengantar Tidur': '🌙',
};

export function getStoryEmoji(story: Pick<Story, 'title' | 'category'>): string {
  for (const [pattern, emoji] of KEYWORD_EMOJI) {
    if (pattern.test(story.title)) return emoji;
  }
  return CATEGORY_EMOJI[story.category] || '📖';
}

export function getCategoryEmoji(category: string): string {
  if (category === 'Semua') return '🌈';
  return CATEGORY_EMOJI[category] || '📖';
}

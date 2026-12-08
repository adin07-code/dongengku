import {
  AppSettings,
  Story,
  StoryCategory,
  SyncResult,
} from '../types/story';
import { CATEGORY_GRADIENTS } from '../theme/colors';
import {
  estimateReadingMinutes,
  getDayOfYearSeed,
  getTodayDateString,
} from '../utils/dateUtils';

interface WikiFolkloreEntry {
  wikiTitle: string;
  displayTitle: string;
  category: StoryCategory;
  origin: string;
  moral: string;
  iconName: string;
}

const INTERNET_FOLKLORE_CATALOG: WikiFolkloreEntry[] = [
  {
    wikiTitle: 'Bawang Merah dan Bawang Putih',
    displayTitle: 'Bawang Merah dan Bawang Putih',
    category: 'Nusantara',
    origin: 'Riau / Nusantara',
    moral: 'Kebaikan hati, kesabaran, dan kejujuran akan selalu membuahkan balasan yang indah.',
    iconName: 'flower',
  },
  {
    wikiTitle: 'Malin Kundang',
    displayTitle: 'Legenda Malin Kundang',
    category: 'Nusantara',
    origin: 'Sumatera Barat',
    moral: 'Selalu hormati, sayangi, dan ingat jasa orang tua setinggi apa pun kesuksesan kita.',
    iconName: 'boat',
  },
  {
    wikiTitle: 'Sangkuriang',
    displayTitle: 'Legenda Sangkuriang dan Tangkuban Perahu',
    category: 'Nusantara',
    origin: 'Jawa Barat',
    moral: 'Kejujuran dan pengendalian emosi membantu kita mengambil keputusan yang bijaksana.',
    iconName: 'trail-sign',
  },
  {
    wikiTitle: 'Roro Jonggrang',
    displayTitle: 'Kisah Roro Jonggrang dan Candi Prambanan',
    category: 'Nusantara',
    origin: 'Yogyakarta & Jawa Tengah',
    moral: 'Ketulusan hati jauh lebih berharga daripada memaksakan kehendak kepada orang lain.',
    iconName: 'business',
  },
  {
    wikiTitle: 'Lutung Kasarung',
    displayTitle: 'Lutung Kasarung dan Purbasari',
    category: 'Nusantara',
    origin: 'Jawa Barat (Sunda)',
    moral: 'Jangan menilai seseorang dari penampilan luarnya saja, karena kebaikan sejati ada di dalam hati.',
    iconName: 'leaf',
  },
  {
    wikiTitle: 'Cindelaras',
    displayTitle: 'Cindelaras dan Ayam Jantan Ajaib',
    category: 'Nusantara',
    origin: 'Jawa Timur',
    moral: 'Kebenaran dan ketulusan hati pada akhirnya akan selalu terungkap dengan terang.',
    iconName: 'sunny',
  },
  {
    wikiTitle: 'Jaka Tarub',
    displayTitle: 'Kisah Jaka Tarub dan Nawang Wulan',
    category: 'Nusantara',
    origin: 'Jawa Tengah',
    moral: 'Kepercayaan dan kejujuran adalah dasar terpenting dalam menjaga hubungan baik.',
    iconName: 'sparkles',
  },
  {
    wikiTitle: 'Ande-Ande Lumut',
    displayTitle: 'Ande-Ande Lumut dan Klenting Kuning',
    category: 'Nusantara',
    origin: 'Jawa Timur',
    moral: 'Menjaga kehormatan diri dan tetap rendah hati membawa kebaikan di masa depan.',
    iconName: 'ribbon',
  },
  {
    wikiTitle: 'Putri Mandalika',
    displayTitle: 'Legenda Putri Mandalika di Lombok',
    category: 'Nusantara',
    origin: 'Nusa Tenggara Barat',
    moral: 'Rela berkorban demi kerukunan dan kedamaian bersama adalah sifat yang sangat mulia.',
    iconName: 'water',
  },
  {
    wikiTitle: 'Legenda Batu Menangis',
    displayTitle: 'Legenda Batu Menangis',
    category: 'Nusantara',
    origin: 'Kalimantan Barat',
    moral: 'Jangan pernah malu mengakui dan menyayangi orang tua yang telah membesarkan kita.',
    iconName: 'heart',
  },
  {
    wikiTitle: 'Sang Kancil',
    displayTitle: 'Kisah Kecerdikan Sang Kancil',
    category: 'Fabel',
    origin: 'Fabel Nusantara',
    moral: 'Gunakan kecerdasan untuk menyelesaikan masalah dengan bijak, bukan untuk merugikan teman.',
    iconName: 'paw',
  },
  {
    wikiTitle: 'Pinokio',
    displayTitle: 'Petualangan Pinokio si Boneka Kayu',
    category: 'Dunia',
    origin: 'Dongeng Italia',
    moral: 'Selalu berkata jujur dan patuh pada nasihat baik orang tua membuat kita tumbuh menjadi anak hebat.',
    iconName: 'happy',
  },
  {
    wikiTitle: 'Hansel dan Gretel',
    displayTitle: 'Hansel dan Gretel di Hutan',
    category: 'Dunia',
    origin: 'Dongeng Jerman',
    moral: 'Kasih sayang kakak beradik dan ketenangan berpikir membantu kita keluar dari kesulitan.',
    iconName: 'compass',
  },
  {
    wikiTitle: 'Cinderella',
    displayTitle: 'Kisah Cinderella dan Sepatu Kaca',
    category: 'Dunia',
    origin: 'Dongeng Dunia',
    moral: 'Tetaplah berhati lembut, rajin, dan penuh harapan meskipun menghadapi tantangan.',
    iconName: 'star',
  },
  {
    wikiTitle: 'Putri Salju',
    displayTitle: 'Putri Salju dan Tujuh Kurcaci',
    category: 'Dunia',
    origin: 'Dongeng Eropa',
    moral: 'Keramahan dan saling membantu mendatangkan sahabat-sahabat yang tulus menyayangi kita.',
    iconName: 'snow',
  },
  {
    wikiTitle: 'Batu Gantung',
    displayTitle: 'Legenda Batu Gantung Danau Toba',
    category: 'Nusantara',
    origin: 'Sumatera Utara',
    moral: 'Komunikasi yang hangat dan saling mendengarkan dalam keluarga sangatlah berharga.',
    iconName: 'earth',
  },
  {
    wikiTitle: 'Asal-usul Banyuwangi',
    displayTitle: 'Legenda Asal-Usul Banyuwangi',
    category: 'Nusantara',
    origin: 'Jawa Timur',
    moral: 'Jangan mudah percaya kabar yang belum pasti kebenarannya tanpa memeriksa terlebih dahulu.',
    iconName: 'rose',
  },
  {
    wikiTitle: 'Aladdin',
    displayTitle: 'Aladdin dan Lampu Ajaib',
    category: 'Dunia',
    origin: 'Kisah 1001 Malam',
    moral: 'Kekayaan sejati bukan berasal dari sihir, melainkan dari hati yang jujur dan dermawan.',
    iconName: 'flame',
  },
];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
}

function normalizeCategory(raw?: string): StoryCategory {
  if (!raw) return 'Nusantara';
  const lower = raw.toLowerCase();
  if (lower.includes('fabel') || lower.includes('hewan')) return 'Fabel';
  if (lower.includes('tidur') || lower.includes('malam') || lower.includes('sleep')) {
    return 'Pengantar Tidur';
  }
  if (lower.includes('dunia') || lower.includes('eropa') || lower.includes('jepang')) {
    return 'Dunia';
  }
  return 'Nusantara';
}

function getGradientForCategory(category: StoryCategory): [string, string] {
  return CATEGORY_GRADIENTS[category] || ['#1E3A8A', '#7C3AED'];
}

function cleanWikiExtractToParagraphs(rawExtract: string, title: string): string[] {
  const cleaned = rawExtract
    .replace(/==+[^=]+==+/g, '\n')
    .replace(/\[\d+\]/g, '')
    .replace(/\s+\n/g, '\n')
    .trim();

  const rawParagraphs = cleaned
    .split(/\n+/)
    .map((p) => p.trim())
    .filter((p) => p.length >= 45 && !p.toLowerCase().startsWith('lihat pula') && !p.toLowerCase().startsWith('referensi'));

  const selected: string[] = [];
  for (const para of rawParagraphs) {
    if (selected.length >= 7) break;
    // Split overly long paragraphs into gentle reading chunks
    if (para.length > 420) {
      const sentences = para.match(/[^.!?]+[.!?]+/g) || [para];
      let chunk = '';
      for (const s of sentences) {
        if ((chunk + ' ' + s).trim().length > 320 && chunk.length > 100) {
          selected.push(chunk.trim());
          chunk = s.trim();
          if (selected.length >= 7) break;
        } else {
          chunk = (chunk + ' ' + s).trim();
        }
      }
      if (chunk && selected.length < 7) selected.push(chunk.trim());
    } else {
      selected.push(para);
    }
  }

  if (selected.length === 0) {
    return [
      `Kisah ${title} merupakan salah satu cerita rakyat yang dicintai banyak generasi dan kaya akan nilai kebaikan.`,
    ];
  }

  return selected;
}

async function queryWikipediaPage(title: string): Promise<any | null> {
  const queryUrl = `https://id.wikipedia.org/w/api.php?action=query&prop=extracts|info&inprop=url&explaintext=1&redirects=1&titles=${encodeURIComponent(
    title
  )}&format=json&origin=*`;

  const response = await fetch(queryUrl);
  if (!response.ok) {
    throw new Error(`Gagal mengambil cerita dari internet (HTTP ${response.status}).`);
  }

  const data = await response.json();
  const pages = data?.query?.pages || {};
  const pageKey = Object.keys(pages)[0];
  const page = pages[pageKey];

  if (!page || page.missing !== undefined || !page.extract) {
    return null;
  }
  return page;
}

async function searchWikipediaTitle(keyword: string): Promise<string | null> {
  const searchUrl = `https://id.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(
    keyword
  )}&srlimit=5&format=json&origin=*`;
  const searchRes = await fetch(searchUrl);
  if (!searchRes.ok) {
    throw new Error(`Koneksi ke internet gagal (HTTP ${searchRes.status}).`);
  }
  const searchData = await searchRes.json();
  const hits = searchData?.query?.search || [];
  return hits.length > 0 ? hits[0].title : null;
}

/**
 * 1. INTERNET LIVE FOLKLORE (Wikipedia Indonesia API - CORS enabled, zero API key required)
 */
export async function fetchInternetFolkloreStory(
  existingIds: Set<string>,
  customKeyword?: string
): Promise<Story> {
  const todayStr = getTodayDateString();
  let page: any = null;
  let meta: Partial<WikiFolkloreEntry> = {};

  if (customKeyword && customKeyword.trim().length > 0) {
    const kw = customKeyword.trim();
    const matchedTitle =
      (await searchWikipediaTitle(`${kw} cerita rakyat OR dongeng OR legenda`)) ||
      (await searchWikipediaTitle(kw));

    if (!matchedTitle) {
      throw new Error(`Tidak ditemukan dongeng tentang "${kw}" di internet.`);
    }

    page = await queryWikipediaPage(matchedTitle);
    if (!page) {
      throw new Error(`Artikel "${matchedTitle}" belum tersedia di Wikipedia Indonesia.`);
    }

    meta = {
      wikiTitle: page.title,
      displayTitle: page.title,
      category: 'Nusantara',
      origin: 'Sumber Internet (Wikipedia ID)',
      moral:
        'Setiap kisah rakyat menyimpan pelajaran berharga tentang kebaikan, keberanian, dan kebijaksanaan.',
      iconName: 'globe',
    };
  } else {
    // Pick a fresh folklore entry for today that hasn't been imported yet,
    // with automatic Wikipedia search fallback if an exact title differs
    const seed = getDayOfYearSeed(todayStr);
    const ordered = [
      ...INTERNET_FOLKLORE_CATALOG.slice(seed % INTERNET_FOLKLORE_CATALOG.length),
      ...INTERNET_FOLKLORE_CATALOG.slice(0, seed % INTERNET_FOLKLORE_CATALOG.length),
    ];

    const candidates = ordered.filter(
      (entry) => !existingIds.has(`wiki-${slugify(entry.wikiTitle)}`)
    );
    const tryList = candidates.length > 0 ? candidates.slice(0, 4) : [ordered[0]];

    for (const entry of tryList) {
      let fetched = await queryWikipediaPage(entry.wikiTitle);
      if (!fetched) {
        const fallbackTitle = await searchWikipediaTitle(
          `${entry.wikiTitle} cerita rakyat OR dongeng`
        );
        if (fallbackTitle) {
          fetched = await queryWikipediaPage(fallbackTitle);
        }
      }
      if (fetched) {
        page = fetched;
        meta = entry;
        break;
      }
    }

    if (!page) {
      throw new Error('Belum berhasil menemukan artikel cerita rakyat baru dari internet.');
    }
  }

  const paragraphs = cleanWikiExtractToParagraphs(page.extract, meta.displayTitle || page.title);
  const category = meta.category || 'Nusantara';
  const summary =
    paragraphs[0].length > 165 ? `${paragraphs[0].slice(0, 162).trim()}...` : paragraphs[0];

  return {
    id: `wiki-${slugify(meta.wikiTitle || page.title)}`,
    title: meta.displayTitle || page.title,
    category,
    origin: meta.origin || 'Cerita Rakyat Internet',
    ageGroup: '5–10 Tahun',
    readingMinutes: estimateReadingMinutes(paragraphs),
    summary,
    paragraphs,
    moral:
      meta.moral ||
      'Ambil nilai-nilai kebaikan, kejujuran, dan kasih sayang dari setiap kisah yang kita baca.',
    source: 'Internet Live',
    sourceUrl:
      page.fullurl || `https://id.wikipedia.org/wiki/${encodeURIComponent(page.title)}`,
    publishedDate: todayStr,
    isDailyPick: true,
    gradient: getGradientForCategory(category),
    iconName: meta.iconName || 'globe',
  };
}

/**
 * 2. GOOGLE GEMINI AI (with optional Google Search Grounding)
 * Generates a brand-new original Indonesian fairy tale daily or on-demand!
 */
export async function generateGeminiStory(options: {
  apiKey: string;
  topic?: string;
  category?: StoryCategory;
  useGoogleSearchGrounding?: boolean;
  existingTitles?: string[];
}): Promise<Story> {
  const { apiKey, topic, category, useGoogleSearchGrounding, existingTitles = [] } = options;
  const trimmedKey = apiKey.trim();
  if (!trimmedKey) {
    throw new Error(
      'API Key Google Gemini belum diisi. Masukkan API Key di menu Koneksi & Pengaturan.'
    );
  }

  const todayStr = getTodayDateString();
  const avoidList = existingTitles.slice(0, 12).join(', ');

  const promptText = topic
    ? `Kamu adalah pendongeng anak profesional Indonesia yang hangat dan imajinatif.
Buatlah 1 cerita dongeng anak berbahasa Indonesia yang baru, ramah anak, penuh kehangatan, dan cocok dibacakan dengan suara lantang (Text-to-Speech) berdasarkan topik: "${topic}".
${category ? `Kategori yang diinginkan: ${category}.` : ''}
Jangan ulangi judul berikut: ${avoidList || '-'}.`
    : `Kamu adalah pendongeng anak profesional Indonesia.
Hari ini tanggal ${todayStr}. Buatlah 1 cerita dongeng harian BARU berbahasa Indonesia yang unik, hangat, edukatif, dan cocok dibacakan sebagai dongeng hari ini untuk anak-anak.
${useGoogleSearchGrounding ? 'Kamu boleh mencari inspirasi cerita rakyat Nusantara, fabel, atau legenda dunia yang ramah anak lewat Google Search lalu mengolahnya menjadi dongeng yang hangat untuk anak.' : ''}
Jangan ulangi judul berikut: ${avoidList || '-'}.`;

  const formatInstruction = `
Kembalikan HANYA JSON valid (tanpa teks tambahan di luar JSON) dengan struktur persis berikut:
{
  "title": "Judul dongeng yang menarik",
  "category": "Nusantara" | "Fabel" | "Dunia" | "Pengantar Tidur",
  "origin": "Asal kisah atau tema (contoh: Dongeng Nusantara / Fabel Hutan / Kisah Pengantar Tidur)",
  "ageGroup": "3–8 Tahun",
  "summary": "Ringkasan menarik maksimal 2 kalimat",
  "paragraphs": [
    "Paragraf 1 pembuka yang hangat...",
    "Paragraf 2...",
    "Paragraf 3...",
    "Paragraf 4...",
    "Paragraf 5...",
    "Paragraf 6 penutup yang menenangkan..."
  ],
  "moral": "Satu kalimat pesan moral positif untuk anak"
}
Pastikan ada 6 sampai 7 paragraf dengan bahasa Indonesia yang mengalir indah dan mudah dipahami anak.`;

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
    trimmedKey
  )}`;

  const body: Record<string, unknown> = {
    contents: [
      {
        parts: [{ text: `${promptText}\n${formatInstruction}` }],
      },
    ],
    generationConfig: {
      temperature: 0.9,
      maxOutputTokens: 2048,
    },
  };

  if (useGoogleSearchGrounding) {
    body.tools = [{ google_search: {} }];
  } else {
    (body.generationConfig as Record<string, unknown>).responseMimeType =
      'application/json';
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    let errMsg = `Google Gemini API error (HTTP ${response.status})`;
    try {
      const errJson = await response.json();
      if (errJson?.error?.message) {
        errMsg = `Google Gemini: ${errJson.error.message}`;
      }
    } catch {
      // ignore parse error
    }
    throw new Error(errMsg);
  }

  const data = await response.json();
  const rawText: string =
    data?.candidates?.[0]?.content?.parts
      ?.map((p: { text?: string }) => p.text || '')
      .join('\n') || '';

  if (!rawText.trim()) {
    throw new Error('Google Gemini tidak mengembalikan teks cerita. Silakan coba lagi.');
  }

  const parsed = extractJsonObject(rawText);
  if (!parsed || !parsed.title || !Array.isArray(parsed.paragraphs)) {
    throw new Error('Format cerita dari Google Gemini tidak terbaca. Silakan coba lagi.');
  }

  const resolvedCategory = normalizeCategory(parsed.category || category);
  const paragraphs = parsed.paragraphs
    .map((p: unknown) => String(p).trim())
    .filter(Boolean);

  if (paragraphs.length === 0) {
    throw new Error('Paragraf cerita kosong dari Google Gemini.');
  }

  return {
    id: `gemini-${todayStr}-${slugify(parsed.title)}-${Date.now().toString(36).slice(-4)}`,
    title: String(parsed.title).trim(),
    category: resolvedCategory,
    origin: String(parsed.origin || 'Kreasi Google Gemini AI').trim(),
    ageGroup: String(parsed.ageGroup || '3–8 Tahun').trim(),
    readingMinutes: estimateReadingMinutes(paragraphs),
    summary: String(parsed.summary || paragraphs[0].slice(0, 150)).trim(),
    paragraphs,
    moral: String(
      parsed.moral || 'Selalu berbuat baik, jujur, dan menyayangi sesama.'
    ).trim(),
    source: 'Google Gemini AI',
    publishedDate: todayStr,
    isDailyPick: true,
    gradient: getGradientForCategory(resolvedCategory),
    iconName: 'sparkles',
  };
}

function extractJsonObject(raw: string): Record<string, any> | null {
  try {
    return JSON.parse(raw);
  } catch {
    // Strip markdown code fences if Gemini returned ```json ... ```
    const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenced && fenced[1]) {
      try {
        return JSON.parse(fenced[1].trim());
      } catch {
        // continue
      }
    }
    const firstBrace = raw.indexOf('{');
    const lastBrace = raw.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      try {
        return JSON.parse(raw.slice(firstBrace, lastBrace + 1));
      } catch {
        return null;
      }
    }
    return null;
  }
}

/**
 * 3. GOOGLE SHEETS LIVE SYNC
 * Accepts normal Google Sheets URL or published CSV URL!
 */
export function resolveGoogleSheetsCsvUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';
  if (trimmed.includes('output=csv') || trimmed.includes('format=csv') || trimmed.includes('tqx=out:csv')) {
    return trimmed;
  }
  const sheetIdMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (sheetIdMatch && sheetIdMatch[1]) {
    const gidMatch = trimmed.match(/gid=(\d+)/);
    const gidParam = gidMatch ? `&gid=${gidMatch[1]}` : '';
    return `https://docs.google.com/spreadsheets/d/${sheetIdMatch[1]}/gviz/tq?tqx=out:csv${gidParam}`;
  }
  return trimmed;
}

function parseCsvRows(csvText: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const char = csvText[i];
    const next = csvText[i + 1];

    if (inQuotes) {
      if (char === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        cell += char;
      }
    } else {
      if (char === '"') {
        inQuotes = true;
      } else if (char === ',') {
        row.push(cell.trim());
        cell = '';
      } else if (char === '\r' && next === '\n') {
        row.push(cell.trim());
        rows.push(row);
        row = [];
        cell = '';
        i++;
      } else if (char === '\n') {
        row.push(cell.trim());
        rows.push(row);
        row = [];
        cell = '';
      } else {
        cell += char;
      }
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell.trim());
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.length > 0));
}

export async function fetchGoogleSheetsStories(rawUrl: string): Promise<Story[]> {
  const csvUrl = resolveGoogleSheetsCsvUrl(rawUrl);
  if (!csvUrl) return [];

  const response = await fetch(csvUrl);
  if (!response.ok) {
    throw new Error(
      `Gagal mengakses Google Sheets (HTTP ${response.status}). Pastikan akses publik "Anyone with the link" atau "Publish to web (CSV)" sudah aktif.`
    );
  }

  const text = await response.text();
  if (text.trim().startsWith('<!DOCTYPE html') || text.trim().startsWith('<html')) {
    throw new Error(
      'Link Google Sheets masih privat. Ubah aksesnya menjadi publik atau Publish to Web sebagai CSV.'
    );
  }

  const rows = parseCsvRows(text);
  if (rows.length < 2) {
    throw new Error('Google Sheets kosong atau belum memiliki baris cerita.');
  }

  const headers = rows[0].map((h) => h.toLowerCase().replace(/\s+/g, '_'));
  const findCol = (candidates: string[]) =>
    headers.findIndex((h) => candidates.some((c) => h.includes(c)));

  const idxTitle = findCol(['judul', 'title', 'nama']);
  const idxCategory = findCol(['kategori', 'category']);
  const idxOrigin = findCol(['asal', 'origin', 'daerah']);
  const idxAge = findCol(['usia', 'age']);
  const idxSummary = findCol(['ringkasan', 'summary', 'sinopsis']);
  const idxContent = findCol(['isi', 'cerita', 'content', 'paragraf', 'body']);
  const idxMoral = findCol(['moral', 'hikmah', 'pesan']);
  const idxDate = findCol(['tanggal', 'date']);

  if (idxTitle === -1 || idxContent === -1) {
    throw new Error(
      'Header Google Sheets minimal harus memiliki kolom "judul" dan "isi".'
    );
  }

  const todayStr = getTodayDateString();
  const stories: Story[] = [];

  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const title = r[idxTitle]?.trim();
    const rawContent = r[idxContent]?.trim();
    if (!title || !rawContent) continue;

    const paragraphs = rawContent
      .split(/\n\n+|\|\|/)
      .map((p) => p.trim())
      .filter(Boolean);

    if (paragraphs.length === 0) continue;

    const category = normalizeCategory(idxCategory >= 0 ? r[idxCategory] : undefined);
    const summary =
      (idxSummary >= 0 && r[idxSummary]?.trim()) ||
      (paragraphs[0].length > 160 ? `${paragraphs[0].slice(0, 157)}...` : paragraphs[0]);

    stories.push({
      id: `gsheet-${slugify(title)}`,
      title,
      category,
      origin: (idxOrigin >= 0 && r[idxOrigin]?.trim()) || 'Google Sheets',
      ageGroup: (idxAge >= 0 && r[idxAge]?.trim()) || '4–9 Tahun',
      readingMinutes: estimateReadingMinutes(paragraphs),
      summary,
      paragraphs,
      moral:
        (idxMoral >= 0 && r[idxMoral]?.trim()) ||
        'Setiap cerita membawa pelajaran kebaikan untuk kehidupan sehari-hari.',
      source: 'Google Sheets',
      sourceUrl: rawUrl.trim(),
      publishedDate: (idxDate >= 0 && r[idxDate]?.trim()) || todayStr,
      gradient: getGradientForCategory(category),
      iconName: 'cloud-done',
    });
  }

  return stories;
}

/**
 * 4. CUSTOM INTERNET JSON FEED SYNC
 */
export async function fetchCustomJsonFeedStories(feedUrl: string): Promise<Story[]> {
  const trimmed = feedUrl.trim();
  if (!trimmed) return [];

  const response = await fetch(trimmed);
  if (!response.ok) {
    throw new Error(`Feed JSON gagal dimuat (HTTP ${response.status}).`);
  }

  const json = await response.json();
  const items: any[] = Array.isArray(json)
    ? json
    : Array.isArray(json?.stories)
      ? json.stories
      : [];

  const todayStr = getTodayDateString();
  const stories: Story[] = [];

  for (const item of items) {
    const title = String(item?.title || item?.judul || '').trim();
    const rawBody = item?.paragraphs || item?.isi || item?.content;
    if (!title || !rawBody) continue;

    const paragraphs: string[] = Array.isArray(rawBody)
      ? rawBody.map((p) => String(p).trim()).filter(Boolean)
      : String(rawBody)
          .split(/\n\n+|\|\|/)
          .map((p) => p.trim())
          .filter(Boolean);

    if (paragraphs.length === 0) continue;

    const category = normalizeCategory(item?.category || item?.kategori);
    stories.push({
      id: item?.id ? String(item.id) : `feed-${slugify(title)}`,
      title,
      category,
      origin: String(item?.origin || item?.asal || 'Feed Internet').trim(),
      ageGroup: String(item?.ageGroup || item?.usia || '4–9 Tahun').trim(),
      readingMinutes: estimateReadingMinutes(paragraphs),
      summary: String(
        item?.summary || item?.ringkasan || paragraphs[0].slice(0, 160)
      ).trim(),
      paragraphs,
      moral: String(
        item?.moral ||
          item?.pesan_moral ||
          'Kebaikan dan keberanian akan selalu menerangi langkah kita.'
      ).trim(),
      source: 'Feed Online',
      sourceUrl: trimmed,
      publishedDate: String(item?.publishedDate || item?.tanggal || todayStr),
      gradient: getGradientForCategory(category),
      iconName: 'wifi',
    });
  }

  return stories;
}

/**
 * 5. MASTER DAILY SYNC ORCHESTRATOR
 * Connects to configured Google / Internet sources and merges newly discovered stories.
 */
export async function syncDailyStoriesFromInternet(
  settings: AppSettings,
  existingStories: Story[],
  forceNewInternetStory: boolean = false
): Promise<SyncResult> {
  const existingIds = new Set(existingStories.map((s) => s.id));
  const existingTitles = existingStories.map((s) => s.title);
  const addedStories: Story[] = [];
  const sourcesChecked: string[] = [];
  const errors: string[] = [];
  const todayStr = getTodayDateString();

  const alreadyHasGeminiToday = existingStories.some(
    (s) => s.source === 'Google Gemini AI' && s.publishedDate === todayStr
  );

  // A. Google Gemini AI daily story (if API key configured)
  if (settings.geminiApiKey.trim() && (!alreadyHasGeminiToday || forceNewInternetStory)) {
    sourcesChecked.push('Google Gemini AI');
    try {
      const aiStory = await generateGeminiStory({
        apiKey: settings.geminiApiKey,
        useGoogleSearchGrounding: settings.useGoogleSearchGrounding,
        existingTitles,
      });
      if (!existingIds.has(aiStory.id)) {
        existingIds.add(aiStory.id);
        addedStories.push(aiStory);
      }
    } catch (err: any) {
      errors.push(err?.message || 'Gagal membuat cerita dari Google Gemini AI.');
    }
  }

  // B. Google Sheets sync (if URL configured)
  if (settings.googleSheetsUrl.trim()) {
    sourcesChecked.push('Google Sheets');
    try {
      const sheetStories = await fetchGoogleSheetsStories(settings.googleSheetsUrl);
      for (const s of sheetStories) {
        if (!existingIds.has(s.id)) {
          existingIds.add(s.id);
          addedStories.push(s);
        }
      }
    } catch (err: any) {
      errors.push(err?.message || 'Gagal sinkronisasi Google Sheets.');
    }
  }

  // C. Custom JSON Feed sync (if URL configured)
  if (settings.customFeedUrl.trim()) {
    sourcesChecked.push('Feed Online JSON');
    try {
      const feedStories = await fetchCustomJsonFeedStories(settings.customFeedUrl);
      for (const s of feedStories) {
        if (!existingIds.has(s.id)) {
          existingIds.add(s.id);
          addedStories.push(s);
        }
      }
    } catch (err: any) {
      errors.push(err?.message || 'Gagal sinkronisasi Feed Online.');
    }
  }

  // D. Internet Live Folklore (Wikipedia Indonesia) — always works without API key!
  const alreadyHasWikiToday = existingStories.some(
    (s) => s.source === 'Internet Live' && s.publishedDate === todayStr
  );
  if (!alreadyHasWikiToday || forceNewInternetStory || addedStories.length === 0) {
    sourcesChecked.push('Internet Live');
    try {
      const liveStory = await fetchInternetFolkloreStory(existingIds);
      if (!existingIds.has(liveStory.id)) {
        existingIds.add(liveStory.id);
        addedStories.push(liveStory);
      }
    } catch (err: any) {
      errors.push(err?.message || 'Gagal mengambil cerita terbaru dari Internet.');
    }
  }

  const syncedAt = new Date().toISOString();
  let summary = '';
  if (addedStories.length > 0) {
    summary = `${addedStories.length} dongeng baru berhasil diperbarui (${sourcesChecked.join(', ')})`;
  } else if (errors.length > 0) {
    summary = `Sinkronisasi sebagian gagal: ${errors[0]}`;
  } else {
    summary = `Semua cerita sudah paling baru (${sourcesChecked.join(', ')})`;
  }

  return {
    addedStories,
    sourcesChecked,
    errors,
    syncedAt,
    summary,
  };
}

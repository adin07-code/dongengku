export function getTodayDateString(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatIndonesianDate(dateStr?: string): string {
  const date = dateStr ? parseLocalDate(dateStr) : new Date();
  const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const months = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];
  return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

export function parseLocalDate(dateStr: string): Date {
  const parts = dateStr.split('-').map(Number);
  if (parts.length === 3 && !parts.some(isNaN)) {
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }
  return new Date();
}

export function getIndonesianGreeting(date: Date = new Date()): {
  greeting: string;
  subtitle: string;
  icon: 'sunny' | 'partly-sunny' | 'moon';
} {
  const hour = date.getHours();
  if (hour >= 5 && hour < 11) {
    return {
      greeting: 'Selamat Pagi',
      subtitle: 'Awali hari dengan dongeng penuh semangat',
      icon: 'sunny',
    };
  }
  if (hour >= 11 && hour < 15) {
    return {
      greeting: 'Selamat Siang',
      subtitle: 'Waktu santai menikmati kisah penuh hikmah',
      icon: 'sunny',
    };
  }
  if (hour >= 15 && hour < 18) {
    return {
      greeting: 'Selamat Sore',
      subtitle: 'Temani waktu sore dengan cerita seru',
      icon: 'partly-sunny',
    };
  }
  return {
    greeting: 'Selamat Malam',
    subtitle: 'Saatnya mendengarkan dongeng pengantar tidur',
    icon: 'moon',
  };
}

export function getDayOfYearSeed(dateStr: string = getTodayDateString()): number {
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = (hash * 31 + dateStr.charCodeAt(i)) % 100000;
  }
  return Math.abs(hash);
}

export function formatRelativeTime(isoString: string | null): string {
  if (!isoString) return 'Belum pernah disinkronkan';
  const now = Date.now();
  const then = new Date(isoString).getTime();
  if (isNaN(then)) return 'Baru saja';
  const diffSec = Math.max(0, Math.floor((now - then) / 1000));
  if (diffSec < 60) return 'Baru saja';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} menit lalu`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour} jam lalu`;
  const diffDay = Math.floor(diffHour / 24);
  return `${diffDay} hari lalu`;
}

export function estimateReadingMinutes(paragraphs: string[]): number {
  const wordCount = paragraphs.join(' ').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(wordCount / 110));
}

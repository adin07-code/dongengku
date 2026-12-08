import { Story } from '../types/story';
import { getDayOfYearSeed, getTodayDateString } from '../utils/dateUtils';

export const INITIAL_STORIES: Story[] = [
  {
    id: 'builtin-timun-mas',
    title: 'Timun Mas dan Benih Ajaib',
    category: 'Nusantara',
    origin: 'Jawa Tengah',
    ageGroup: '4–9 Tahun',
    readingMinutes: 4,
    summary:
      'Kisah keberanian seorang gadis kecil bernama Timun Mas yang cerdik menghadapi raksasa Buto Ijo berkat ketulusan dan doa sang ibu.',
    paragraphs: [
      'Dahulu kala di sebuah desa yang subur di Jawa Tengah, hiduplah seorang ibu yang baik hati bernama Mbok Srini. Setiap malam ia berdoa di bawah sinar rembulan agar dikaruniai seorang anak untuk menemaninya.',
      'Suatu hari, datanglah raksasa hijau bernama Buto Ijo yang memberinya sebutir biji mentimun bercahaya keemasan. "Tanamlah biji ini, kelak lahir seorang anak. Namun saat ia tumbuh besar, ia harus kembali padaku," ujar Buto Ijo dengan suara menggelegar.',
      'Mbok Srini menanam biji itu dengan penuh kasih sayang. Beberapa pekan kemudian, tumbuhlah buah mentimun berwarna emas berkilau. Saat dibelah dengan hati-hati, di dalamnya terbaring seorang bayi perempuan yang cantik jelita. Mbok Srini menamainya Timun Mas.',
      'Tahun demi tahun berlalu. Timun Mas tumbuh menjadi anak yang ceria, rajin membantu ibunya, dan sangat pemberani. Namun hari yang dikhawatirkan Mbok Srini pun tiba. Ia meminta nasihat seorang pertapa bijaksana yang memberinya empat bungkusan kecil: biji mentimun, jarum, garam, dan terasi.',
      'Ketika Buto Ijo datang menagih janji, Timun Mas berlari cepat menuju hutan. Saat raksasa hampir menyusulnya, ia menebarkan biji mentimun. Seketika sulur mentimun lebat melilit langkah Buto Ijo. Lalu ia menaburkan jarum yang berubah menjadi rumpun bambu rimbun, serta garam yang menjelma menjadi lautan luas.',
      'Terakhir, Timun Mas melemparkan bungkusan terasi yang seketika berubah menjadi telaga lumpur hangat yang dalam. Buto Ijo pun terjebak dan tak lagi bisa mengejarnya. Timun Mas segera pulang ke pelukan Mbok Srini.',
      'Sejak hari itu, Mbok Srini dan Timun Mas hidup tenteram dan bahagia bersama, selalu bersyukur atas keberanian dan kasih sayang yang melindungi mereka.',
    ],
    moral:
      'Keberanian, kecerdikan, dan kasih sayang keluarga mampu mengalahkan rintangan sebesar apa pun.',
    source: 'Koleksi Harian',
    publishedDate: '2026-01-01',
    gradient: ['#1E3A8A', '#7C3AED'],
    iconName: 'sparkles',
  },
  {
    id: 'builtin-kancil-bintang',
    title: 'Kancil dan Lentera Kunang-Kunang',
    category: 'Fabel',
    origin: 'Fabel Nusantara',
    ageGroup: '3–7 Tahun',
    readingMinutes: 3,
    summary:
      'Saat bulan tertutup awan gelap di hutan rimba, Si Kancil mengajak para kunang-kunang bekerja sama menerangi jalan pulang anak-anak rusa.',
    paragraphs: [
      'Suatu senja yang sejuk di Hutan Rimba Teduh, awan abu-abu tebal perlahan menutupi cahaya bulan. Jalan setapak menuju lembah menjadi gelap gulita, padahal dua anak rusa kecil masih tersesat mencari jalan pulang.',
      'Si Kancil yang sedang minum di tepi sungai mendengar tangisan lirih dari balik semak pakis. Ia segera menghampiri kedua anak rusa itu dan tersenyum ramah. "Jangan takut, aku akan mengantar kalian pulang ke ibu kalian," hibur Kancil.',
      'Namun malam semakin pekat dan akar-akar pohon sulit terlihat. Kancil berpikir sejenak, lalu teringat sahabat-sahabat kecilnya di tepi rawa: kawanan kunang-kunang yang pemalu.',
      'Kancil menghampiri mereka dan berkata lembut, "Wahai kunang-kunang, cahaya satu ekor mungkin tampak kecil. Namun jika kalian terbang bersama membentuk barisan, kalian akan menjadi lentera terindah di hutan ini!"',
      'Mendengar pujian tulus itu, ratusan kunang-kunang mengepakkan sayapnya dengan gembira. Cahaya kuning keemasan mereka menyatu, berkelip indah seperti sungai bintang yang menari di udara.',
      'Dipandu barisan lentera kunang-kunang, Si Kancil dan kedua anak rusa berjalan dengan aman hingga tiba di padang rumput tempat Ibu Rusa menanti dengan haru. Seluruh penghuni hutan bertepuk tangan memuji kebaikan mereka.',
    ],
    moral:
      'Kebaikan kecil yang dilakukan bersama-sama akan menciptakan cahaya besar bagi orang lain.',
    source: 'Koleksi Harian',
    publishedDate: '2026-01-02',
    gradient: ['#065F46', '#0D9488'],
    iconName: 'leaf',
  },
  {
    id: 'builtin-bulan-mengantuk',
    title: 'Awan Kecil yang Menjaga Bulan Tidur',
    category: 'Pengantar Tidur',
    origin: 'Kisah Pengantar Tidur',
    ageGroup: '2–6 Tahun',
    readingMinutes: 3,
    summary:
      'Cerita lembut tentang Nube, awan kapas kecil yang membuatkan selimut hangat dari cahaya bintang agar Bulan bisa beristirahat dengan tenang.',
    paragraphs: [
      'Tinggi di langit malam yang biru tua, ada sebutir awan kecil bernama Nube. Tubuhnya selembut kapas dan ia sangat suka mendengarkan nyanyian angin malam yang berhembus pelan.',
      'Malam itu, Nube melihat Bulan Sabit menguap panjang. "Mengapa kau tampak lelah, Bulan?" tanya Nube dengan suara berbisik lembut.',
      '"Aku sudah menerangi para pelaut, pepohonan, dan anak-anak di bumi sepanjang malam," jawab Bulan sambil tersenyum tenang. "Mataku mulai terasa berat, tapi langit terasa sedikit dingin."',
      'Nube segera melayang pelan mengelilingi Bulan. Ia memanggil tiga bintang kecil yang ramah untuk menyanyikan lagu nina bobo yang sangat pelan. Ting... tung... ting... seperti tetes embun di daun teratai.',
      'Nube kemudian membentangkan tubuh kapasnya di sisi Bulan seperti bantal yang empuk dan hangat. Perlahan, kelopak mata Bulan terpejam. Cahayanya meredup menjadi sinar perak yang menenangkan seluruh kamar anak-anak di bumi.',
      'Angin malam pun berbisik pelan, "Selamat tidur, Bulan. Selamat tidur, Nube. Dan selamat tidur untuk anak manis yang sedang mendengarkan cerita ini."',
    ],
    moral:
      'Beristirahat dengan tenang di malam hari membuat kita bangun esok pagi dengan hati yang segar dan bahagia.',
    source: 'Koleksi Harian',
    publishedDate: '2026-01-03',
    gradient: ['#1E1B4B', '#3730A3'],
    iconName: 'moon',
  },
  {
    id: 'builtin-keong-mas',
    title: 'Keong Mas di Tepian Sungai',
    category: 'Nusantara',
    origin: 'Jawa Timur',
    ageGroup: '4–9 Tahun',
    readingMinutes: 4,
    summary:
      'Putri Candra Kirana yang diubah menjadi keong emas menemukan kehangatan di rumah Mbok Rondo yang sabar dan tulus menolong sesama.',
    paragraphs: [
      'Di Kerajaan Daha yang makmur, hiduplah seorang putri berhati lembut bernama Dewi Candra Kirana. Ia dikenal gemar menolong rakyat kecil dan sangat mencintai keindahan alam.',
      'Suatu hari, karena rasa iri seorang penyihir jahat, Dewi Candra Kirana dikutuk menjadi seekor keong bercangkang emas berkilau dan dihanyutkan ke sungai yang mengalir jauh hingga ke Desa Dadapan.',
      'Di desa itu, seorang nenek sederhana bernama Mbok Rondo sedang mencari ikan dengan jala tuanya. Betapa terkejutnya ia saat menemukan keong berwarna emas di antara bebatuan sungai. Dengan lembut, ia membawa keong itu pulang dan merawatnya dalam tempayan air bersih.',
      'Keesokan harinya, ketika Mbok Rondo pulang dari sungai, sebuah keajaiban terjadi! Rumah kayunya sudah bersih berkilau dan di atas meja terhidang makanan hangat yang lezat. Kejadian itu terus berulang setiap hari.',
      'Karena penasaran, Mbok Rondo mengintip dari balik pintu. Ia melihat cahaya lembut memancar dari tempayan, lalu muncullah Dewi Candra Kirana yang sedang memasak dengan senyum tulus. Mbok Rondo pun menyapanya dengan penuh kasih sayang.',
      'Tak lama kemudian, Pangeran Raden Inu Kertapati yang setia mencari tunangannya tiba di Desa Dadapan. Begitu mereka bertemu kembali, kutukan sihir pun sirna seketika. Dewi Candra Kirana tidak lupa mengajak Mbok Rondo yang baik hati untuk hidup bahagia bersama di istana.',
    ],
    moral:
      'Kebaikan hati yang tulus tanpa mengharap imbalan akan selalu membawa kebahagiaan yang tak terduga.',
    source: 'Koleksi Harian',
    publishedDate: '2026-01-04',
    gradient: ['#92400E', '#D97706'],
    iconName: 'star',
  },
  {
    id: 'builtin-momotaro',
    title: 'Momotaro, Anak dari Buah Persik',
    category: 'Dunia',
    origin: 'Dongeng Jepang',
    ageGroup: '4–9 Tahun',
    readingMinutes: 4,
    summary:
      'Petualangan Momotaro yang ramah bersama sahabat anjing, monyet, dan burung pegar dalam menjaga kedamaian desa tercinta.',
    paragraphs: [
      'Di sebuah desa pegunungan yang damai di Jepang, hiduplah sepasang kakek dan nenek yang sangat penyayang. Suatu pagi, saat sang nenek mencuci di sungai jernih, hanyutlah sebutir buah persik raksasa berwarna merah muda cerah.',
      'Ketika buah persik itu dibelah di rumah, muncullah seorang anak laki-laki yang sehat dan ceria. Kakek dan nenek sangat gembira lalu menamainya Momotaro, yang berarti Anak Persik.',
      'Momotaro tumbuh menjadi anak yang kuat, sopan, dan suka menolong tetangga. Suatu hari, ia mendengar desa-desa di sekitar pantai sering diganggu oleh para raksasa jahil dari Pulau Oni yang mengambil hasil panen warga.',
      'Berbekal kue ketan buatan nenek yang lezat, Momotaro berpamitan untuk mengajak para raksasa itu bertobat dan mengembalikan barang warga. Di tengah perjalanan, ia berbagi kue dengan seekor anjing setia, seekor monyet cerdik, dan seekor burung pegar yang gesit.',
      'Karena tersentuh oleh kemurahan hati Momotaro, ketiga hewan itu ikut menemaninya berlayar ke Pulau Oni. Dengan kerja sama yang kompak, mereka berhasil membuat para raksasa jera dan berjanji tidak akan mengganggu desa lagi.',
      'Momotaro dan ketiga sahabatnya pulang membawa kembali hasil panen warga. Sejak saat itu, seluruh desa hidup rukun, aman, dan selalu mengenang arti persahabatan sejati.',
    ],
    moral:
      'Berbagi dengan tulus dan bekerja sama dengan sahabat membuat tugas berat terasa jauh lebih ringan.',
    source: 'Koleksi Harian',
    publishedDate: '2026-01-05',
    gradient: ['#9A3412', '#DB2777'],
    iconName: 'planet',
  },
  {
    id: 'builtin-tupai-dan-ikan-gabus',
    title: 'Persahabatan Tupai dan Ikan Gabus',
    category: 'Fabel',
    origin: 'Kalimantan Barat',
    ageGroup: '4–8 Tahun',
    readingMinutes: 4,
    summary:
      'Kisah setia kawan dari tepian sungai Kalimantan tentang seekor tupai kecil yang rela menempuh perjalanan jauh demi kesembuhan sahabatnya.',
    paragraphs: [
      'Di tepian sungai besar di Kalimantan Barat, tumbuh sebatang pohon kelapa tinggi yang condong ke arah air. Di dahan pohon itu tinggal seekor Tupai yang lincah, dan tepat di bawah air sungai tinggal sahabat karibnya, seekor Ikan Gabus.',
      'Setiap pagi mereka selalu saling menyapa dan bercerita tentang keindahan hutan serta isi sungai. Persahabatan mereka sangat erat meskipun dunia tempat tinggal mereka berbeda.',
      'Suatu pagi, Ikan Gabus tidak muncul seperti biasanya. Tupai merasa cemas lalu melompat turun ke akar pohon. Ternyata Ikan Gabus sedang terbaring lemah karena sakit dan tidak berselera makan apa pun.',
      'Ikan Gabus berbisik bahwa ia hanya ingin merasakan sari buah mutiara dari ujung teluk agar tenaganya pulih kembali. Tanpa ragu, Tupai bertekad mencarikannya walau perjalanan menuju teluk dipenuhi ombak dan angin kencang.',
      'Dengan memanfaatkan sebutir kelapa kosong sebagai perahu kecilnya, Tupai mendayung penuh semangat melintasi muara sungai. Berkat ketekunan dan kecerdikannya, ia berhasil membawa pulang buah segar itu dengan selamat.',
      'Setelah menyantap buah yang dibawakan Tupai, Ikan Gabus perlahan kembali sehat dan berenang riang. Ia berjanji akan selalu menjaga Tupai kapan pun sahabatnya membutuhkan pertolongan.',
    ],
    moral:
      'Sahabat sejati selalu hadir saat kita sedang kesulitan dan tulus menolong dengan sepenuh hati.',
    source: 'Koleksi Harian',
    publishedDate: '2026-01-06',
    gradient: ['#0F766E', '#2563EB'],
    iconName: 'heart',
  },
  {
    id: 'builtin-kereta-bintang',
    title: 'Kereta Bintang Menuju Negeri Mimpi',
    category: 'Pengantar Tidur',
    origin: 'Kisah Pengantar Tidur',
    ageGroup: '3–7 Tahun',
    readingMinutes: 3,
    summary:
      'Setiap malam pukul sembilan, kereta awan bercahaya perak melintasi jendela kamar untuk membawa anak-anak menuju taman mimpi yang indah.',
    paragraphs: [
      'Saat lampu kamar diredupkan dan selimut hangat mulai ditarik hingga dagu, terdengarlah bunyi lonceng kecil dari luar jendela. Ting... ting... Itu adalah tanda Kereta Bintang telah tiba.',
      'Kereta Bintang tidak terbuat dari besi yang berisik, melainkan dari awan lembut berwarna biru malam dengan roda-roda cahaya kunang-kunang yang berputar tanpa suara.',
      'Masinisnya adalah seekor burung hantu bijak berkacamata bundar bernama Pak Bibo. Ia selalu tersenyum ramah dan memeriksa tiket mimpi setiap penumpang: satu senyuman manis dan satu napas panjang yang tenang.',
      'Kereta pun mulai melaju pelan melewati kebun bunga lavender yang wangi, menyeberangi danau susu yang berkilau lembut, dan mendaki bukit bantal yang sangat empuk.',
      'Di setiap stasiun kecil, para bintang membagikan selimut cahaya hangat dan musik kecapi yang mengalir pelan seperti aliran sungai di malam yang sunyi.',
      'Saat kereta tiba di Taman Mimpi Indah, semua penumpang sudah tertidur pulas dengan senyum damai di wajah mereka, siap menyambut pagi esok dengan ceria.',
    ],
    moral:
      'Pikiran yang tenang dan hati yang penuh syukur sebelum tidur akan menghadirkan mimpi yang indah.',
    source: 'Koleksi Harian',
    publishedDate: '2026-01-07',
    gradient: ['#312E81', '#6D28D9'],
    iconName: 'cloudy-night',
  },
  {
    id: 'builtin-danau-toba',
    title: 'Legenda Keindahan Danau Toba',
    category: 'Nusantara',
    origin: 'Sumatera Utara',
    ageGroup: '5–10 Tahun',
    readingMinutes: 4,
    summary:
      'Kisah rakyat Sumatera Utara yang mengajarkan pentingnya menjaga janji, kesabaran, dan berbicara lembut kepada keluarga.',
    paragraphs: [
      'Di sebuah lembah hijau di Sumatera Utara, hiduplah seorang petani muda yang rajin bernama Toba. Setiap hari ia merawat ladangnya dengan tekun dan sesekali memancing di sungai jernih dekat rumahnya.',
      'Suatu sore, Toba mendapatkan seekor ikan mas besar bersisik indah berkilau. Namun saat ia hendak memasaknya, ikan itu berubah menjadi seorang wanita anggun yang sangat baik hati.',
      'Mereka pun menikah dengan satu janji yang harus dijaga bersama: Toba tidak boleh pernah mengungkit asal-usul istrinya saat sedang marah. Dari pernikahan itu, lahirlah seorang anak laki-laki yang ceria bernama Samosir.',
      'Suatu siang yang terik, Samosir diminta mengantarkan bekal makan siang untuk ayahnya di ladang. Karena merasa sangat lapar di tengah jalan, Samosir tanpa sengaja memakan sebagian besar bekal itu.',
      'Saat melihat rantang bekalnya hampir kosong, Toba sangat marah hingga lupa pada janjinya dan mengucapkan kata-kata yang melukai hati Samosir. Anak itu pulang sambil menangis dan menceritakannya kepada sang ibu.',
      'Dengan hati sedih, sang ibu berpesan agar Samosir naik ke puncak bukit yang tinggi. Tak lama kemudian turunlah hujan deras yang menggenangi lembah hingga membentuk danau biru yang luas—Danau Toba—dengan pulau hijau di tengahnya yang kini dikenal sebagai Pulau Samosir.',
    ],
    moral:
      'Menjaga janji dan mengendalikan amarah dengan ucapan yang lembut adalah kunci menjaga keharmonisan keluarga.',
    source: 'Koleksi Harian',
    publishedDate: '2026-01-08',
    gradient: ['#1D4ED8', '#0891B2'],
    iconName: 'water',
  },
];

/**
 * Picks today's featured story ("Dongeng Hari Ini").
 * Priority:
 * 1. Any story synced/generated today (Google Gemini AI, Google Sheets, Internet Live, Feed Online)
 * 2. Deterministic daily rotation through the entire library based on today's YYYY-MM-DD date
 */
export function selectDailyFeaturedStory(
  stories: Story[],
  todayStr: string = getTodayDateString()
): Story {
  const todaysFreshOnline = stories.find(
    (s) => s.publishedDate === todayStr && s.source !== 'Koleksi Harian'
  );
  if (todaysFreshOnline) {
    return todaysFreshOnline;
  }

  const todaysExplicitPick = stories.find(
    (s) => s.publishedDate === todayStr && s.isDailyPick
  );
  if (todaysExplicitPick) {
    return todaysExplicitPick;
  }

  const pool = stories.length > 0 ? stories : INITIAL_STORIES;
  const seed = getDayOfYearSeed(todayStr);
  return pool[seed % pool.length];
}

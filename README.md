# DongengKu — Aplikasi Mobile Dongeng Baru Setiap Hari

Aplikasi mobile **React Native (Expo)** berbahasa Indonesia yang menghadirkan **dongeng baru setiap hari**, terhubung ke **Internet, Google Gemini AI (+ Google Search Grounding), dan Google Sheets**, serta dilengkapi **Narasi Suara (Text-to-Speech)** dengan pengatur kecepatan dan *Sleep Timer* pengantar tidur.

## Fitur Utama

1. **Dongeng Baru Setiap Hari Otomatis**
   - Saat berganti hari, aplikasi otomatis menyinkronkan dongeng baru dari **Internet Live (Cerita Rakyat & Legenda Online)**, **Google Gemini AI**, **Google Sheets**, atau **Feed JSON Internet**.
   - Dilengkapi koleksi dongeng bawaan (Nusantara, Fabel, Dunia, Pengantar Tidur) yang tersimpan lokal agar tetap bisa dibaca **offline**.

2. **Terhubung ke Google & Internet**
   - **Internet Live (Langsung Jalan Tanpa API Key)**: Mengambil dongeng & cerita rakyat terbaru langsung dari internet, termasuk fitur cari & unduh kisah rakyat baru berdasarkan kata kunci.
   - **Google Gemini AI + Google Search Grounding**: Buat dongeng baru unik setiap hari atau sesuai ide/tokoh anak Anda dengan memasukkan Gemini API Key gratis dari [Google AI Studio](https://aistudio.google.com/apikey) di tab **Koneksi**.
   - **Google Sheets Live Sync**: Tempel link Google Sheets publik (dengan kolom `judul, kategori, asal, usia, ringkasan, isi, pesan_moral`) untuk mengelola dan memperbarui daftar dongeng harian Anda sendiri secara real-time.

3. **Narasi Suara (Text-to-Speech)**
   - Membacakan dongeng paragraf demi paragraf dalam Bahasa Indonesia (`id-ID`) dengan sorotan warna hangat pada paragraf yang sedang dibacakan.
   - Ketuk paragraf mana saja untuk langsung membacakan dari bagian tersebut.
   - Pilihan kecepatan suara (`0.75x`, `0.9x`, `1.0x`, `1.15x`) dan **Sleep Timer** (`5`, `10`, `15`, `30` menit).

4. **Nyaman untuk Anak & Orang Tua**
   - **Mode Tidur (Dark Mode)** & **Mode Siang**, pengatur ukuran teks (`A-` / `A+`), kotak **Hikmah & Pesan Moral**, Favorit, Riwayat Baca, dan *Reading Streak* harian.

## Cara Menjalankan

```bash
npm install
```

### 1. Jalankan di HP Android / iOS (Expo Go)
```bash
npm start
```
Scan QR Code yang muncul menggunakan aplikasi **Expo Go** di HP Android atau kamera iPhone.

### 2. Jalankan Preview Web di Browser
```bash
npm run web
```

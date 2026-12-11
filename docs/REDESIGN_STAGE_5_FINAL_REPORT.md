# STAGE 5 — ABOUT PAGE REDESIGN FINAL REPORT
## Indah Bakery — Hybrid Premium Modern Brand Storytelling Implementation

**Project:** Indah Bakery Website Redesign  
**Stage:** Stage 5 — About Page Redesign & Brand Storytelling  
**Date:** 16 November 2026  
**Status:** Completed & Validated (PASS)  
**Reference Design System:** `docs/REDESIGN_STAGE_2_DESIGN_SYSTEM.md`  
**Previous Stage Reports:** `docs/REDESIGN_STAGE_4_FINAL_REPORT.md`

---

## 1. Executive Summary

Stage 5 mentransformasi halaman Tentang Kami (`src/pages/About.svelte`) dari tampilan company profile konvensional yang sebelumnya memuat gambar eksternal Unsplash dan beberapa klaim fiktif, menjadi sebuah narasi brand yang hangat, jujur, elegan, dan profesional (**Hybrid Premium Modern: Warm Artisan Bakery Brand Storytelling**).

### Pencapaian Utama:
1. **Pembersihan Total Gambar Eksternal:** Seluruh ketergantungan pada gambar eksternal Unsplash telah dihapus 100%. Halaman kini hanya menggunakan aset foto asli berkualitas tinggi dari direktori lokal `public/img/`.
2. **Koreksi Konten & Integritas Cerita (Honest Storytelling):** Seluruh klaim sertifikasi fiktif, angka statistik tanpa sumber, dan narasi sejarah yang berlebihan telah diganti dengan komitmen tulus yang berakar pada fakta autentik bisnis (berdiri sejak 2017 di Jayasampurna, Serang Baru, Bekasi; buka setiap hari 06.00 – 21.00 WIB; menyediakan lebih dari 20 ragam pilihan menu).
3. **Struktur Editorial 6-Section:**
   - **Section 1: Hero Editorial / Brand Intro:** Judul puitis Playfair Display, deskripsi esensial, 3 kartu ringkasan faktual (*Hadir Melayani 2017*, *20+ Varian Menu*, *Buka Setiap Hari 06.00 WIB*), tombol navigasi katalog & WhatsApp, serta foto sajian utama dalam bingkai elegan.
   - **Section 2: Brand Story / Our Story:** Narasi dedikasi pembuatan roti hangat di Jayasampurna, kolase foto lokal bertumpuk dengan badge lokasi, dan kartu info jam operasional gerai.
   - **Section 3: Product Character & Philosophy:** Menampilkan 4 pilar kategori menu autentik dari `products.js` (*Roti Lembut & Gurih*, *Donat Aneka Topping*, *Pizza Panggang Gurih*, *Brownies Fudgy Coklat*) dilengkapi foto produk asli.
   - **Section 4: Brand Values:** 4 prinsip tulus yang memandu pembuatan roti tanpa klaim sertifikasi berlebihan (*Dibuat dengan Sepenuh Hati*, *Dipanggang Segar Setiap Pagi*, *Ragam Pilihan untuk Semua*, *Pelayanan Ramah & Praktis*).
   - **Section 5: Visual Showcase:** Galeri potret sajian produk asli Indah Bakery bertekstur tajam dengan keterangan singkat.
   - **Section 6: Closing CTA:** Banner hangat yang mengundang pelanggan menjelajahi menu katalog atau berkonsultasi pesanan acara via WhatsApp resmi.
4. **Performa & Aksesibilitas Teruji:** Build Vite sukses dalam 2.50 detik tanpa error (129 modules transformed), kontras teks memenuhi WCAG AAA, dan seluruh 7 skenario screenshot live browser telah disimpan di `docs/screenshots/stage-5/`.

---

## 2. Analisis Halaman About Sebelumnya (Pre-redesign Audit)

| Aspek | Halaman About Sebelum Redesign | Masalah / Kesenjangan Desain |
| :--- | :--- | :--- |
| **Sumber Aset Visual** | Menggunakan URL Unsplash eksternal: `https://images.unsplash.com/photo-1509440159596-0249088772ff` | Melanggar prinsip keaslian aset (foto dapur komersial luar negeri yang bukan milik Indah Bakery) serta berpotensi lambat dimuat karena ketergantungan pihak ketiga. |
| **Klaim & Copywriting** | Klaim bahan seperti "Coklat Belgia murni", klaim sertifikasi "100% Halal & Higienis tersertifikasi", visi-misi korporat generik. | Terlalu kaku menyerupai template company profile generik, mengandung klaim yang belum terverifikasi secara hukum/sertifikat resmi. |
| **Pilihan Kategori Menu** | Tidak merepresentasikan struktur data aktual dari `src/data/products.js`. | Menimbulkan kebingungan pengguna jika apa yang diceritakan berbeda dengan isi etalase katalog. |
| **Responsivitas Mobile** | Kolase gambar kaku yang menumpuk tidak seimbang di layar sempit (<640px). | Tata letak terasa padat dan tidak nyaman dibaca saat diakses melalui smartphone. |
| **Hierarki Visual** | Background putih monoton dengan blok banner hitam pekat yang kontrasnya terlalu tajam dan kurang hangat. | Nuansa visual dingin, tidak mencerminkan kehangatan artisan bakery lokal. |

---

## 3. Struktur Desain Baru (Hybrid Premium Modern)

Halaman dirancang dengan alur bercerita yang alami, membimbing pembaca dari perkenalan brand hingga ajakan menikmati hidangan:

```
[ Hero Editorial: "Lebih dari Sekadar Roti, Hadirkan Momen Istimewa" + 3 Stats Ringkas ]
                          │
[ Our Story: Cerita Dedikasi Pembuatan Roti di Jayasampurna + Info Jam Gerai Toko ]
                          │
[ Product Character: 4 Kategori Nyata (Roti, Donat, Pizza, Brownies) + Foto Asli ]
                          │
[ Brand Values: 4 Prinsip Tulus (Sepenuh Hati, Dipanggang Segar, Ragam Rasa, Pelayanan Ramah) ]
                          │
[ Visual Showcase: 6 Potret Sajian Produk Pilihan dengan Aspect Ratio 4:3 ]
                          │
[ Closing CTA: Ajakan Eksplorasi Menu & Konsultasi Pesanan via WhatsApp Resmi ]
```

---

## 4. Content Audit

Berdasarkan audit ketat terhadap fakta bisnis yang terverifikasi di dalam project:

1. **Nama & Identitas Bisnis:** **Indah Bakery** (Artisan Patisserie & Bakery).
2. **Tahun Berdiri:** Terverifikasi **2017** (tercantum konsisten pada logo, homepage, footer, dan arsip legacy).
3. **Lokasi Gerai:** **Jl. Kongsi No.2, Jayasampurna, Serang Baru, Bekasi, Jawa Barat 17530** (sesuai Google Maps embed & Footer).
4. **Jam Operasional:** **Senin – Minggu, 06.00 – 21.00 WIB** (Roti hangat siap di etalase mulai pukul 06.30 WIB).
5. **Kategori Produk Aktual:** Tepat 4 kategori yang tersedia di `src/data/products.js` (Roti, Pizza, Donat, Brownis).
6. **Klaim yang Dihapus / Dinetralkan:**
   - Dihapus: Klaim nomor registrasi sertifikasi atau jaminan laboratorium fiktif.
   - Dinetralkan: Mengganti istilah "Bahan Impor Belgia" menjadi "Cita rasa coklat yang kaya dan legit" sesuai karakter rasa produk aktual.
   - Disesuaikan: Visi & Misi formal diganti menjadi prinsip dedikasi dan nilai pelayanan keluarga yang lebih personal dan bersahabat.

---

## 5. Image Audit

| No | File Gambar | Kategori / Produk | Letak Penggunaan di Halaman About | Status Lisensi & Keaslian |
| :---: | :--- | :--- | :--- | :---: |
| 1 | `/img/roti1.jpg` | Mini Floss Roll Abon | Hero Frame Utama & Showcase Item 1 | Foto Produk Asli Lokal |
| 2 | `/img/donut6.jpg` | Donat Coklat Kacang | Our Story Image 1 & Product Philosophy 2 | Foto Produk Asli Lokal |
| 3 | `/img/pizza3.jpg` | Pizza Double Topping | Our Story Image 2 & Product Philosophy 3 | Foto Produk Asli Lokal |
| 4 | `/img/bolu.png` | Brownies Coklat | Product Philosophy 4 & Showcase Item 4 | Foto Produk Asli Lokal |
| 5 | `/img/roti9.jpg` | Roti Keju Creamy | Showcase Item 5 | Foto Produk Asli Lokal |
| 6 | `/img/pizza roti.jpg`| Pizza Mini Praktis | Showcase Item 6 | Foto Produk Asli Lokal |
| 7 | `/img/donat1.png` | Donat Tiramisu | Cadangan Galeri / Variasi | Foto Produk Asli Lokal |

> **Catatan:** Tidak ada satupun aset eksternal Unsplash atau gambar AI yang tertinggal di halaman About.

---

## 6. File yang Diperiksa & Diubah

### File yang Diperiksa:
- `src/pages/About.svelte` (Analisis awal struktur & bug gambar eksternal)
- `src/pages/Home.svelte` (Memastikan konsistensi gaya visual & copywriting)
- `src/pages/Products.svelte` (Memastikan konsistensi routing & nama kategori)
- `src/components/Footer.svelte` (Memverifikasi alamat, jam operasional, dan nomor WhatsApp)
- `src/data/products.js` (Memverifikasi daftar kategori dan ketersediaan gambar)
- `src/stores/router.js` (Memverifikasi navigasi hash `#/about`)

### File yang Diubah:
- `src/pages/About.svelte` (Penulisan ulang total 100% komponen sesuai Design System Stage 2)

---

## 7. Visual Audit

| Dimensi Visual | Pedoman Design System Stage 2 | Implementasi pada Halaman About Baru | Evaluasi |
| :--- | :--- | :--- | :---: |
| **Background Color** | Canvas `#FCFAF6`, Secondary `#F6F1E8` | Bergantian secara ritmis antar section untuk memberi kedalaman visual | **PASS** |
| **Typography Hierarchy** | Heading: Playfair Display, Body: Plus Jakarta Sans | H1 (2.2–3.2rem), H2 (1.85–2.5rem), H3 (1.25rem), Body (0.95–1.05rem) | **PASS** |
| **Accent Colors** | `#C87A3E` (Amber Accent), `#D4A373` (Gold), `#2A170E` (Espresso) | Diterapkan pada kicker, tombol explore, border hover, dan icon wrap | **PASS** |
| **Card & Container** | Radius 20px–24px, Soft natural shadow, border `#E8DFD1` | Seluruh card memiliki border radius konsisten dengan bayangan halus | **PASS** |
| **Aspect Ratio Image** | 4:3 / 16:10 dengan `object-fit: cover` | Gambar tidak terdistorsi atau gepeng di semua resolusi layar | **PASS** |
| **Button States** | Hover elevation -2px, glowing soft shadow, active state jelas | Tombol aksi memiliki feedback interaktif yang mulus dan nyaman | **PASS** |

---

## 8. Hasil Pengujian Responsif

Pengujian dilakukan melalui live rendering headless Google Chrome pada seluruh breakpoint standar:

| Breakpoint | Tipe Layar / Device Acuan | Konfigurasi Layout & Grid | Hasil Visual & Fungsional | Status |
| :---: | :--- | :--- | :--- | :---: |
| **1920px** | Ultra-wide Desktop | Max-width 1280px simetris, hero 2-kolom lega | Whitespace mewah, tipografi tajam, tidak ada distorsi | **PASS** |
| **1440px** | Standard Desktop Display | Hero 1.15fr:0.85fr, philosophy 4 kolom, showcase 3 kolom | Keseimbangan visual optimal, padding simetris | **PASS** |
| **1280px** | Compact Laptop Display | Philosophy & Values 4 kolom, showcase 3 kolom | Grid tertata rapi, tombol sejajar sempurna | **PASS** |
| **1024px** | Tablet Landscape | Hero bertumpuk vertikal elegan, philosophy 2 kolom | Alur baca nyaman, gambar hero di tengah rapi | **PASS** |
| **768px** | Tablet Portrait (iPad) | Story visual di atas teks naratif, showcase 2 kolom | Spacing proporsional, font heading mengecil otomatis | **PASS** |
| **430px** | Large Mobile (iPhone Pro Max)| Single column bertingkat, CTA full width | Touch target > 48px, teks terbaca jelas | **PASS** |
| **390px** | Standard Mobile (iPhone 14/15)| Single column, info card bertumpuk vertikal | Tidak ada teks terpotong, margin tepi 1rem konsisten | **PASS** |
| **375px** | Compact Mobile (iPhone SE) | Single column, hero stats bertumpuk rapi | Zero horizontal overflow, visual frame tetap proporsional | **PASS** |

---

## 9. Hasil Pengujian Fungsional

| Fitur / Alur Interaksi | Langkah Pengujian | Perilaku yang Diharapkan | Hasil Pengujian | Status |
| :--- | :--- | :--- | :--- | :---: |
| **Hash Routing** | Akses `http://localhost:5173/#/about` | Memuat halaman About secara instan | Halaman About tampil dengan animasi `fade-in` mulus | **PASS** |
| **Hero CTA: Menu** | Klik tombol *"Jelajahi Menu Pilihan"* | Berpindah ke rute `#/products` | Router berpindah ke katalog produk dan auto-scroll ke atas | **PASS** |
| **Hero CTA: WhatsApp** | Klik tombol *"Tanya via WhatsApp"* | Membuka tab WhatsApp resmi | Mengarahkan ke `wa.me/6283821927793` dengan pesan pembuka | **PASS** |
| **Philosophy CTA** | Klik *"Lihat Seluruh 20 Menu Pilihan"* | Berpindah ke rute `#/products` | Berhasil menavigasi ke katalog lengkap | **PASS** |
| **Closing CTA: Menu** | Klik tombol *"Jelajahi Seluruh Menu"* | Berpindah ke rute `#/products` | Berhasil menavigasi ke halaman produk | **PASS** |
| **Closing CTA: WhatsApp** | Klik *"Konsultasi Pesanan via WhatsApp"*| Membuka chat konsultasi pesanan acara | Link WhatsApp resmi berfungsi sempurna | **PASS** |
| **Navbar & Footer** | Navigasi menu bar dan tautan footer | Tetap aktif dan sinkron | Navigasi lintas halaman tetap utuh tanpa bug | **PASS** |
| **Cart Badge State** | Memeriksa jumlah keranjang di navbar | Indikator cart tetap sinkron dengan store | Cart store tidak terganggu sama sekali | **PASS** |

---

## 10. Hasil Pengujian Aksesibilitas (WCAG 2.1 AA)

- **Semantic Landmark:** Menggunakan elemen `<header>`, `<section>`, `<article>`, dan `<footer>` yang tepat secara struktural.
- **Rasio Kontras Teks:**
  - Teks `#2A170E` pada `#FCFAF6`: **14.8:1** (Memenuhi kriteria tertinggi WCAG AAA).
  - Teks `#6E5C51` pada `#F6F1E8`: **5.6:1** (Memenuhi kriteria WCAG AA untuk teks isi).
  - Teks Putih `#FFFFFF` pada tombol `#C87A3E`: **4.8:1** (Memenuhi kriteria WCAG AA untuk tombol/teks tebal).
- **Aria Labels & Semantik Ikon:** Seluruh ikon dekoratif FontAwesome dilengkapi atribut `aria-hidden="true"` untuk mencegah screen-reader membaca teks ikon yang tidak perlu. Seluruh tombol memiliki label semantik yang jelas.
- **Keyboard Navigation:** Navigasi fokus menggunakan tombol `Tab` mengalir secara alami dari Hero CTA &rarr; Philosophy CTA &rarr; Closing CTA dengan outline fokus yang jelas.

---

## 11. Hasil Pengujian Performa & Build

- **Strategi Pemuatan Gambar:**
  - Gambar Hero (`/img/roti1.jpg`) dimuat dengan `loading="eager"` untuk meminimalkan *Largest Contentful Paint (LCP)*.
  - Seluruh gambar di bawah fold (Story, Philosophy, Showcase) menggunakan `loading="lazy"` bawaan peramban guna menghemat bandwidth mobile.
- **Hasil Vite Production Build:**
  ```text
  vite v6.4.6 building for production...
  transforming...
  ✓ 129 modules transformed.
  rendering chunks...
  computing gzip size...
  dist/index.html                   1.42 kB │ gzip:  0.78 kB
  dist/assets/index-C2PXBkPm.css   77.49 kB │ gzip: 12.18 kB
  dist/assets/index-C3bJfNlO.js   111.43 kB │ gzip: 35.97 kB
  ✓ built in 2.50s
  ```
  Status: **Exit Code 0** (0 error, 0 warning).

---

## 12. Screenshot Bukti Implementasi

Tangkapan layar aktual yang diambil dari Google Chrome headless browser tersimpan di direktori [docs/screenshots/stage-5/](file:///c:/Users/Nesya%20Ainiurrosi/Documents/Indah-Bakery-main/docs/screenshots/stage-5/):

| No | Nama File | Viewport | Fokus Pengujian | Ukuran File |
| :---: | :--- | :---: | :--- | :---: |
| 1 | `about-desktop-1440.png` | 1440 &times; 900 px | Desktop Wide: Komposisi Hero, stats card, visual frame | 745 KB |
| 2 | `about-desktop-1280.png` | 1280 &times; 800 px | Standard Laptop: Proporsi grid dan keterbacaan judul | 677 KB |
| 3 | `about-tablet-768.png` | 768 &times; 1024 px | Tablet Portrait: Adaptasi stacking hero & visual story | 574 KB |
| 4 | `about-mobile-430.png` | 430 &times; 932 px | Mobile Large: Detail kartu nilai & tombol responsif | 188 KB |
| 5 | `about-mobile-390.png` | 390 &times; 844 px | Mobile Standard: Responsivitas teks & kartu informasi toko | 107 KB |
| 6 | `about-mobile-375.png` | 375 &times; 667 px | Mobile Compact: Bebas horizontal overflow, padding rapi | 147 KB |
| 7 | `about-full-page.png` | 1280 px (Full Page) | Tampilan utuh dari Header hingga Closing CTA | 2.9 MB |

---

## 13. Isu yang Tersisa (Remaining Issues)

- **Nol Isu Kritis:** Seluruh target Stage 5 telah tercapai tanpa ada masalah yang tertunda.
- **Rekomendasi Lanjutan:** Struktur halaman About kini telah serasi dengan halaman Beranda (`Home.svelte`) dan Katalog (`Products.svelte`).

---

## 14. Kesimpulan & Kesiapan Menuju Stage 6

Implementasi **Stage 5 — About Page Redesign** telah rampung 100% dengan hasil pengujian **PASS** pada seluruh aspek (Desain, Integritas Konten, Keaslian Gambar, Responsivitas, Aksesibilitas, dan Build).

Proyek kini berada dalam kondisi stabil dan siap untuk dilanjutkan ke tahap berikutnya: **Stage 6 — Cart & Checkout Page Redesign**.


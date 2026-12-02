# AUDIT PROYEK LENGKAP & ANALISIS KESIAPAN REDESIGN
## INDAH BAKERY — ARTISAN PATISSERIE & BAKERY BEKASI
**Dokumen:** `docs/REDESIGN_STAGE_1_PROJECT_AUDIT.md`  
**Tahap:** Stage 1 — Full Project Audit  
**Status:** SELESAI (Audit Baseline Terverifikasi)  
**Tanggal:** 16 November 2026  
**Peran:** Senior UI/UX Designer, Senior Frontend Engineer, Design System Architect, & QA Lead  

---

## DAFTAR ISI
1. [Ringkasan Eksekutif & Identitas Proyek](#1-ringkasan-eksekutif--identitas-proyek)
2. [Arsitektur Proyek & Stack Teknologi](#2-arsitektur-proyek--stack-teknologi)
3. [Audit Halaman Website](#3-audit-halaman-website)
4. [Audit Komponen Antarmuka (Component Architecture)](#4-audit-komponen-antarmuka)
5. [Audit Fungsionalitas & State Management](#5-audit-fungsionalitas--state-management)
6. [Inventarisasi & Analisis Aset Visual (Image Audit)](#6-inventarisasi--analisis-aset-visual)
7. [Evaluasi Kualitas UI/UX & Analisis Kesenjangan (Gap Analysis)](#7-evaluasi-kualitas-uiux--analisis-kesenjangan)
8. [Audit Responsivitas Lintas Viewport](#8-audit-responsivitas-lintas-viewport)
9. [Matriks Risiko Implementasi & Mitigasi](#9-matriks-risiko-implementasi--mitigasi)
10. [Rekomendasi Roadmap Redesign (Stage 2 – Stage 9)](#10-rekomendasi-roadmap-redesign)
11. [Daftar File yang Berpotensi Dimodifikasi](#11-daftar-file-yang-berpotensi-dimodifikasi)

---

## 1. RINGKASAN EKSEKUTIF & IDENTITAS PROYEK

Indah Bakery adalah sebuah usaha bakery keluarga yang berdiri sejak tahun 2017 di Jayasampurna, Serang Baru, Kabupaten Bekasi. Website ini telah dimigrasikan dari format HTML statis konvensional (`legacy_static/`) menjadi aplikasi web modern berbasis **Svelte 5 + Vite Single Page Application (SPA)** dengan routing hash.

Tujuan dari proyek ini adalah melakukan **transformasi UI/UX menyeluruh** untuk mengangkat citra Indah Bakery menjadi brand bakery berkarakter:
> **PREMIUM • MODERN • WARM • ELEGANT • CREATIVE • PROFESSIONAL**
> Mengusung konsep **Hybrid Premium Modern** (Warm Artisan Bakery + Premium Editorial + Modern E-Commerce).

Audit Stage 1 ini bertujuan untuk memetakan secara komprehensif seluruh struktur kode, dependensi, fungsionalitas, komponen, dan aset asli yang ada di dalam repositori agar proses redesign pada tahap selanjutnya berjalan tanpa merusak integritas data, logika keranjang, maupun keaslian aset brand.

---

## 2. ARSITEKTUR PROYEK & STACK TEKNOLOGI

### 2.1 Struktur Direktori Proyek
```
Indah-Bakery-main/
├── .gitignore
├── index.html                  # HTML entry point (FontAwesome 6.4, Google Fonts)
├── package.json                # Metadata & dependensi npm
├── package-lock.json
├── svelte.config.js            # Konfigurasi plugin Svelte
├── vite.config.js              # Konfigurasi bundler Vite
├── docs/                       # Dokumentasi arsitektur & laporan audit (BARU)
│   └── REDESIGN_STAGE_1_PROJECT_AUDIT.md
├── legacy_static/              # Arsip website statis terdahulu
│   ├── index.html
│   ├── products.html
│   ├── about.html
│   └── cart.html
├── public/                     # Aset publik statis
│   ├── robots.txt
│   ├── sitemap.xml
│   └── img/                    # Direktori foto produk asli & logo (21 file)
│       ├── bolu.png
│       ├── donat1.png ... donut6.jpg
│       ├── logo indah bakery.jpg
│       ├── pizza1.jpg ... pizza3.jpg, pizza roti.jpg
│       └── roti1.jpg ... roti12.jpg
└── src/                        # Kode sumber aplikasi Svelte
    ├── main.js                 # Entry script Svelte mounting
    ├── App.svelte              # Root shell layout (Navbar + Main Router + Footer)
    ├── app.css                 # Global design system tokens & utility classes
    ├── components/             # Komponen UI modular
    │   ├── Navbar.svelte       # Header, navigasi, mobile drawer overlay
    │   ├── Footer.svelte       # 4-kolom footer, maps embed, jam buka, legalitas
    │   └── ProductCard.svelte  # Kartu produk e-commerce, aspect-ratio 4:3, add to cart
    ├── data/
    │   └── products.js         # Single source of truth (20 produk, 5 kategori)
    ├── pages/
    │   ├── Home.svelte         # Beranda (Hero, Highlights, Pillars, Featured, Story, CTA)
    │   ├── Products.svelte     # Katalog, pencarian, filter kategori, sorting
    │   ├── About.svelte        # Kisah brand, visi misi, komitmen mutu
    │   └── Cart.svelte         # Keranjang, kontrol kuantitas, formulir pemesanan WA
    └── stores/
        ├── cart.js             # State keranjang belanja & localStorage sync
        └── router.js           # Hash-based SPA routing controller
```

### 2.2 Dependensi & Versi Engine
Berdasarkan berkas `package.json`:
- **Framework:** `svelte` v5.57.3 (Svelte 5)
- **Bundler:** `vite` v6.2.0
- **Plugin:** `@sveltejs/vite-plugin-svelte` v5.0.3
- **Eksternal CDN di `index.html`:**
  - Google Fonts: `Playfair Display` (Serif: 400, 500, 600, 700) & `Plus Jakarta Sans` (Sans: 300, 400, 500, 600, 700, 800)
  - Font Awesome 6.4.0 (CDNJS)
- **Ukuran Bundle Produksi Saat Ini:**
  - `dist/index.html`: ~1.42 kB (gzip ~0.78 kB)
  - `dist/assets/index-*.css`: ~65.39 kB (gzip ~10.59 kB)
  - `dist/assets/index-*.js`: ~103.79 kB (gzip ~34.31 kB)
  - Waktu build: ~3.74 detik (`vite build`)

### 2.3 Mekanisme Routing
Routing dikendalikan secara reaktif melalui store Svelte `src/stores/router.js` dengan mekanisme **Hash-Based Routing**:
- `#/` atau string kosong $\rightarrow$ `home`
- `#/products` $\rightarrow$ `products`
- `#/about` $\rightarrow$ `about`
- `#/cart` $\rightarrow$ `cart`
- Fallback $\rightarrow$ `home`
- Karakteristik: Didukung event listener `hashchange` dengan auto-scroll ke posisi puncak (`window.scrollTo({ top: 0, behavior: 'smooth' })`). Tidak memerlukan konfigurasi rewrite server (aman untuk hosting statis seperti GitHub Pages, Netlify, maupun Vercel).

---

## 3. AUDIT HALAMAN WEBSITE

| Halaman | File | Rute Hash | Tanggung Jawab & Struktur Konten Saat Ini |
|---|---|---|---|
| **Beranda (Homepage)** | `src/pages/Home.svelte` | `#/` | - **Hero Section:** Single Featured Product (*Mini Floss Roll Abon Lembut*) dengan badge *MENU FAVORIT NO. 1* dan seal *SEJAK 2017*.<br>- **Feature Highlights:** 2 kolom seimbang (*100% Halal* & *Pilihan Favorit*).<br>- **Pillars Section:** 4 kartu keunggulan (*100% Halal & Alami*, *Dibuat dengan Sepenuh Hati*, *Rasa Istimewa di Setiap Gigitan*, *Pesan Cepat Siap Kirim*).<br>- **Featured Products Section:** *"Menu Favorit Lainnya"* dimulai dari Donat Coklat Kacang.<br>- **Storytelling Section:** Cerita dapur tradisional sejak 2017 dengan visual double image.<br>- **Catering & Party Banner:** Banner promosi paket snack box & acara dengan link WA. |
| **Katalog Produk** | `src/pages/Products.svelte` | `#/products` | - **Page Header:** Judul editorial & subteks standar mutu.<br>- **Control Panel:** Search input real-time, dropdown sorting, pills filter 5 kategori, counter hasil filter, dan tombol reset filter.<br>- **Product Grid:** Menampilkan 20 produk via `<ProductCard />`.<br>- **Empty State:** Tampilan khusus jika pencarian tidak menemukan hasil. |
| **Tentang Kami** | `src/pages/About.svelte` | `#/about` | - **About Hero:** Heading kisah dan dedikasi.<br>- **Heritage Section:** Narasi perjalanan bisnis sejak 2017 di Jayasampurna.<br>- **Values Section:** 3 pilar (Visi, Misi, Tim Baker Berpengalaman).<br>- **Principles Section:** 4 komitmen mutu pembuatan roti.<br>- **Catatan Temuan Kritis:** Terdapat tautan gambar eksternal Unsplash stock photo pada visual collage (melanggar prinsip hanya menggunakan foto original). |
| **Keranjang & Checkout** | `src/pages/Cart.svelte` | `#/cart` | - **Cart Item List:** Daftar produk, kuantitas stepper (+/-), harga item, subtotal item, tombol hapus.<br>- **Formulir Pemesan:** Nama lengkap, nomor WhatsApp, metode (Delivery / Pick-up), alamat pengiriman, catatan pesanan.<br>- **Order Summary:** Subtotal, diskon otomatis (Rp50.000 jika belanja > Rp500.000), total akhir.<br>- **Integrasi WhatsApp:** Generator pesan teks WhatsApp otomatis terenkripsi dan membuka `wa.me/6283821927793`.<br>- **Empty State & Success State:** Tampilan ketika keranjang kosong dan setelah checkout berhasil. |

---

## 4. AUDIT KOMPONEN ANTARMUKA (COMPONENT ARCHITECTURE)

### 4.1 Navbar (`src/components/Navbar.svelte`)
- **Struktur:** Sticky header dengan efek translusen saat scroll (`.scrolled` class toggle pada scroll > 20px).
- **Brand Identity:** Logo resmi `logo indah bakery.jpg` berbingkai lingkaran dengan teks "Indah Bakery" dan subjudul "ARTISAN PATISSERIE • EST. 2017".
- **Navigasi Desktop:** Menu navigasi teks dengan garis indikator aktif (*active-indicator*).
- **Aksi Cepat:** Tombol keranjang dengan badge dinamis (`$cartCount`) dan tombol CTA langsung WhatsApp.
- **Sistem Mobile Navigation Drawer:**
  - Telah diperbaiki menjadi **Fixed Modal Overlay** terpisah dari `<header>` (`z-index: 99999`).
  - Dilengkapi backdrop semi-transparan independen (`.mobile-backdrop`).
  - Animasi halus menggunakan `transform: translateX(100%)` $\rightarrow$ `translateX(0)`.
  - Konten utama halaman **tidak tergeser atau menyempit** saat drawer terbuka.
  - Menutup otomatis saat link diklik, tombol close ditekan, backdrop ditekan, atau tombol `Escape` ditekan.

### 4.2 Footer (`src/components/Footer.svelte`)
- **Struktur:** 4 Kolom berlatar belakang gelap espresso (`--color-primary-dark`).
  - Kolom 1: Profil Brand, tagline, badge halal & roti segar.
  - Kolom 2: Navigasi internal cepat ke 4 halaman.
  - Kolom 3: Jam operasional toko (06.00 – 21.00 WIB), alamat fisik, dan link WhatsApp & TikTok.
  - Kolom 4: Peta interaktif gerai Google Maps embed dengan tombol rute Google Maps.
- **Bottom Bar:** Copyright resmi Indah Bakery dan signature artisan.

### 4.3 ProductCard (`src/components/ProductCard.svelte`)
- **Rasio Media:** Container gambar menggunakan aspect-ratio 4:3 (`padding-top: 75%`) dengan `object-fit: cover`.
- **Badge Dinamis:** Menampilkan badge `Terlaris` (ikon mahkota), `Spesial` (ikon kilau), atau `Baru` (ikon api) sesuai data `badge`.
- **Interaksi:** Hover micro-interaction (zoom gambar 1.06x dan elevasi kartu `translateY(-6px)`).
- **Aksi Keranjang:** Tombol "Tambah ke Keranjang" dengan status transisi feedback "Tersimpan di Keranjang!" selama 1.6 detik.

---

## 5. AUDIT FUNGSIONALITAS & STATE MANAGEMENT

| Fitur | Lokasi Kode | Mekanisme & Logika Bisnis | Status Pengujian |
|---|---|---|---|
| **Penyimpanan Keranjang** | `src/stores/cart.js` | Menggunakan Svelte `writable` store disinkronkan ke `localStorage` (key: `'cart'`) setiap kali terjadi mutasi data. | ✅ PASS (Tersimpan setelah refresh) |
| **Kuantitas Produk** | `src/stores/cart.js` | Stepper kuantitas dengan batas minimum 1 (`Math.max(1, qty)`). Tidak mengizinkan angka negatif atau nol via stepper. | ✅ PASS |
| **Perhitungan Subtotal** | `src/stores/cart.js` | `derived(cart, ...)` menjumlahkan `priceNum * quantity`. Membersihkan format string non-numerik jika ada data lama. | ✅ PASS |
| **Diskon Otomatis** | `src/stores/cart.js` | `cartDiscount = derived(cartSubtotal, subtotal > 500000 ? 50000 : 0)`. Diskon Rp50.000 jika subtotal melampaui Rp500.000. | ✅ PASS |
| **Total Pembayaran** | `src/stores/cart.js` | `cartTotal = Math.max(0, subtotal - discount)`. | ✅ PASS |
| **Live Search** | `src/pages/Products.svelte` | Reactive filter (`$: filteredProducts`) mencakup kecocokan pada nama produk, deskripsi, dan kategori secara case-insensitive. | ✅ PASS |
| **Kategori Filter** | `src/pages/Products.svelte` | 5 Kategori: `Semua`, `Roti`, `Pizza`, `Donut`, `Brownis`. Dilengkapi badge jumlah item per kategori. | ✅ PASS |
| **Multi-Sort** | `src/pages/Products.svelte` | 4 Opsi: Default (Menu Unggulan), Harga Termurah, Harga Tertinggi, Nama A-Z. | ✅ PASS |
| **Validasi Formulir** | `src/pages/Cart.svelte` | Memvalidasi Nama Lengkap, Nomor Telepon, dan Alamat Pengiriman (khusus metode *delivery*). | ✅ PASS |
| **Pesan WhatsApp Generator** | `src/pages/Cart.svelte` | Membangun teks terstruktur lengkap dengan emoji, daftar item, rincian diskon, metode pickup/delivery, data pelanggan, dan catatan khusus yang di-encode ke URL `https://wa.me/6283821927793?text=...`. | ✅ PASS |
| **Reset Keranjang** | `src/pages/Cart.svelte` | Membersihkan keranjang secara otomatis setelah tombol checkout WhatsApp dieksekusi. | ✅ PASS |

---

## 6. INVENTARISASI & ANALISIS ASET VISUAL (IMAGE AUDIT)

Seluruh foto produk berada pada direktori `public/img/`. Hasil audit mendalam mengenai format binary, resolusi, rasio, dan ukuran file adalah sebagai berikut:

| Nama File | Format Asli | Resolusi (px) | Aspect Ratio | Ukuran File | Produk Terkait (`products.js`) | Keterangan & Catatan Teknis |
|---|---|---|---|---|---|---|
| `logo indah bakery.jpg` | JPEG | 1024 × 1024 | 1.00 (Square) | 94.7 KB | Logo Brand Utama | Digunakan di Navbar & Footer |
| `roti1.jpg` | JPEG | 1024 × 1536 | 0.67 (2:3) | 262.6 KB | Mini Floss Roll Abon (`mini-floss-roll-abon`) | **Hero Featured Product** (Menu No. 1) |
| `donut6.jpg` | JPEG | 1024 × 1536 | 0.67 (2:3) | 186.1 KB | Donat Coklat Kacang (`donat-coklat-kacang`) | Unggulan pertama di Menu Favorit Lainnya |
| `pizza1.jpg` | JPEG | 1024 × 1287 | 0.80 (4:5) | 138.5 KB | Pizza Cheese (`pizza-cheese`) | Menu Pizza Terlaris |
| `pizza2.jpg` | JPEG | 1024 × 1536 | 0.67 (2:3) | 294.9 KB | Pizza Family (`pizza-family`) | Menu Pizza Ukuran Besar |
| `pizza3.jpg` | JPEG | 998 × 1244 | 0.80 (4:5) | 330.3 KB | Pizza Double Topping (`pizza-double-topping`) | Juga digunakan di Story Preview Homepage |
| `pizza roti.jpg` | JPEG | 1024 × 1536 | 0.67 (2:3) | 145.6 KB | Pizza Mini (`pizza-mini`) | Kategori Roti Rasa Pizza |
| `donat1.png` | PNG | 1024 × 1536 | 0.67 (2:3) | **3.18 MB** | Donat Tiramisu (`donat-tiramisu`) | Ukuran file besar, perlu lazy loading |
| `donat2.png` | PNG | 1024 × 1536 | 0.67 (2:3) | **2.43 MB** | Donat Matcha (`donat-matcha`) | Ukuran file besar, perlu lazy loading |
| `donat3.jpg` | JPEG | 1024 × 1536 | 0.67 (2:3) | 338.4 KB | Donat BOX (`donat-box`) | Paket Hampers Donat |
| `donat4.jpg` | JPEG | 1024 × 1536 | 0.67 (2:3) | 259.4 KB | Donat Gula Salju (`donat-gula-salju`) | Donat Klasik |
| `donat5.jpg` | JPEG | 1024 × 1536 | 0.67 (2:3) | 206.3 KB | Donat Red Velvet (`donat-red-velvet`) | Donat Rasa Mewah |
| `bolu.png` | PNG | 1024 × 1465 | 0.70 (~2:3) | **2.96 MB** | Brownis (`brownis`) | Juga digunakan di Story Preview Homepage |
| `roti4.jpg` | JPEG | 1024 × 1536 | 0.67 (2:3) | 94.3 KB | Oreo (`oreo`) | Roti Manis Topping Oreo |
| `roti5.jpg` | JPEG | 1024 × 1536 | 0.67 (2:3) | 109.1 KB | Coklat (`coklat`) | Roti Coklat Klasik |
| `roti7.jpg` | PNG* | 1024 × 1536 | 0.67 (2:3) | **2.55 MB** | Springkle (`springkle`) | *File berekstensi .jpg namun binary PNG |
| `roti8.jpg` | JPEG | 1024 × 1536 | 0.67 (2:3) | 87.0 KB | Stawberry and Bluberry (`stawberry-and-bluberry`) | Roti Isian Selai Buah |
| `roti9.jpg` | PNG* | 1024 × 1536 | 0.67 (2:3) | **2.23 MB** | Keju (`keju`) | *File berekstensi .jpg namun binary PNG |
| `roti10.jpg` | PNG* | 1024 × 1536 | 0.67 (2:3) | **2.30 MB** | Sosi (`sosi`) | *File berekstensi .jpg namun binary PNG |
| `roti11.jpg` | PNG* | 1024 × 1536 | 0.67 (2:3) | **2.47 MB** | Doubble Choco (`doubble-choco`) | *File berekstensi .jpg namun binary PNG |
| `roti12.jpg` | PNG* | 1024 × 1536 | 0.67 (2:3) | **2.38 MB** | Piscok (`piscok`) | *File berekstensi .jpg namun binary PNG |

### Temuan Kritis Aset:
1. **Semua 20 Produk Memiliki Foto Asli:** Tidak ada foto produk yang hilang. Seluruh item di `src/data/products.js` terhubung tepat ke file di `public/img/`.
2. **Karakteristik Orientasi Vertikal (Portrait):** Sebagian besar foto produk berorientasi portrait (rasio ~2:3 atau 1024×1536). Komponen tampilan produk harus menggunakan container dengan `object-fit: cover` dan padding yang proporsional agar roti tidak terpotong bagian intinya.
3. **Anomali Header Binary File:** File `roti7.jpg`, `roti9.jpg`, `roti10.jpg`, `roti11.jpg`, dan `roti12.jpg` memiliki ekstensi `.jpg` namun secara internal berformat **PNG**. Browser modern menanganinya tanpa masalah, namun ukurannya relatif besar (~2.2MB - 2.5MB).
4. **Foto Eksternal di `About.svelte`:** Halaman `About.svelte` baris 32 memanggil foto Unsplash:
   `https://images.unsplash.com/photo-1509440159596-0249088772ff`
   *Sesuai ketentuan Bagian 1.2 dan Bagian 6, foto eksternal/stock photography ini WAJIB digantikan oleh komposisi aset original Indah Bakery pada tahapan redesign About.*

---

## 7. EVALUASI KUALITAS UI/UX & ANALISIS KESENJANGAN (GAP ANALYSIS)

### 7.1 Kelebihan Desain Eksisting
- Identitas warna telah beralih ke warna hangat bernuansa toko roti mewah (`#2A170E` dark cacao, `#FCFAF6` cream, `#C87A3E` caramel crust).
- Hero section telah mengadopsi konsep Single Featured Product dengan hierarki yang jelas.
- Feature Highlights telah dirapikan menjadi dua kolom yang seimbang.
- Keranjang belanja fungsional dengan integrasi WhatsApp yang mulus.

### 7.2 Kekurangan & Kesenjangan Menuju Standar "Hybrid Premium Modern"
1. **CTA Section Homepage (Bagian Bawah):**
   - Saat ini masih berupa kartu banner standar sederhana (`.catering-card`).
   - Sesuai Master Prompt Bagian 4.7, section ini harus ditransformasi menjadi **Warm Bakery Moments + Artisan Bakery Showcase** yang memadukan visual produk original di sisi kiri dengan copywriting editorial dan CTA WhatsApp di sisi kanan.
2. **Katalog Produk (`Products.svelte`):**
   - Panel pencarian dan filter kategori masih dapat dielevasi menjadi lebih elegan dengan filter chip interaktif bergaya patisserie modern.
   - Perlu penataan whitespace pada grid produk agar tidak terasa sesak saat menampilkan 20 produk sekaligus.
3. **Halaman Tentang Kami (`About.svelte`):**
   - Masih menggunakan gambar stok Unsplash. Harus dieliminasi dan digantikan komposisi aset asli (`public/img/`).
   - Tipografi editorial dan metrik pencapaian perlu diselaraskan agar mengalir alami layaknya majalah kuliner premium.
4. **Halaman Keranjang (`Cart.svelte`):**
   - Form pemesanan dan checkout summary masih perlu penyempurnaan sticky behavior pada desktop lebar dan kenyamanan input pada keyboard mobile.

---

## 8. AUDIT RESPONSIVITAS LINTAS VIEWPORT

Pengujian layout pada breakpoint target mengidentifikasi status berikut:

| Viewport Category | Lebar Target | Area yang Diaudit | Kondisi & Evaluasi Responsif |
|---|---:|---|---|
| **Small Mobile** | 375px (iPhone SE) | Navbar, Hero, Feature Highlights, ProductCard, Cart | - Navbar drawer menutup rapi tanpa overflow horizontal.<br>- Feature highlights 2 kolom tetap muat dengan font 0.84rem.<br>- Hero single card tampil 1 kolom penuh.<br>- Perlu dipastikan formulir checkout tidak terpotong padding. |
| **Mobile Standard** | 390px (iPhone 12/13/14) | Semua halaman | Komposisi vertikal sangat seimbang. |
| **Large Mobile** | 430px (iPhone Pro Max) | Semua halaman | Optimal, whitespace lega. |
| **Tablet** | 768px (iPad Mini) | Grid Produk, Pillars, Story Section | - Pillars tersusun 2x2 kolom.<br>- Grid produk tersusun 2 kolom rapi.<br>- Hero mulai beralih dari 1 kolom ke komposisi bertingkat yang proporsional. |
| **Large Tablet** | 1024px (iPad Pro) | Seluruh Layout | Beralih ke layout desktop 2 kolom dengan jarak elemen proporsional. |
| **Desktop Standard** | 1280px (MacBook Air) | Container & Grid | Container `max-width: 1280px` terpusat rapi, 4 kolom pillars sejajar. |
| **Large Desktop** | 1440px | Seluruh Halaman | Whitespace samping seimbang berkat `margin: 0 auto` pada `.luxury-container`. |
| **Wide Desktop** | 1920px (Full HD Monitor) | Seluruh Halaman | Tidak ada elemen yang pecah atau meregang berlebihan. |

---

## 9. MATRIKS RISIKO IMPLEMENTASI & MITIGASI

| No | Risiko | Tingkat Dampak | Probabilitas | Rencana Mitigasi Pencegahan |
|---|---|---|---|---|
| 1 | **Regresi Keranjang Belanja** | Tinggi | Rendah | Jangan mengubah file `src/stores/cart.js`. Pertahankan signature fungsi `cart.addItem`, `updateQuantity`, `removeItem`, serta derived stores `cartSubtotal`, `cartDiscount`, dan `cartTotal`. |
| 2 | **Format Pesan WhatsApp Berubah** | Tinggi | Rendah | Pertahankan struktur teks pesanan, nomor WhatsApp `6283821927793`, serta aturan diskon Rp50.000 untuk subtotal di atas Rp500.000. |
| 3 | **Kerusakan Responsivitas Mobile Navigation** | Tinggi | Rendah | Pertahankan sistem drawer fixed overlay dengan z-index tinggi di luar header sticky. Jangan mengembalikan drawer ke dalam container sticky header. |
| 4 | **Pelanggaran Aset Original** | Kritis | Rendah | Tidak boleh menambahkan gambar AI atau stock photo. Hapus gambar Unsplash di `About.svelte` dan ganti dengan foto asli dari `public/img/`. |
| 5 | **Svelte 5 Warning / Compiler Error** | Sedang | Sedang | Hindari selector CSS yang tidak terpakai (*unused CSS selector*) dan pastikan seluruh tag HTML tertutup secara valid. Lakukan `npm run build` di setiap akhir tahap. |

---

## 10. REKOMENDASI ROADMAP REDESIGN

Berdasarkan hasil audit menyeluruh, berikut adalah urutan tahapan implementasi yang direkomendasikan sesuai panduan Master Prompt:

```
[STAGE 1: AUDIT PROYEK] (SELESAI - Dokumen Ini Diterbitkan)
       ↓
[STAGE 2: DESIGN SYSTEM & TOKENS]
- Standardisasi palet warna warm luxury patisserie
- Standardisasi skala tipografi (Playfair Display + Plus Jakarta Sans)
- Standardisasi radius, elevation shadows, fluid containers
       ↓
[STAGE 3: HOMEPAGE REDESIGN]
- Hero Single Featured Product refinement
- Feature highlights refinement
- Redesign Section CTA menjadi "Warm Bakery Moments + Artisan Showcase"
- Brand Story refinement menggunakan aset asli
       ↓
[STAGE 4: PRODUCTS PAGE REDESIGN]
- Redesign layout katalog, live search, filter pills, sorting suite
- Grid produk responsif yang konsisten
       ↓
[STAGE 5: ABOUT PAGE REDESIGN]
- Eliminasi stock photo eksternal Unsplash
- Komposisi foto original, editorial storytelling, nilai usaha & komitmen
       ↓
[STAGE 6: CART & CHECKOUT REDESIGN]
- Usability enhancement pada stepper, rincian biaya, dan form alamat WhatsApp
- Visual feedback interaktif
       ↓
[STAGE 7: GLOBAL RESPONSIVE PASS]
- Verifikasi menyeluruh pada 375px, 390px, 430px, 768px, 1024px, 1280px, 1440px, 1920px
       ↓
[STAGE 8: ACCESSIBILITY & PERFORMANCE]
- Semantic tags, contrast ratio, lazy loading, reduced motion support
       ↓
[STAGE 9: QUALITY ASSURANCE & VERIFIKASI BUILD]
- Testing komprehensif, build exit code 0, dan penerbitan laporan final
```

---

## 11. DAFTAR FILE YANG BERPOTENSI DIMODIFIKASI

Selama tahapan implementasi berikutnya, file-file yang akan dimodifikasi adalah:
1. `src/app.css` (Stage 2: Design system tokens, utilities)
2. `src/pages/Home.svelte` (Stage 3: Homepage CTA section & storytelling refinement)
3. `src/pages/Products.svelte` (Stage 4: Product catalog UI & filter suite)
4. `src/pages/About.svelte` (Stage 5: Storytelling refinement, penghapusan gambar Unsplash)
5. `src/pages/Cart.svelte` (Stage 6: Cart & checkout UX refinement)
6. `src/components/ProductCard.svelte` (Penyelarasan micro-interaction kartu)
7. `src/components/Navbar.svelte` (Penyempurnaan detail tipografi/styling jika diperlukan)
8. `src/components/Footer.svelte` (Penyempurnaan layout informasi jika diperlukan)

**File yang TIDAK BOLEH diubah strukturalnya:**
- `src/data/products.js` (Data produk, harga, nama, kategori wajib dipertahankan)
- `src/stores/cart.js` (Logika bisnis keranjang & diskon)
- `public/img/*` (Seluruh foto produk original tidak boleh diubah/dihapus)

---

> **KESIMPULAN AUDIT:**  
> Proyek Indah Bakery dalam kondisi arsitektur yang sangat sehat, modular, dan siap untuk dilakukan transformasi visual bertahap. Seluruh data produk dan aset original tersedia lengkap. Stage 1 Audit resmi ditutup dan siap dilanjutkan ke **Stage 2: Design System & Visual Direction**.


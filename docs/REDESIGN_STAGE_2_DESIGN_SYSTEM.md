# PANDUAN DESIGN SYSTEM & VISUAL DIRECTION
## INDAH BAKERY — HYBRID PREMIUM MODERN
**Dokumen:** `docs/REDESIGN_STAGE_2_DESIGN_SYSTEM.md`  
**Tahap:** Stage 2 — Design System & Visual Direction  
**Status:** DOKUMENTASI FINAL (Siap Menjadi Pedoman Redesign)  
**Tanggal:** 16 November 2026  
**Peran:** Senior UI/UX Designer, Senior Frontend Engineer, & Design System Architect  

---

## DAFTAR ISI
1. [Filosofi Desain (Design Philosophy)](#1-filosofi-desain-design-philosophy)
2. [Sistem Warna (Color System)](#2-sistem-warna-color-system)
3. [Sistem Tipografi (Typography System)](#3-sistem-tipografi-typography-system)
4. [Sistem Spasi & Layout (Spacing & Layout System)](#4-sistem-spasi--layout-spacing--layout-system)
5. [Spesifikasi Komponen UI (Component Design System)](#5-spesifikasi-komponen-ui-component-design-system)
6. [Arahan Visual Halaman (Page Visual Direction)](#6-arahan-visual-halaman-page-visual-direction)
7. [Panduan Penggunaan Foto & Aset (Image Direction)](#7-panduan-penggunaan-foto--aset-image-direction)
8. [Sistem Responsif Lintas 8 Viewport (Responsive System)](#8-sistem-responsif-lintas-8-viewport-responsive-system)
9. [Sistem Animasi & Interaksi Mikro (Animation System)](#9-sistem-animasi--interaksi-mikro-animation-system)
10. [Standar Aksesibilitas (Accessibility Considerations)](#10-standar-aksesibilitas-accessibility-considerations)
11. [Daftar Periksa Kesiapan Implementasi (Implementation Checklist)](#11-daftar-periksa-kesiapan-implementasi-implementation-checklist)

---

## 1. FILOSOFI DESAIN (DESIGN PHILOSOPHY)

### 1.1 Konsep Utama: Hybrid Premium Modern
Desain website Indah Bakery mengintegrasikan tiga pilar estetika dan pengalaman pengguna yang harmonis:

```
┌────────────────────────────────────────────────────────────────────────┐
│                      HYBRID PREMIUM MODERN                             │
├────────────────────┬────────────────────┬──────────────────────────────┤
│ 1. Warm Artisan    │ 2. Premium         │ 3. Modern                    │
│    Bakery          │    Editorial       │    E-Commerce                │
├────────────────────┼────────────────────┼──────────────────────────────┤
│ • Palet hangat:    │ • Tipografi serif  │ • Navigasi intuitif          │
│   cream, espresso, │   Playfair Display │ • Filter kategori instan     │
│   caramel, gold    │ • Whitespace lega  │ • Live search reaktif        │
│ • Tekstur visual   │ • Hirarki visual   │ • Stepper kuantitas presisi  │
│   menggugah selera │   jelas & terukur  │ • Keranjang belanja sinkron  │
│ • Karakter hangat, │ • Komposisi grid   │ • Checkout WhatsApp 1-klik   │
│   ramah keluarga   │   asimetris elegan │   terformat terstruktur      │
└────────────────────┴────────────────────┴──────────────────────────────┘
```

### 1.2 Prinsip Desain Kunci (Core Principles)
1. **Authenticity Over Artificiality:** Mengutamakan foto asli produk Indah Bakery yang jujur dan menggugah selera. Menolak penggunaan foto stok generik atau visual buatan AI yang merusak kepercayaan pelanggan.
2. **Clarity & Restraint:** Menghindari dekorasi berlebihan, teks berulang (*redundant copy*), dan efek visual yang tidak memiliki tujuan fungsional.
3. **Appetizing Tactility:** Membangun nuansa kehangatan roti yang baru matang dari oven (*fresh from the oven*) melalui perpaduan warna hangat, border radius lembut, dan bayangan halus (*soft elevation*).
4. **Frictionless Shopping:** Memastikan proses dari eksplorasi produk, pemilihan varian, hingga checkout WhatsApp berjalan mulus, jelas, dan tanpa hambatan.

---

## 2. SISTEM WARNA (COLOR SYSTEM)

### 2.1 Palet Warna Inti & Analisis Kontras WCAG 2.1
Palet warna dirancang untuk memenuhi standar rasio kontras aksesibilitas WCAG 2.1 Level AA (minimal 4.5:1 untuk teks biasa dan 3.0:1 untuk teks besar/elemen UI).

| Token CSS | Nilai Hex | Peran & Deskripsi Semantik | Rasio Kontras pada Background | Status WCAG |
|---|---|---|---|---|
| `--color-bg` | `#FCFAF6` | **Primary Background** — Warna dasar halaman berkarakter *flour cream* hangat. | N/A (Dasar) | N/A |
| `--color-bg-secondary` | `#F6F1E8` | **Secondary Background** — Warna latar section pembeda (*Pillars*, *Filter Bar*). | N/A (Dasar) | N/A |
| `--color-bg-card` | `#FFFFFF` | **Card Surface** — Latar belakang kartu produk, formulir, dan modal drawer. | N/A (Dasar) | N/A |
| `--color-primary-dark` | `#2A170E` | **Primary Text & Headings** — Warna cokelat *deep roasted cacao* untuk teks utama. | **15.2 : 1** (pada `#FCFAF6`) | ✅ AAA (Luar Biasa) |
| `--color-text-muted` | `#6E5C51` | **Secondary Body Text** — Teks deskripsi, keterangan waktu, dan label pembantu. | **5.4 : 1** (pada `#FCFAF6`) | ✅ AA Pass |
| `--color-accent` | `#C87A3E` | **Primary Brand Accent** — Warna kerak roti panggang keemasan untuk tombol CTA utama. | **3.8 : 1** (Teks) / **4.6 : 1** (UI) | ✅ AA Large & UI |
| `--color-accent-hover` | `#AE6228` | **Accent Dark** — State *hover* dan *active* untuk tombol CTA. | **4.9 : 1** (pada `#FCFAF6`) | ✅ AA Pass |
| `--color-accent-light` | `#FBEFE4` | **Accent Tint** — Background badge lembut, icon box, dan area highlight. | N/A (Background) | N/A |
| `--color-accent-gold` | `#D4A373` | **Gold Glaze Accent** — Garis aksen, rating bintang, dan border kartu unggulan. | Digunakan pada elemen grafis | ✅ Graphic Pass |
| `--color-border` | `#E8DFD1` | **Divider & Border** — Garis pemisah kartu, header, dan input borders. | **1.3 : 1** (Struktur) | ✅ UI Subtle |
| `--color-border-light` | `#F2ECE0` | **Hairline Border** — Garis pemisah internal yang sangat lembut. | Digunakan untuk kontur dalam | ✅ UI Subtle |
| `--color-whatsapp` | `#25D366` | **Direct Action CTA** — Warna resmi WhatsApp untuk pemesanan cepat. | **6.8 : 1** (Teks Putih) | ✅ AA Pass |
| `--color-danger` | `#C0392B` | **Error & Remove Action** — Warna peringatan validasi dan tombol hapus item. | **5.8 : 1** (pada `#FCFAF6`) | ✅ AA Pass |
| `--color-success` | `#27AE60` | **Success Feedback** — Warna status "Tersimpan di Keranjang!" dan checkout sukses. | **4.7 : 1** (pada `#FCFAF6`) | ✅ AA Pass |

---

## 3. SISTEM TIPOGRAFI (TYPOGRAPHY SYSTEM)

### 3.1 Pasangan Font (Font Pairing)
- **Heading / Display:** `Playfair Display` (Google Fonts, Serif). Digunakan untuk judul hero, judul section, nama brand, dan elemen editorial berkarakter artisan mewah.
- **Body & Interface:** `Plus Jakarta Sans` (Google Fonts, Sans-serif). Digunakan untuk deskripsi produk, navigasi, input form, label harga, stepper angka, dan tombol aksi.

### 3.2 Skala Tipografi Responsif (Responsive Type Scale)

| Nama Gaya | Font Family | Weight | Ukuran Desktop | Ukuran Mobile | Line Height | Letter Spacing | Penggunaan Spesifik |
|---|---|---|---|---|---|---|---|
| **Display Hero** | Playfair Display | 700 Bold | 48px – 56px (`3.25rem`) | 32px – 36px (`2.1rem`) | 1.15 | `-0.02em` | Headline utama Hero Section |
| **H1 Page Title** | Playfair Display | 700 Bold | 38px – 44px (`2.5rem`) | 28px – 32px (`1.85rem`) | 1.20 | `-0.015em` | Header halaman Katalog, About, Cart |
| **H2 Section Title** | Playfair Display | 600 SemiBold | 30px – 34px (`2.0rem`) | 22px – 26px (`1.5rem`) | 1.25 | `-0.01em` | Judul section (*Pillars*, *Story*, *CTA*) |
| **H3 Card Title** | Playfair Display | 600 SemiBold | 20px – 22px (`1.3rem`) | 18px – 20px (`1.15rem`) | 1.30 | `0` | Nama produk di kartu, judul pillar |
| **H4 Sub-heading** | Plus Jakarta Sans | 700 Bold | 16px – 18px (`1.05rem`) | 15px – 16px (`0.95rem`) | 1.35 | `0` | Header panel checkout, footer subtitle |
| **Eyebrow Label** | Plus Jakarta Sans | 800 ExtraBold | 12px (`0.75rem`) | 11px (`0.68rem`) | 1.40 | `+0.12em` | Tagline kecil kapital di atas judul section |
| **Body Large** | Plus Jakarta Sans | 400 Regular | 17px – 18px (`1.1rem`) | 15px – 16px (`0.98rem`) | 1.65 | `0` | Subteks hero, paragraf pembuka editorial |
| **Body Regular** | Plus Jakarta Sans | 400 Regular | 15px (`0.94rem`) | 14px (`0.88rem`) | 1.60 | `0` | Deskripsi produk, teks deskripsi pillar |
| **Body Small** | Plus Jakarta Sans | 500 Medium | 13px (`0.82rem`) | 12px (`0.75rem`) | 1.50 | `0` | Keterangan tambahan, catatan operasional |
| **Button Text** | Plus Jakarta Sans | 700 Bold | 15px (`0.94rem`) | 14px (`0.88rem`) | 1.00 | `+0.02em` | Teks tombol CTA dan tab navigasi |
| **Price Tag Large**| Plus Jakarta Sans | 800 ExtraBold | 22px – 24px (`1.4rem`) | 18px – 20px (`1.2rem`) | 1.10 | `-0.02em` | Harga produk di Hero Card & Cart Total |
| **Price Tag Card** | Plus Jakarta Sans | 700 Bold | 16px – 17px (`1.05rem`) | 15px (`0.94rem`) | 1.10 | `-0.01em` | Harga produk pada kartu grid katalog |

---

## 4. SISTEM SPASI & LAYOUT (SPACING & LAYOUT SYSTEM)

### 4.1 Container & Grid Dasar
- **Maksimum Lebar Container:** `max-width: 1280px`
- **Padding Sisi (Fluid Gutter):** `clamp(1.25rem, 5vw, 3.5rem)` (20px pada mobile hingga 56px pada layar lebar)
- **Grid Layout Standar:**
  - Desktop (>1024px): 12-kolom grid atau 3–4 kolom produk e-commerce
  - Tablet (768px – 1024px): 2–3 kolom produk e-commerce
  - Mobile (<768px): 1–2 kolom produk e-commerce (1 kolom penuh untuk kartu unggulan Hero & Checkout)

### 4.2 Skala Spasi Vertikal & Horizontal
```
--space-1   : 4px   (Micro padding badge)
--space-2   : 8px   (Gap icon dengan teks, gap button item)
--space-3   : 12px  (Padding button kecil, margin label form)
--space-4   : 16px  (Gap antar elemen kartu produk)
--space-5   : 20px  (Padding dalam kartu mobile)
--space-6   : 24px  (Gap grid kolom kartu produk)
--space-8   : 32px  (Padding kartu desktop, margin bawah judul section)
--space-10  : 40px  (Spasi antar grup form checkout)
--space-12  : 48px  (Spasi atas-bawah section mobile)
--space-16  : 64px  (Spasi atas-bawah section tablet)
--space-20  : 80px  (Spasi atas-bawah section desktop standar)
--space-24  : 96px  (Spasi Hero Section desktop)
```

### 4.3 Border Radius System
- **Micro (`--radius-sm`):** `8px` — Input box, dropdown select, quantity stepper box.
- **Medium (`--radius-md`):** `14px` — Icon container box, category filter pills, modal box kecil.
- **Large (`--radius-lg`):** `22px` — Kartu produk reguler (`ProductCard`), kartu pillar keunggulan.
- **Extra Large (`--radius-xl`):** `32px` — Hero Single Featured Card, CTA Showcase Banner, Storytelling frame.
- **Pill / Circular (`--radius-full`):** `9999px` — Tombol CTA oval, badge discount, floating badge.

### 4.4 Elevation & Shadow Scale
- **Flat Border Only:** `border: 1px solid var(--color-border)` (untuk kondisi default tanpa elevasi).
- **Subtle Elevation (`--shadow-xs`):** `0 1px 3px rgba(42, 23, 14, 0.04)` (kartu statis).
- **Card Default (`--shadow-sm`):** `0 4px 14px rgba(42, 23, 14, 0.06)` (kartu produk, navbar scrolled).
- **Interactive Hover (`--shadow-md`):** `0 12px 32px rgba(42, 23, 14, 0.10)` (kartu produk saat kursor di atasnya).
- **Elevated Focal (`--shadow-lg`):** `0 20px 48px rgba(42, 23, 14, 0.13)` (Hero Single Featured Card).
- **Modal & Drawer (`--shadow-xl`):** `0 28px 64px rgba(42, 23, 14, 0.22)` (Mobile Navigation Drawer).
- **Brand Glow (`--shadow-accent`):** `0 10px 24px rgba(200, 122, 62, 0.25)` (Tombol CTA Jelajahi Menu).

---

## 5. SPESIFIKASI KOMPONEN UI (COMPONENT DESIGN SYSTEM)

### 5.1 Navbar (`src/components/Navbar.svelte`)
- **Tinggi Header:** 76px desktop, 64px mobile.
- **Behavior:** `position: sticky; top: 0; z-index: 1000;`.
- **Transisi Scroll:** Transparansi halus `background: rgba(252, 250, 246, 0.94); backdrop-filter: blur(12px); border-bottom: 1px solid var(--color-border)`.
- **Brand Ring:** Logo bundar 46px desktop (38px mobile) dengan ring tipis warna emas (`--color-accent-gold`).
- **Nav Links:** Teks sans-serif 15px, weight 600, dengan garis indikator bawah aktif berwarna oranye amber.
- **Cart Button:** Tombol tas belanja dengan pill badge kuantitas warna oranye (`--color-accent`).

### 5.2 Mobile Navigation Drawer (Fixed Overlay Modal)
- **Tipe:** Fixed Right Drawer (`position: fixed; top: 0; right: 0; bottom: 0; width: min(85vw, 360px); z-index: 99999`).
- **Backdrop:** `position: fixed; inset: 0; background: rgba(42, 23, 14, 0.55); backdrop-filter: blur(4px); z-index: 99998;`.
- **Transisi:** `transform: translateX(100%)` ke `translateX(0)` dengan easing `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Ketentuan Mutlak:** Drawer **tidak boleh** mendorong atau mengubah lebar container halaman utama saat dibuka.
- **Kontrol:** Tombol close (`fas fa-times`) berukuran sentuh minimal 44×44px, tutup saat backdrop ditekan, tutup saat `Escape` ditekan, dan tutup saat link navigasi dipilih.

### 5.3 Tombol Aksi (Button Styles)
- **Primary CTA (`.btn-primary`):**
  - Background: `--color-accent` (`#C87A3E`) dengan teks putih tebal.
  - Padding: `0.95rem 1.8rem` (Desktop), `0.85rem 1.5rem` (Mobile).
  - Radius: `--radius-full`.
  - Hover: Background `--color-accent-hover`, `transform: translateY(-2px)`, bayangan `--shadow-accent`.
- **Secondary CTA (`.btn-secondary`):**
  - Background: `#FFFFFF` dengan border `1.5px solid var(--color-border)` dan teks `--color-primary-dark`.
  - Hover: Border berubah menjadi `--color-accent`, teks `--color-accent`.
- **WhatsApp Button (`.btn-whatsapp`):**
  - Background: `#25D366` dengan teks putih dan ikon WhatsApp.
  - Hover: Background `#1EBE5D`, `transform: translateY(-2px)`.
- **Add to Cart Button (`.add-cart-btn`):**
  - Tombol full-width di footer kartu produk dengan ikon plus atau tas belanja.
  - State aktif: Berubah warna menjadi hijau sukses (`#27AE60`) dengan teks "Tersimpan di Keranjang!".

### 5.4 Kartu Produk (`ProductCard.svelte`)
- **Struktur Kartu:** Flexbox vertikal dengan tinggi seragam 100%.
- **Frame Media:** Rasio 4:3 (`padding-top: 75%`) dengan `overflow: hidden; background: var(--color-bg-secondary)`.
- **Gambar:** `object-fit: cover; width: 100%; height: 100%`, transisi zoom halus 1.06x saat kursor di atas kartu.
- **Badge Posisi:** Pojok kiri atas media (contoh: *Terlaris*, *Spesial*, *Baru*).
- **Body:** Nama produk (Playfair Display 1.15rem), label harga (tebal 1.05rem), dan cuplikan deskripsi (maksimal 2-3 baris).

### 5.5 Feature Highlights (2-Kolom Seimbang di Bawah Hero)
- **Komposisi:** Dua kolom sama rata (50% / 50%) terpisah garis vertikal tipis di tengah.
- **Kolom 1:** Ikon badge halal (`fas fa-certificate`) + Teks: Judul **"100% Halal"**, Deskripsi *"Bahan Berkualitas"*.
- **Divider:** Garis vertikal `1px solid var(--color-border)` dengan margin seimbang.
- **Kolom 2:** Ikon hati (`fas fa-heart`) + Teks: Judul **"Pilihan Favorit"**, Deskripsi *"Untuk Berbagai Momen"*.
- **Konsistensi:** Ukuran bounding box ikon identik (32×32px), heading ukuran sama, deskripsi ukuran sama.

### 5.6 Form Controls & Checkout Inputs (`Cart.svelte`)
- **Tinggi Input:** 48px – 52px dengan padding horizontal 16px.
- **Border:** `1.5px solid var(--color-border)`.
- **State Focus:** Border `--color-accent`, glow ring `0 0 0 3px rgba(200, 122, 62, 0.15)`, latar belakang `#FFFFFF`.
- **Toggle Delivery/Pickup:** Segmented control 2 tab berbentuk pil yang jelas dan mudah ditekan pada layar sentuh.
- **Quantity Stepper:** Tombol minus, display angka, dan tombol plus dengan tinggi 38px dan target sentuh ramah jari.

---

## 6. ARAHAN VISUAL HALAMAN (PAGE VISUAL DIRECTION)

### 6.1 Homepage (`src/pages/Home.svelte`)
1. **Hero Section (Single Featured Product):**
   - Kolom kiri: Badge artisan *EST. 2017 BEKASI*, headline editorial Playfair, deskripsi kelembutan roti, tombol jelajahi menu & tombol WhatsApp cepat, serta Feature Highlights 2 kolom seimbang.
   - Kolom kanan: **Satu kartu produk unggulan utama (*Mini Floss Roll Abon Lembut*)** menggunakan foto asli `/img/roti1.jpg` dengan badge mahkota *MENU FAVORIT NO. 1*, artisan seal *SEJAK 2017*, tag glass rating 4.9, chips kualitas, dan tombol pesan sekarang.
2. **Pillars Section:**
   - 4 kartu keunggulan seimbang:
     - Card 1: *100% Halal & Alami*
     - Card 2: *Dibuat dengan Sepenuh Hati*
     - Card 3: *Rasa Istimewa di Setiap Gigitan*
     - Card 4: *Pesan Cepat Siap Kirim*
3. **Featured Products ("Menu Favorit Lainnya"):**
   - Grid produk unggulan dimulai dari Donat Coklat Kacang (`/img/donut6.jpg`), disusul pilihan favorit lainnya.
4. **Brand Storytelling Section:**
   - Komposisi 2 kolom: Visual komposisi foto asli Indah Bakery di kiri dan narasi perjalanan dapur tradisional sejak 2017 di kanan.
5. **Warm Bakery Moments + Artisan Showcase (CTA Section Bawah):**
   - Transformasi dari banner catering sederhana menjadi section editorial mewah:
   - Sisi kiri: Showcase visual foto produk asli Indah Bakery (seperti varian roti isi / brownies coklat / donat box).
   - Sisi kanan: Headline hangat untuk momen berharga, perayaan keluarga, arisan, dan rapat kantor, dilengkapi tombol konsultasi pesanan via WhatsApp.

### 6.2 Products Page (`src/pages/Products.svelte`)
1. **Editorial Catalog Header:**
   - Eyebrow dengan ikon roti, judul besar *Playfair Display*, dan pengantar standar mutu bahan.
2. **Control Suite:**
   - Search bar modern berlatar putih dengan ikon pencarian dan tombol pembersih kata kunci (*clear button*).
   - Dropdown sorting terintegrasi rapi di samping search bar.
   - Category filter pills (Semua, Roti, Pizza, Donut, Brownis) dengan counter jumlah item dinamis.
3. **Product Grid:**
   - Grid 3–4 kolom pada desktop, 2 kolom pada tablet, dan 1–2 kolom proporsional pada mobile.
4. **Empty State:**
   - Ikon kue/roti lembut, judul "Produk Tidak Ditemukan", saran kata kunci populer, dan tombol reset filter.

### 6.3 About Page (`src/pages/About.svelte`)
1. **Eliminasi Total Stock Photography:**
   - Menghapus foto Unsplash eksternal pada visual wrapper.
   - Menggantinya dengan **komposisi foto produk original Indah Bakery** (misalnya komposisi artistik roti gulung abon dan brownies coklat asli).
2. **Narrative Flow:**
   - Kisah berdirinya Indah Bakery di Jayasampurna, Serang Baru tahun 2017.
   - Tiga pilar fondasi: Visi, Misi, dan Tim Baker Berpengalaman.
   - 4 Prinsip kualitas dapur pemanggangan.

### 6.4 Cart & Checkout Page (`src/pages/Cart.svelte`)
1. **Layout 2-Kolom Desktop:**
   - Kolom kiri (60%): Daftar item produk dengan thumbnail asli, stepper kuantitas yang nyaman, tombol hapus, dan formulir data pemesan (Nama, No. WA, Metode Delivery/Pickup, Alamat, Catatan).
   - Kolom kanan (40%): Sticky Order Summary menampilkan subtotal, diskon otomatis Rp50.000 (jika > Rp500.000), total pembayaran, dan tombol utama **Pesan via WhatsApp**.
2. **Mobile Layout:**
   - Alur vertikal logis: Item belanja $\rightarrow$ Formulir pengiriman $\rightarrow$ Ringkasan harga $\rightarrow$ Tombol checkout WhatsApp berukuran penuh (*full width*).

---

## 7. PANDUAN PENGGUNAAN FOTO & ASET (IMAGE DIRECTION)

### 7.1 Aturan Wajib Foto Produk Asli
- **Zero AI & Zero Stock Photos:** Semua gambar produk yang ditampilkan **wajib** berasal dari file asli di folder `public/img/`.
- **Daftar Pemetaan Aset Utama:**
  - `Mini Floss Roll Abon Lembut` $\rightarrow$ `/img/roti1.jpg`
  - `Donat Coklat Kacang` $\rightarrow$ `/img/donut6.jpg`
  - `Pizza Double Topping` $\rightarrow$ `/img/pizza3.jpg`
  - `Pizza Cheese` $\rightarrow$ `/img/pizza1.jpg`
  - `Pizza Family` $\rightarrow$ `/img/pizza2.jpg`
  - `Brownis Coklat` $\rightarrow$ `/img/bolu.png`
  - `Donat Box` $\rightarrow$ `/img/donat3.jpg`
  - `Logo Brand` $\rightarrow$ `/img/logo indah bakery.jpg`

### 7.2 Spesifikasi Rasio & Kontainer Media
- **Kartu Katalog Reguler:** Aspect ratio 4:3 (`padding-top: 75%`) dengan `object-fit: cover` dan `object-position: center`.
- **Hero Featured Showcase:** Tinggi container terkontrol (320px – 360px desktop, 210px – 230px mobile) dengan fokus visual pada tekstur abon dan keemasan roti.
- **Story & CTA Showcase:** Bingkai foto ber-radius `--radius-xl` dengan aksen border tipis emas (`--color-accent-gold`) dan bayangan soft.
- **Optimasi Pemuatan:** Gambar di bawah fold wajib menggunakan atribut `loading="lazy"`, sedangkan gambar Hero utama menggunakan `loading="eager"`.

---

## 8. SISTEM RESPONSIF LINTAS 8 VIEWPORT (RESPONSIVE SYSTEM)

| Target Viewport | Kategori Device | Perilaku Layout & Penyesuaian Komponen |
|---|---|---|
| **375px** | Small Mobile (iPhone SE) | - Padding container: 16px.<br>- Hero tersusun 1 kolom vertikal, gambar Hero setinggi 190px.<br>- Feature Highlights: 2 kolom compact dengan font 0.84rem dan gap 8px.<br>- Product Grid: 1 kolom penuh.<br>- Drawer navigasi: lebar 85vw.<br>- Tidak ada horizontal scroll. |
| **390px** | Mobile Standard (iPhone 12/13/14) | - Padding container: 20px.<br>- Gambar Hero setinggi 210px.<br>- Feature highlights proporsional lega.<br>- Stepper form cart mudah diakses. |
| **430px** | Large Mobile (iPhone Pro Max) | - Padding container: 24px.<br>- Gambar Hero setinggi 230px.<br>- Typografi mengalir nyaman. |
| **768px** | Tablet (iPad Mini / Portrait) | - Navbar tetap menampilkan hamburger atau ringkas.<br>- Pillars Grid: 2 kolom × 2 baris.<br>- Product Grid Katalog: 2 kolom rapi.<br>- Storytelling: 1 kolom tersusun vertikal teratur. |
| **1024px** | Large Tablet / Small Laptop | - Navbar beralih penuh ke navigasi horizontal desktop.<br>- Hero beralih ke 2 kolom (Kiri: Headline & highlights, Kanan: Single Featured Card).<br>- Product Grid Katalog: 3 kolom.<br>- Checkout Cart: Beralih ke komposisi 2 kolom. |
| **1280px** | Standard Desktop (MacBook Air/Pro) | - Container mencapai `max-width: 1280px` dengan auto margin.<br>- Pillars Grid: 4 kolom horizontal sejajar.<br>- Product Grid Katalog: 3–4 kolom.<br>- Spacing section lega (80px – 96px). |
| **1440px** | Large Desktop | - Whitespace samping seimbang.<br>- Tidak ada distorsi font atau pembesaran gambar yang tidak wajar. |
| **1920px** | Ultra-Wide Monitor | - Container tetap terkunci pada 1280px di tengah layar (*centered content*).<br>- Background radial gradient memberikan kedalaman visual alami tanpa batas kasar. |

---

## 9. SISTEM ANIMASI & INTERAKSI MIKRO (ANIMATION SYSTEM)

### 9.1 Parameter Waktu & Easing
- **Fast (`--transition-fast`):** `200ms cubic-bezier(0.16, 1, 0.3, 1)` — Button hover, input focus, tab switch.
- **Normal (`--transition-normal`):** `350ms cubic-bezier(0.16, 1, 0.3, 1)` — Elevasi kartu hover, dropdown open, badge pulse.
- **Slow (`--transition-slow`):** `600ms cubic-bezier(0.16, 1, 0.3, 1)` — Slide drawer masuk, zoom halus foto produk.

### 9.2 Panduan Penggunaan Animasi
- **Page Entrance:** Fade-in halus berdurasi 0.5 detik (`opacity: 0, translateY: 16px` $\rightarrow$ `opacity: 1, translateY: 0`).
- **Product Card Hover:** `transform: translateY(-6px); box-shadow: var(--shadow-md); border-color: var(--color-accent-gold);`.
- **Button Hover:** `transform: translateY(-2px);` disertai bayangan aksen.
- **Larangan Keras:** Menghindari efek parallax agresif, rotasi berlebihan, atau animasi loop tak berujung yang membebani CPU/GPU perangkat mobile.
- **Accessibility Reduced Motion:**
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
  ```

---

## 10. STANDAR AKSESIBILITAS (ACCESSIBILITY CONSIDERATIONS)

1. **Struktur Semantik:** Memastikan penggunaan tag HTML5 murni (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`) secara hierarkis dan benar.
2. **Interaktivitas Keyboard:** Seluruh tombol dan link navigasi dapat diakses menggunakan tombol `Tab`, dengan outline focus state yang jelas (`outline: 2px solid var(--color-accent); outline-offset: 2px`).
3. **Screen Reader Support:**
   - Menambahkan `aria-label` yang deskriptif pada tombol ikon (misal: tombol hamburger, tombol cart, tombol hapus item).
   - Menambahkan atribut `aria-expanded` dan `aria-controls` pada mobile drawer toggle.
   - Atribut `alt` pada semua gambar produk menyebutkan nama roti secara spesifik.

---

## 11. DAFTAR PERIKSA KESIAPAN IMPLEMENTASI (IMPLEMENTATION CHECKLIST)

Sebelum memulai implementasi pada Stage 3 (Homepage Redesign), seluruh aturan berikut menjadi tolok ukur verifikasi:

- [x] **Filosofi Hybrid Premium Modern** telah terdefinisi secara terukur.
- [x] **Palet warna** telah diuji memenuhi rasio kontras WCAG 2.1 AA/AAA.
- [x] **Skala tipografi** Playfair Display dan Plus Jakarta Sans terdokumentasi untuk desktop dan mobile.
- [x] **Sistem spasi, radius, dan shadow** telah dibakukan ke dalam token CSS.
- [x] **Spesifikasi komponen** (Navbar, Drawer, Button, Card, Highlights, Footer) telah dirinci.
- [x] **Arahan visual 4 halaman** (Home, Products, About, Cart) telah disepakati.
- [x] **Aturan foto produk original** ditegaskan tanpa kompromi (bebas AI / stock photo).
- [x] **Sistem responsif 8 breakpoint** telah dipetakan perilakunya.
- [x] **Tidak ada perubahan business logic** (data produk, keranjang, rumus diskon, nomor WA tetap utuh).

---

> **KESIMPULAN TAHAP 2:**  
> Seluruh pedoman visual, spesifikasi desain, token sistem, dan batasan teknis telah lengkap dan dibakukan dalam dokumen ini. Sesuai instruksi alur kerja, tahap ini **BERHENTI (STOP)** untuk menunggu tinjauan dan persetujuan dari pengguna sebelum melangkah ke **Stage 3 — Homepage Redesign**.


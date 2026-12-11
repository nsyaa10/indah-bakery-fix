# DOKUMEN AUDIT UI/UX & RENCANA REDESIGN MENYELURUH
## INDAH BAKERY — HYBRID PREMIUM MODERN
**Konsep:** Premium Artisan Bakery — Modern Editorial — Elegant E-Commerce  
**Framework:** Svelte 5 + Vite  
**Tanggal:** 22 November 2026  
**Dokumen:** `docs/MAJOR_UI_UX_REDESIGN_AUDIT_AND_PLAN.md`

---

## 1. AUDIT AWAL MASALAH VISUAL & LAYOUT KESELURUHAN WEBSITE

Berdasarkan inspeksi menyeluruh pada kode sumber dan verifikasi rendering aktual di browser, ditemukan beberapa area penting yang perlu disempurnakan:

### A. Navbar & Navigation Drawer (`src/components/Navbar.svelte`)
1. **Cart Badge Alignment:** Pada cart count bernilai puluhan atau lebih, badge posisi absolut berpotensi menutupi sebagian ikon tas belanja atau bergeser ke tepi tombol.
2. **Kontras Tombol WhatsApp:** Tombol *"Pesan Cepat"* di navbar menggunakan warna dasar hijau WhatsApp `#25D366` dengan teks putih (rasio kontras 1.98:1, gagal WCAG AA). Perlu distandarkan dengan aksen editorial yang harmonis dan aksesibel.
3. **Mobile Navigation Drawer:**
   - Ikon menu harus konsisten dan memiliki spasi vertikal yang nyaman.
   - Drawer harus berperan sebagai *fixed overlay* independen dengan backdrop `rgba(42, 23, 14, 0.6)` tanpa menggeser (*no content layout shift*) elemen halaman di belakangnya.
   - Transisi buka-tutup drawer harus mulus dengan *escape key* listener yang solid.

### B. Homepage (`src/pages/Home.svelte`)
1. **Hero Section:**
   - Copywriting lead masih memuat klaim jadwal pemanggangan harian *"Dipanggang segar setiap subuh"* (belum terverifikasi secara operasional).
   - Strip kepercayaan memuat klaim *"100% Halal"* dan *"Dipanggang Segar Setiap Pagi"* yang harus disesuaikan menjadi narasi kualitas artisan netral (*Bahan Pilihan Bermutu & Cita Rasa Otentik*).
   - Multi-badge pada kartu produk unggulan hero (*Mini Floss Roll Abon Lembut*) pada layar sangat kecil (320px–360px) berisiko saling berdekatan jika padding kartu terlalu sempit.
2. **Editorial Storytelling Section:**
   - Menggunakan judul yang serupa dengan halaman About (*"Lebih dari Sekadar Roti"*), perlu diselaraskan ritme visualnya sebagai pengantar/preview yang ringkas.
   - Badge "20 Pilihan Menu Roti & Kue" harus proporsional dan tidak menutupi komposisi visual foto produk.
3. **Section CTA Bawah ("Warm Bakery Moments"):**
   - Mengandung badge *"DIPANGGANG SEGAR"* yang perlu diganti menjadi *"KREASI ARTISAN"*.
   - Duplikasi CTA WhatsApp yang memiliki tujuan serupa dengan tombol di navbar dan footer.

### C. Products Page (`src/pages/Products.svelte`)
1. **Product Card Grid Uniformity:**
   - Memastikan tinggi seluruh kartu produk pada baris yang sama tetap seragam (*equal height grid*) terlepas dari variasi panjang nama atau deskripsi produk.
   - Aspek rasio foto produk harus seragam 4:3 dengan `object-fit: cover`.
2. **Filter & Search Bar:**
   - Dropdown *"Urutkan: Menu Unggulan"* dan category pills yang telah disetujui harus dipertahankan 100% posisinya.
   - Transisi kartu saat filter kategori diaktifkan perlu dibuat halus tanpa loncatan layout.

### D. About Page (`src/pages/About.svelte`)
1. Telah melalui penyempurnaan Stage 4 dengan implementasi backdrop fotografi bakery berlapis, rasio kontras terverifikasi WCAG AA (Judul 16.41:1, Deskripsi 6.08:1, Eyebrow 4.58:1), dan lolos uji 10 target viewport.
2. Perlu memastikan tidak ada regresi styling global dari pembaruan halaman lain.

### E. Cart Page (`src/pages/Cart.svelte`)
1. **Mobile Header Composition:**
   - Judul *"Daftar Roti Pilihan"* pada layar kecil tidak boleh terpotong 3 baris.
   - Spasi antara badge jumlah item dan tombol *"Kosongkan"* harus memiliki susunan 2 baris yang lega dan vertikal sejajar.
2. **Order Summary & Form Kasir WhatsApp:**
   - Jarak input fields pada form pemesan harus rapi dengan label yang jelas.
   - Penegasan ringkasan diskon (Rp50.000 jika subtotal > Rp500.000) dan subtotal harus mudah dibaca sekilas.
   - Tampilan *empty cart state* harus memikat, elegan, dan memandu pengguna kembali ke katalog menu.

### F. Footer (`src/components/Footer.svelte`)
1. **Pembersihan Klaim Operasional & Sertifikasi:**
   - Menghapus klaim *"100% Halal & Terjamin"* dan *"Dipanggang Segar Setiap Pagi"*, menggantikannya dengan badge kualitas artisan (*Bahan Pilihan Bermutu* dan *Resep Otentik Sejak 2017*).
2. **Struktur 3 Kolom Desktop & Mobile Stacking:**
   - Menghindari pengulangan nomor telepon di bawah info alamat yang redundan dengan tombol WhatsApp resmi.
   - Jam Layanan Toko yang telah disetujui (06.00 – 21.00 WIB) dipertahankan 100%.

---

## 2. STANDAR DESIGN SYSTEM & ATURAN "NO OVERLAPPING"

### A. Palet Token Warna
- **Background Utama:** `#FCFAF6`
- **Background Sekunder:** `#F6F1E8`
- **Background Kartu:** `#FFFFFF`
- **Primary Text:** `#2A170E` (Espresso)
- **Secondary Text:** `#6E5C51` (Warm Slate)
- **Primary Accent:** `#C87A3E` (Caramel Crust)
- **Accent High-Contrast:** `#AE6228` / `#A3581F` (Terracotta untuk teks kecil WCAG AA $\ge 4.5:1$)
- **Gold Accent:** `#D4A373`
- **Border:** `#E8DFD1`
- **WhatsApp Accessible:** `#15803D` (Kontras 5.02:1 vs putih) / `#25D366` (hanya untuk icon fill)

### B. Tipografi
- **Headings & Display:** `Playfair Display`, serif, letter-spacing tajam, clamp scale (`clamp(1.8rem, 3.5vw, 3rem)`).
- **Body & UI Elements:** `Plus Jakarta Sans`, sans-serif, weight 400/500/600/700/800.

### C. Aturan Wajib Anti-Tumpang-Tindih (No Overlapping Rules)
1. **Layout Menggunakan Grid & Flexbox:** Tidak menggunakan `position: absolute` untuk elemen struktural utama (heading, paragraf, kartu, grid).
2. **Absolute Hanya untuk Dekorasi Overlay:** Elemen absolut hanya diizinkan untuk backdrop foto lembut (dengan `pointer-events: none` dan `z-index: 1`) atau badge kecil di sudut gambar dengan batasan `max-width` yang aman.
3. **Pencegahan Overflow:** Semua flex/grid item menggunakan `min-width: 0` untuk mencegah teks mendobrak container.
4. **Hierarki Z-Index Global Terstruktur:**
   - Background Ambient: `z-index: 1`
   - Content Container: `z-index: 2` – `z-index: 10`
   - Sticky Navbar: `z-index: 100`
   - Mobile Backdrop: `z-index: 1000`
   - Mobile Navigation Drawer: `z-index: 1050`
   - Dropdown Menu: `z-index: 200`

---

## 3. RENCANA TAHAPAN EKSEKUSI (10 TAHAP IMPLEMENTASI)

```mermaid
flowchart TD
    T1["1. Audit Awal & Setup Token Global (app.css)"] --> T2["2. Refinement Navbar & Mobile Drawer"]
    T2 --> T3["3. Refinement Homepage (Hero, Story, CTA)"]
    T3 --> T4["4. Refinement Products Page Grid & Consistency"]
    T4 --> T5["5. Validasi About Page Harmony"]
    T5 --> T6["6. Refinement Cart Page & WhatsApp Flow"]
    T6 --> T7["7. Refinement Footer & Contact Integrity"]
    T7 --> T8["8. Animasi Mikro & Micro-Interactions (Reduced-Motion Safe)"]
    T8 --> T9["9. Pengujian Multi-Viewport 10 Ukuran & No-Overlap"]
    T9 --> T10["10. Production Build, Screenshot & Final Report"]
```

---

## 4. INTEGRITAS FITUR BISNIS YANG DIJAMIN TETAP BERFUNGSI 100%
- Hash routing SPA: `#/`, `#/products`, `#/about`, `#/cart`.
- State keranjang belanja (`cart.js` + `localStorage` sync).
- 20 produk katalog asli dengan 5 kategori (Roti, Pizza, Donut, Brownis, Semua).
- Fitur pencarian instan + dropdown sorting + shortcut keyboard `Escape`.
- Aturan promo diskon: Rp50.000 jika subtotal > Rp500.000 (tepat Rp500.000 tidak diskon).
- Format pesanan WhatsApp otomatis ke nomor resmi `6283821927793`.
- 0 dependensi eksternal yang tidak diperlukan.

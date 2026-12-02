# STAGE 1 — MAJOR UI/UX RESEARCH, FULL WEBSITE AUDIT & REDESIGN MOCKUP
## INDAH BAKERY — HYBRID PREMIUM MODERN
**Platform:** Svelte 5 + Vite | **Dokumen:** `docs/MAJOR_UI_UX_REFINEMENT_STAGE_1.md`  
**Status:** DOKUMENTASI RISET, AUDIT, & MOCKUP PERANCANGAN (TAHAP 1 SELESAI — MENUNGGU PERSETUJUAN)  
**Aturan Tahap 1:** *Research, Audit, Design Direction, Mockup, dan Rencana Saja. Tidak ada perubahan pada kode aplikasi.*

---

## 1. EXECUTIVE SUMMARY

Indah Bakery telah melalui serangkaian evolusi teknis dan estetika dari sebuah website katalog sederhana menuju sebuah platform bakery e-commerce berbasis Svelte 5. Meskipun fungsionalitas inti (katalog produk, filter/pencarian, keranjang belanja, kalkulasi diskon otomatis, dan pemesanan WhatsApp terstruktur) telah teruji stabil, evaluasi komprehensif dari perspektif *Creative Direction* dan *Senior UI/UX Design* menunjukkan bahwa website masih membutuhkan lompatan kualitas visual. Tujuannya adalah mentransformasikan pengalaman pengguna dari sekadar "toko roti online fungsional" menjadi **"Digital Artisan Flagship Store"** bertaraf internasional yang hangat, bernyawa, menggugah selera (*appetizing*), dan memiliki daya pikat premium (*high-end editorial*).

Audit ini menggabungkan:
1. **Analisis Mendalam 9 Screenshot Anotasi Pengguna:** Menguraikan secara presisi setiap tanda silang merah (elemen yang harus dieliminasi atau didesain ulang total) dan tanda centang/lingkaran hijau (elemen yang disetujui untuk dipertahankan dan disempurnakan).
2. **Benchmark Riset 10 Toko Roti & Patisserie Kelas Dunia:** Mengeksplorasi Tartine Bakery, Levain Bakery, Breads Bakery, Dominique Ansel, Ladurée, Magnolia Bakery, Du Pain et des Idées, Gail's Bakery, Bourke Street Bakery, dan Cédric Grolet.
3. **Audit Menyeluruh Seluruh Halaman & Komponen:** Homepage, Products, About, Cart, Navbar, Mobile Navigation Drawer, dan Footer.
4. **Perancangan Desain Visual & Tata Letak:** Mengusung arah visual *Hybrid Premium Modern* (Warm Artisan Bakery + Premium Editorial + Modern E-Commerce).
5. **Rencana Integrasi Motion.dev:** Menganalisis kompatibilitas framework animasi modern dengan Svelte 5 Runes untuk menghadirkan mikrointeraksi mikro yang halus tanpa *layout shift* atau beban performa.
6. **Rencana Strategis SEO & Social Preview (Open Graph):** Menyiapkan spesifikasi aset visual 1200×630 px dan metadata untuk WhatsApp/sosial media.
7. **Mockup Redesign Multi-Device:** Menampilkan cetak biru visual tata letak desktop, tablet, dan mobile.

---

## 2. AUDIT WEBSITE SAAT INI (FULL WEBSITE UI/UX AUDIT)

Audit dilakukan secara objektif mencakup seluruh halaman dan komponen aktif di workspace `c:\Users\Nesya Ainiurrosi\Documents\Indah-Bakery-main`.

### A. Evaluasi Per Halaman & Komponen

#### 1. Header & Navigation Bar (`src/components/Navbar.svelte`)
- **Kelebihan:** Logo Indah Bakery dengan ring aksen tampak bersih; sticky navbar berfungsi mulus; counter badge keranjang bekerja secara reaktif.
- **Kekurangan:** Jarak antar-menu desktop terlalu renggang atau kurang memiliki bobot editorial; tombol WhatsApp *"Pesan Cepat"* di navbar sedikit terlalu mendominasi perhatian dibandingkan tombol *"Katalog Menu"*; belum ada indikator visual halus saat scroll melewati hero section.

#### 2. Mobile Navigation Drawer (`src/components/Navbar.svelte`)
- **Kelebihan:** Perbaikan ikon pada menu telah terverifikasi (keempat menu kini memiliki ikon 24px sejajar: Beranda `fa-home`, Menu Produk `fa-bread-slice`, Tentang Kami `fa-store`, Keranjang Belanja `fa-shopping-bag`). Drawer modal fixed overlay bekerja cepat dan responsif.
- **Kekurangan:** Latar belakang drawer masih polos tanpa tekstur atau aksen hangat bakery; bagian footer drawer dengan tombol WhatsApp hijau terlalu masif dan bisa diperhalus agar lebih menyatu dengan palet warm luxury.

#### 3. Homepage (`src/pages/Home.svelte`)
- **Kelebihan:** Hero section memiliki *punch line* yang kuat; kartu produk mini floss roll di samping hero memberikan visual produk langsung.
- **Kekurangan:** 
  - Section Hero terasa sedikit terisolasi karena latar belakangnya polos (#FCFAF6) tanpa ada kedalaman visual (*visual depth*), gradien hangat, atau fotografi atmosfer bakery.
  - Section *"Menu Favorit Lainnya"* memiliki transisi yang agak mendadak dari section sebelumnya.
  - Bagian penutup closing CTA terasa generik dengan tombol WhatsApp hijau standar yang kurang memiliki karakter artisan premium.

#### 4. Products Page (`src/pages/Products.svelte`)
- **Kelebihan:** Dropdown *"Menu Unggulan"* (sorting) telah disetujui (Screenshot 2); filter kategori berbasis pill bekerja instan tanpa reload; kartu produk (`ProductCard.svelte`) menampilkan foto asli produk dengan badge harga yang jelas.
- **Kekurangan:**
  - Header katalog *"Temukan Kelezatan Favorit Anda"* masih memiliki background polos krem tanpa latar visual bakery yang menggugah selera (seperti yang dianotasikan pada Screenshot 3 dengan tulisan *"gambar"*).
  - Jarak antara search input dan filter kategori sedikit padat pada layar mobile.
  - Grid produk pada viewport tablet 768px kadang terasa canggung jika kartu tidak memiliki tinggi yang seragam saat teks deskripsi berbeda panjang.

#### 5. About Page (`src/pages/About.svelte`)
- **Kelebihan:** Cerita otentik sejarah 2017 di Jayasampurna, Bekasi, memberikan kredibilitas lokal yang kuat; kartu nilai komitmen menyajikan informasi terstruktur.
- **Kekurangan:**
  - Section *"Lebih dari Sekadar Roti, Hadirkan Momen Istimewa"* (Screenshot 5) memiliki komposisi kartu statistik (2017, 20+, 06.00) yang kaku dan tata letak gambar kotak tunggal yang terasa statis seperti presentasi korporat, bukan kehangatan dapur artisan.
  - Section *"Dedikasi Sederhana untuk Cita Rasa yang Jujur"* (Screenshot 6) memiliki tumpukan dua foto (donat & pizza) yang terpotong kaku dengan margin overlapping yang kurang dinamis.
  - Kartu alamat lokasi gerai di bawah teks cerita terasa seperti komponen terpisah yang ditempelkan tanpa transisi visual yang menyatu.

#### 6. Cart Page (`src/pages/Cart.svelte`)
- **Kelebihan:** Perbaikan header responsif mobile (Screenshot 9) telah berhasil mengatasi teks terpotong 3 baris; ringkasan pesanan dan kalkulator promo diskon Rp50.000 berjalan akurat.
- **Kekurangan:**
  - Halaman Empty State (Screenshot 8) saat keranjang kosong hanya menampilkan ikon tas belanja generik dalam lingkaran krem, terasa dingin, sepi, dan tidak memotivasi pengunjung untuk berbelanja.
  - Header halaman keranjang pada Screenshot 7 memiliki ruang kosong yang terlalu luas di atasnya dengan garis merah pemisah yang kaku.
  - Form data pemesan di bawah daftar produk memerlukan hierarki visual yang lebih ramah pengguna agar pembeli tidak merasa sedang mengisi formulir administrasi yang rumit.

#### 7. Footer (`src/components/Footer.svelte`)
- **Kelebihan:** Warna latar belakang dark espresso (#2C1810) memberikan penutup yang kokoh; Google Maps tersemat rapi; jam buka toko tertera jelas.
- **Kekurangan (Berdasarkan Anotasi Screenshot 1):**
  - Kolom *"Navigasi Utama"* mubazir dan berulang karena pengguna sudah memiliki header/bottom bar (disilang merah oleh pengguna untuk dihapus).
  - Teks nomor telepon `+62 838-2192-7793` di bawah Hubungi Kami membuat tampilan sesak karena tombol WhatsApp sudah tersedia tepat di bawahnya (disilang merah oleh pengguna untuk dihapus).
  - Layout 4 kolom menjadi bolong/renggang jika kolom navigasi dihapus, sehingga membutuhkan penataan ulang menjadi grid 3 kolom yang proporsional dan seimbang.
  - Jam layanan toko (dilingkari hijau) membutuhkan penyempurnaan padding, kontras, dan tipografi agar lebih elegan.

---

## 3. DAFTAR MASALAH UI/UX BERDASARKAN PRIORITAS

| Halaman | Masalah Aktual | Dampak terhadap UX | Prioritas | Rekomendasi Solusi |
| :--- | :--- | :--- | :--- | :--- |
| **Footer** | Kolom Navigasi Utama redundan & nomor telepon teks menumpuk dengan tombol chat WA (Anotasi Screenshot 1). | Mengacaukan hierarki footer, visual sesak, dan fungsi navigasi duplikat. | **Critical** | Hapus kolom Navigasi Utama, hapus baris teks nomor telepon, tata ulang menjadi Grid 3-Kolom seimbang (Brand & Filosofi, Jam Layanan & Kontak Resmi, Peta Interaktif & Lokasi Gerai). |
| **Products** | Header katalog *"Temukan Kelezatan Favorit Anda"* memiliki latar polos tanpa atmosfer bakery (Anotasi Screenshot 3). | Halaman katalog terasa seperti e-commerce generik/dingin, kehilangan selera makan (*appetite appeal*). | **High** | Tambahkan background visual atmosfer bakery hangat (tekstur kayu artisan / dapur panggangan lembut) dengan dark/warm overlay, teks Playfair Display kontras tinggi, dan subtitle ringkas. |
| **About** | Tata letak section *"Lebih dari Sekadar Roti"* & *"Dedikasi Sederhana"* kaku dan monoton (Anotasi Screenshot 5 & 6). | Gagal menyampaikan emosi artisan dan cerita brand bernilai tinggi; terasa seperti brosur korporat. | **High** | Terapkan *Editorial Asymmetric Layout*, bingkai foto tumpang-tindih dengan shadow lembut, badge tahun berdiri terapung (*floating badge*), dan statistik terintegrasi elegan. |
| **Cart** | Empty state keranjang belanja sangat dingin dan tidak menarik (Anotasi Screenshot 8). | Pengunjung yang keranjangnya kosong tidak merasa terdorong untuk mengeksplorasi produk; *bounce rate* tinggi. | **High** | Rancang Empty State bertema artisan: ilustrasi keranjang roti hangat / icon bakery estetik, copywriting ramah menggugah selera, dan tombol CTA utama yang menonjol menuju menu terpopuler. |
| **Home** | Closing CTA section *"Temukan Pilihan Favorit Anda"* generik dengan tombol WhatsApp hijau kaku (Anotasi Screenshot 7). | Mengurangi impresi akhir website; terasa seperti template landing page murah. | **Medium** | Rancang section penutup berbingkai hangat (*curved card container*) dengan gradien subtle, tipografi mewah, tombol primer *"Jelajahi Katalog Lengkap"*, dan tombol WhatsApp sekunder yang harmonis. |
| **Cart** | Header Cart pada desktop dan mobile memiliki whitespace atas yang berlebihan (Anotasi Screenshot 7). | Pengguna harus menggulir lebih jauh untuk melihat isi keranjang; efisiensi visual berkurang. | **Medium** | Padatkan jarak vertikal header, integrasikan breadcrumb *"← Kembali Belanja"* dengan rapi, dan pertahankan layout 2-baris mobile yang sudah terverifikasi. |
| **Products** | Spacing filter kategori dan search bar pada layar tablet (768px–1024px) kurang dinamis. | Pengguna tablet mengalami sedikit pergeseran visual saat beralih kategori produk. | **Low** | Gunakan CSS Flexbox responsif dengan gap terstandarisasi 0.75rem dan horizontal scroll halus pada layar sempit. |
| **Navbar** | Tombol CTA WhatsApp desktop terlalu mendominasi dibanding navigasi katalog menu. | Pengunjung baru terdorong chat sebelum melihat produk di katalog. | **Low** | Sesuaikan bobot visual: jadikan *"Menu Produk"* sebagai fokus eksplorasi, tombol WhatsApp sebagai *action pill* pendukung yang proporsional. |

---

## 4. EKSPLORASI 10 REFERENSI WEBSITE BAKERY PREMIUM KELAS DUNIA

Untuk memastikan desain Indah Bakery memiliki standar internasional dan tidak sekadar meniru website lokal biasa, dilakukan eksplorasi komparatif terhadap 10 brand bakery, patisserie, dan e-commerce kuliner ternama:

| Website | URL | Karakter Desain | Hal Menarik yang Menonjol | Ide yang Diadaptasi untuk Indah Bakery |
| :--- | :--- | :--- | :--- | :--- |
| **1. Tartine Bakery** (San Francisco) | [tartinebakery.com](https://tartinebakery.com) | Warm Minimalism, Rustic Craftsmanship, Editorial Magazine Layout. | Fotografi roti bertekstur kasar dengan pencahayaan alami dramatis; tipografi serif klasik yang sangat anggun dipadukan dengan monospaced metadata (jam & oven batch). | Menggunakan warna dasar adonan fermentasi (*dough cream*), tipografi Playfair Display berkarakter kuat, dan badge waktu panggang (*"Dipanggang Subuh 06.00 WIB"*). |
| **2. Levain Bakery** (New York) | [levainbakery.com](https://levainbakery.com) | Playful Luxury, Sensory Macro-Photography, Bold Editorial E-Commerce. | Foto makro kue yang patah memperlihatkan lelehan cokelat hangat (*chocolate pull*); kartu produk bersih dengan penekanan pada tekstur renyah di luar, lembut di dalam. | Foto produk Indah Bakery (seperti Donat Lumer, Pizza Panggang, Mini Floss Roll) diberi fokus visual pada kelembutan tekstur isi dan keju leleh tanpa terdistorsi. |
| **3. Breads Bakery** (New York) | [breadsbakery.com](https://breadsbakery.com) | Clean Contemporary Artisan, High-Contrast Typography, Streamlined Order Flow. | Pemisahan alur yang sangat jelas antara pemesanan instan lokal dan pemesanan acara besar; mikrointeraksi kartu produk yang responsif dan tidak berisik. | Struktur pemesanan Indah Bakery diarahkan dengan jelas: *"Beli Satuan"* dan *"Paket Acara/Syukuran"*, dengan integrasi format checkout WhatsApp otomatis. |
| **4. Dominique Ansel** (NYC / Tokyo) | [dominiqueanselny.com](https://dominiqueanselny.com) | Haute Patisserie, Precision Luxury, Golden Accents, Architectural Layout. | Presentasi produk seperti perhiasan mewah (*culinary gems*); latar belakang bernuansa putih krem gading dengan aksen emas bakar (*burnished gold*). | Aksen warna `#C87A3E` dan `#D4A373` pada Indah Bakery digunakan secara presisi untuk menonjolkan produk spesial (*Signature Menu*) dan badge penawaran. |
| **5. Ladurée** (Paris) | [laduree.fr](https://laduree.fr) | Classic French Heritage, Regal Elegance, Pastel Warmth, Rich Border Framing. | Ornamen garis bingkai (*delicate hair-lines*), tipografi anggun, dan penyajian cerita sejarah brand sejak abad ke-19 yang membangkitkan rasa hormat dan prestise. | Menghadirkan *heritage framing* pada section cerita Indah Bakery (*"Artisan Patisserie Sejak 2017"* di Jayasampurna) untuk membangun kepercayaan konsumen. |
| **6. Magnolia Bakery** (New York) | [magnoliabakery.com](https://magnoliabakery.com) | Nostalgic Warmth, Sweet Comfort, Vibrant Appetite Appeal. | Copywriting yang sangat hangat dan personal; empty state keranjang yang manis dan ramah pengunjung dengan ajakan mencoba produk terlaris. | Transformasi Empty State halaman Cart Indah Bakery dengan copywriting ramah: *"Aroma Roti Hangat Menanti Anda"* disertai tombol rekomendasi menu. |
| **7. Du Pain et des Idées** (Paris) | [dupainetdesidees.com](https://dupainetdesidees.com) | Vintage French Boulangerie, Wood & Flour Textures, Timeless Tradition. | Penggunaan tekstur visual papan kayu jati tua dan permukaan marmer bertepung sebagai latar belakang halus yang tidak mengganggu keterbacaan teks. | Memberikan tekstur halus (*subtle noise & warm organic background*) pada header katalog produk agar terasa seperti meja dapur roti artisan sejati. |
| **8. Gail's Bakery** (London) | [gailsbread.co.uk](https://gailsbread.co.uk) | Modern British Neighborhood Bakery, Community-Focused, Honest Craft. | Informasi gerai lokal, jam operasional, dan komitmen bahan baku diposisikan sejajar dengan katalog menu; layout kartu asimetris yang dinamis. | Tata letak section *"Dedikasi Sederhana"* di halaman About dan kartu *"Jam Layanan Toko"* di Footer mengadopsi keterbukaan informasi gerai ala Gail's. |
| **9. Bourke Street Bakery** (Sydney) | [bourkestreetbakery.com.au](https://bourkestreetbakery.com.au) | Earthy Artisan, Rustic Sourdough Ethos, Bold Warm Contrast. | Kontras warna kopi pekat (*espresso black/brown*) pada footer yang berpadu dengan aksen terakota hangat; navigasi footer yang bersih dan bebas clutter. | Penataan ulang footer Indah Bakery menjadi 3 kolom bersih tanpa link navigasi redundan, mengutamakan kenyamanan membaca jam operasional dan peta gerai. |
| **10. Cédric Grolet** (Paris) | [cedric-grolet.com](https://cedric-grolet.com) | Ultra-Modern Editorial, Monochromatic Canvas for Vivid Food Art, Micro-animations. | Animasi halus saat kursor melayang di atas produk (*smooth scale transition*); transisi halaman tanpa hentakan (*seamless state changes*). | Menerapkan prinsip Motion.dev: kartu produk membesar halus (1.02x) saat disentuh, teks fade-up anggun saat masuk ke viewport tanpa *layout shift*. |

---

## 5. HASIL EVALUASI PERSPEKTIF PENGGUNA (12 PERTANYAAN PANDUAN)

1. **Apakah desainnya menarik perhatian pengunjung?**  
   *Evaluasi:* Bagian foto produk sudah sangat kuat karena menggunakan foto produk asli, namun latar belakang website yang serba putih-krem datar di beberapa section membuat visual cepat terasa jenuh setelah beberapa detik.  
   *Solusi:* Menambahkan kedalaman visual melalui tekstur hangat, gradien halus, dan bingkai editorial asimetris pada hero dan katalog.
2. **Apakah memberikan kesan premium?**  
   *Evaluasi:* Tipografi Playfair Display dan palet cokelat hangat sudah memberikan dasar yang baik, namun kehadiran tombol WhatsApp hijau terang yang berulang di 4 tempat berbeda menurunkan impresi kemewahan.  
   *Solusi:* Menjadikan WhatsApp sebagai kanal pemesanan resmi yang elegan dengan styling terpadu yang menyatu ke dalam design system.
3. **Apakah pengguna langsung memahami fungsi halaman?**  
   *Evaluasi:* Ya, struktur SPA dengan hash router (`#home`, `#products`, `#about`, `#cart`) sangat jelas dan cepat dimengerti.
4. **Apakah informasi mudah ditemukan?**  
   *Evaluasi:* Sangat mudah, tetapi beberapa informasi penting (jam layanan toko di footer) sebelumnya terdistraksi oleh kolom link navigasi dan teks nomor telepon ganda.
5. **Apakah teks terlalu panjang?**  
   *Evaluasi:* Pada halaman About, narasi cerita sejarah di beberapa bagian sedikit bertele-tele dan menyerupai esai panjang. Perlu dipadatkan menjadi format editorial bergaya *pull-quote* dan poin komitmen ringkas.
6. **Apakah foto produk sudah menjadi daya tarik utama?**  
   *Evaluasi:* Ya, 20 produk asli di `public/img/` memiliki daya tarik selera yang luar biasa. Desain harus bertindak sebagai galeri yang menyanjung foto-foto ini.
7. **Apakah hierarki visual jelas?**  
   *Evaluasi:* Pada Cart Header mobile sebelum perbaikan, hierarki terganggu oleh pembagian 3 baris. Sekarang sudah rapi, namun pada desktop perlu penyelarasan whitespace agar hierarki judul dan aksi lebih seimbang.
8. **Apakah layout terlalu monoton?**  
   *Evaluasi:* Ya, repetisi pola grid 2-kolom teks-di-kiri dan gambar-di-kanan pada halaman About dan Home terasa repetitif. Perlu variasi ritme (ritme asimetris, kartu terangkat, tumpukan foto artistik).
9. **Apakah ada komponen yang tidak memiliki fungsi?**  
   *Evaluasi:* Kolom "Navigasi Utama" di footer adalah komponen mubazir karena navigasi utama selalu dapat diakses melalui Navbar sticky dan Drawer mobile.
10. **Apakah terdapat navigasi atau CTA yang berulang?**  
    *Evaluasi:* Ditemukan 3 tombol WhatsApp di footer (teks nomor telepon, ikon chat, dan link kontak) serta penempatan tombol WhatsApp ganda di section closing CTA. Ini harus disederhanakan menjadi 1 aksi tegas per section.
11. **Apakah pengalaman mobile sudah nyaman?**  
    *Evaluasi:* Perbaikan Cart Header dan Drawer icon telah menyelesaikan masalah layout paling kritis. Namun, ukuran touch target dan whitespace pada empty state keranjang masih dapat dioptimalkan.
12. **Apakah website memberikan pengalaman yang membuat pengunjung terkesan (*WOW Effect*)?**  
    *Evaluasi:* Belum optimal. Website saat ini "rapi dan fungsional", tetapi belum memberikan "getaran emosional hangat" seperti saat seseorang melangkah masuk ke toko roti beraroma mentega dan vanilla segar. Inilah target utama Stage 1 & 2.

---

## 6. DESIGN DIRECTION: HYBRID PREMIUM MODERN

Arah desain memadukan tiga pilar utama:
1. **Warm Artisan Bakery:** Memancarkan aroma panggangan, kehangatan oven kayu, adonan segar, mentega murni, dan dedikasi kriya tangan.
2. **Premium Editorial:** Tipografi anggun ala majalah kuliner internasional (Kinfolk / Cereal Magazine), layout asimetris berjarak lega (*generous whitespace*), dan bingkai visual berkelas.
3. **Modern E-Commerce:** Alur transaksi instan, responsivitas kilat (Svelte 5), pencarian reaktif, dan checkout WhatsApp transparan tanpa friksi.

### A. Palet Warna Terstandarisasi

```
+-----------------------------------------------------------------------------+
| BACKGROUNDS                                                                 |
| #FCFAF6 (Base Canvas)   | #F6F1E8 (Warm Dough)    | #2C1810 (Dark Espresso)  |
+-----------------------------------------------------------------------------+
| ACCENTS & METALLICS                                                         |
| #C87A3E (Caramel Crust) | #AE6228 (Crust Hover)   | #D4A373 (Golden Honey)   |
+-----------------------------------------------------------------------------+
| TYPOGRAPHY & BORDERS                                                        |
| #2A170E (Primary Dark)  | #6E5C51 (Muted Warm)    | #E8DFD1 (Soft Border)    |
+-----------------------------------------------------------------------------+
```

| Token Desain | Kode Hex | Peruntukan Khusus | Alasan Pemilihan |
| :--- | :--- | :--- | :--- |
| `--color-bg` | `#FCFAF6` | Latar belakang kanvas utama seluruh halaman | Putih gading hangat yang nyaman di mata, tidak menyilaukan seperti `#FFFFFF` murni. |
| `--color-bg-secondary` | `#F6F1E8` | Kartu sekunder, wrapper section, strip aksen | Memberikan kontras lembut adonan roti dan mentega. |
| `--color-primary-dark` | `#2A170E` | Heading Playfair Display, teks utama, tombol primer | Warna biji kopi sangrai dan kerak roti gelap, memberikan bobot mewah dan keterbacaan tinggi. |
| `--color-accent` | `#C87A3E` | Tombol CTA utama, badge terlaris, icon penekanan | Warna karamel keemasan dan kulit pastry renyah yang menggugah selera (*appetizing*). |
| `--color-accent-hover` | `#AE6228` | State hover & active tombol utama | Menghasilkan feedback interaksi yang tegas saat ditekan/di-hover. |
| `--color-gold` | `#D4A373` | Bintang rating, badge sertifikasi oven, aksen border | Sentuhan kemewahan artisan patisserie tanpa kesan norak. |
| `--color-text-muted` | `#6E5C51` | Paragraf deskripsi, subtitle, metadata produk | Keterbacaan optimal tanpa kontras hitam yang terlalu menusuk mata. |
| `--color-border` | `#E8DFD1` | Garis pemisah, outline kartu, divider | Memisahkan blok konten secara halus tanpa mengotori ruang visual. |
| `--color-footer-bg` | `#2C1810` | Latar belakang footer dan modal aksen gelap | Memberikan jangkar visual yang kokoh dan berwibawa di akhir halaman. |

### B. Tipografi & Sistem Hirarki

- **Heading Display:** `Playfair Display`, serif berbobot 600 & 700 dengan letter-spacing sedikit rapat (`-0.015em`) untuk tampilan tajam layaknya tajuk majalah gaya hidup mewah.
- **Body & Interface Text:** `Plus Jakarta Sans`, sans-serif modern berbobot 400, 500, 600, dan 700 dengan keterbacaan prima pada resolusi layar mobile maupun monitor 4K.

---

## 7. EVALUASI SCREENSHOT ANOTASI & RENCANA REVISI SPESIFIK

Berikut adalah rencana tindakan terperinci untuk setiap screenshot yang dilampirkan pengguna:

### Screenshot 1 — Footer (`media_1795335685616_032a540b.jpg`)
- **Tanda Silang Merah 1 (Navigasi Utama):** Kolom Navigasi Utama (*Beranda Utama, Katalog Menu Pilihan, Cerita & Nilai Kami, Keranjang & Pemesanan*) dihapus secara permanen dari markup `Footer.svelte`.
- **Tanda Silang Merah 2 (Teks Nomor Telepon):** Baris teks `+62 838-2192-7793` di bawah Hubungi Kami dihapus untuk mengeliminasi duplikasi, karena tombol ikon WhatsApp resmi sudah berada tepat di bawahnya.
- **Tanda Lingkaran Hijau (Jam Layanan Toko):** Dipertahankan dan ditingkatkan kualitasnya:
  - Kotak jam layanan (`.hours-box`) diberi padding yang lebih proporsional (`1.2rem 1.4rem`), border halus (`rgba(200, 122, 62, 0.25)`), dan background gelap bergradien lembut.
  - Penataan hari (*Senin – Minggu*) dan jam operasional (*06.00 – 21.00 WIB*) dibuat sejajar dengan tipografi tabular.
  - Catatan roti hangat (*"Roti hangat mulai tersedia di display toko sejak pukul 06.30 WIB"*) diberi ikon jam berwarna emas karamel dengan teks bernuansa hangat.
- **Penataan Grid Footer Baru (3-Kolom Seimbang):**
  - **Kolom 1 (Brand & Nilai):** Logo bulat Indah Bakery, judul brand, tagline *"Artisan Patisserie • Est. 2017"*, paragraf dedikasi mutu, serta badge *"100% Halal"* & *"Dipanggang Segar Setiap Pagi"*.
  - **Kolom 2 (Jam Layanan & Hubungi Kami):** Jam operasional harian yang telah dirapikan, alamat fisik gerai Serang Baru, dan tombol sosial media (WhatsApp & TikTok).
  - **Kolom 3 (Lokasi Gerai & Peta):** Pengantar kunjungan gerai, peta interaktif Google Maps tersemat rapi, dan tombol navigasi petunjuk arah.

### Screenshot 2 — Products Sorting Menu (`media_1795335691718_893ab8a2.jpg`)
- **Tanda Centang Hijau (Dropdown "Menu Unggulan"):** Komponen dropdown sorting yang terletak di sisi kanan bilah pencarian sudah disetujui. Bentuk rounded pill, label *"Urutkan: Menu Unggulan"*, icon chevron, dan fungsionalitas sorting-nya dipertahankan 100% tanpa perubahan struktur.

### Screenshot 3 — Catalog Header Background (`media_1795335696694_84c4995f.jpg`)
- **Tanda Centang & Anotasi "Gambar":** Header katalog *"Temukan Kelezatan Favorit Anda"* memerlukan latar belakang visual bakery premium.
- **Rencana Revisi:**
  - Menghadirkan background visual bertema artisan bakery (nuansa permukaan marmer bertabur tepung halus dan oven rustic hangat dengan opacity terkontrol 18–25%).
  - Melapisi background dengan gradien hangat `#FCFAF6` menuju `#F6F1E8` agar teks Playfair Display tetap memiliki rasio kontras 12:1 (standar WCAG AAA).
  - Menyelaraskan teks deskripsi menjadi lebih memikat: *"Dari renyahnya pizza panggang hingga lembutnya donat lumer istimewa, temukan kreasi segar yang dipanggang dengan cinta setiap pagi di Bekasi."*

### Screenshot 4 — Home Hero Section (`media_1795335715150_5c3eca94.jpg`)
- **Kondisi:** Teks headline *"Cita Rasa Hangat yang Selalu Membuat Anda Ingin Kembali."* bersanding dengan kartu produk Mini Floss Roll Abon Lembut.
- **Rencana Revisi:**
  - Memberikan kedalaman latar belakang dengan aksen cahaya lembut (*warm golden ambient blur*) di belakang kartu produk untuk menonjolkan tekstur abon sapi dan olesan mayo.
  - Mempertegas tombol *"Jelajahi Menu Pilihan"* dengan mikrointeraksi hover yang lebih dinamis.

### Screenshot 5 — About Hero Story (`media_1795335721852_ab53bfc0.jpg`)
- **Kondisi:** Section *"Lebih dari Sekadar Roti, Hadirkan Momen Istimewa."*
- **Rencana Revisi:**
  - Mengubah layout dari grid 2-kolom statis menjadi komposisi editorial majalah.
  - Kartu statistik (2017 Hadir Melayani, 20+ Varian Menu Roti, 06.00 Buka Setiap Hari) dibuat menyatu secara organik dengan divider tipis vertikal, bukan kotak-kotak terpisah yang kaku.
  - Foto roti Mini Floss Roll diberi bingkai sudut membulat elegan dengan aksen cap stempel *"Artisan Recipe Since 2017"*.

### Screenshot 6 — About Dedikasi Sederhana (`media_1795335727483_eae885fc.jpg`)
- **Kondisi:** Section *"Dedikasi Sederhana untuk Cita Rasa yang Jujur."* dengan tumpukan foto donat dan pizza.
- **Rencana Revisi:**
  - Mengatur komposisi *image layering* asimetris: foto donat sebagai latar belakang artistik dengan sudut melengkung besar, foto pizza panggang bertumpuk di kuadran kanan bawah dengan bayangan lembut (*multi-layered depth*).
  - Mengintegrasikan kartu informasi gerai toko di bagian bawah teks cerita dengan desain yang lebih menyatu ke latar kanvas.

### Screenshot 7 — Home / About Closing CTA (`media_1795335733215_a21918ff.jpg`)
- **Kondisi:** Section *"Temukan Pilihan Favorit Anda."* dengan tombol menu dan WhatsApp.
- **Rencana Revisi:**
  - Mengubah kotak CTA menjadi *warm artisan banner card* bergradien kaya dari `#2A170E` ke `#1F110A` dengan teks berwarna krem emas (`#F6F1E8`), menciptakan titik henti visual yang mewah sebelum footer.
  - Tombol primer: *"Buka Katalog Roti & Kue"* dengan warna emas karamel (`#C87A3E`).
  - Tombol sekunder: *"Konsultasi Pesanan via WhatsApp"* dengan outline emas halus dan ikon WhatsApp bernuansa serasi (menghilangkan tombol hijau mencolok yang merusak keselarasan palet).

### Screenshot 8 — Cart Empty State (`media_1795335739074_af0c316f.jpg`)
- **Kondisi:** Tampilan keranjang kosong saat ini terasa sunyi dan monoton dengan garis batas merah kaku.
- **Rencana Revisi:**
  - Mengganti ikon lingkaran polos dengan visual artisan yang memikat: ilustrasi keranjang roti hangat berhias pita emas halus atau komposisi foto produk terpopuler semi-transparan.
  - Headline komunikatif: *"Keranjang Belanja Anda Masih Menanti"*
  - Subtitle: *"Aroma panggangan roti manis, donat lembut lumer, dan pizza istimewa kami siap melengkapi hari Anda. Yuk, pilih menu favorit keluarga!"*
  - Tombol aksi utama: *"Mulai Jelajahi Menu Lezat"* mengarahkan langsung ke halaman produk dengan posisi terpusat yang mantap.

### Screenshot 9 — Cart Active State (`media_1795335745176_943adbea.jpg`)
- **Kondisi:** Layout 2-kolom daftar produk dan ringkasan pesanan.
- **Rencana Revisi:**
  - Mempertahankan tata letak 2-baris pada mobile header (`Daftar Roti Pilihan` baris 1; badge jumlah + tombol kosongkan baris 2).
  - Merapikan kartu ringkasan biaya agar kartu promo hemat (klaim potongan Rp50.000) memiliki visual yang lebih memikat layaknya voucher eksklusif.

---

## 8. REKOMENDASI TYPOGRAPHY & COPYWRITING

Prinsip copywriting baru: **"Jujur, Hangat, Menggugah Selera, dan Lugas Tanpa Kiasan Kosong"**.

### Tabel Transformasi Copywriting

| Lokasi / Section | Copywriting Lama | Copywriting Baru yang Direkomendasikan | Alasan & Peningkatan UX |
| :--- | :--- | :--- | :--- |
| **Homepage Hero Subheading** | *"Sejak 2017, Indah Bakery mendedikasikan keahlian memanggang aneka roti bertekstur lembut, donat lumer istimewa, pizza gurih panggang, dan brownies fudgy kaya coklat murni. Dipanggang segar setiap subuh untuk menemani hari Anda."* | *"Dibuat dengan tangan, dipanggang segar setiap subuh sejak 2017 di Bekasi. Hadirkan kelembutan otentik roti, donat lumer, pizza gurih, dan brownies legit di setiap momen keluarga Anda."* | Lebih ringkas, ritmis, menegaskan pembuatan artisan dan kesegaran harian tanpa kalimat bertumpuk. |
| **Products Catalog Header** | *"Jelajahi aneka kreasi roti lembut istimewa, donat bertabur topping lumer, pizza gurih panggang keju, dan brownies legit dari Indah Bakery untuk menemani hari Anda."* | *"Pilihan roti hangat bertekstur lembut, donat lumer, pizza kaya topping, dan brownies fudgy panggang segar siap dipilih untuk melengkapi harimu."* | Langsung mengundang tindakan (*action-oriented*), memicu selera makan, dan tidak bertele-tele. |
| **About Hero Title** | *"Lebih dari Sekadar Roti, Hadirkan Momen Istimewa."* | *"Kehangatan Roti Segar, Cerita Tulus dari Dapur Kami."* | Lebih membumi, otentik, menghindari klaim klise korporat, selaras dengan karakter artisan lokal. |
| **Cart Empty State Title** | *"Keranjang Masih Kosong"* | *"Keranjang Belanja Anda Masih Menanti"* | Lebih mengundang dan ramah (*welcoming*), tidak terkesan menegur pengguna. |
| **Cart Empty State Desc** | *"Sepertinya Anda belum memilih roti atau aneka camilan favorit hari ini. Yuk, jelajahi aneka donat empuk, roti gurih, pizza panggang, dan brownies fudgy kami di katalog menu!"* | *"Belum ada aroma roti hangat di sini. Temukan aneka kreasi favorit Anda dan nikmati kelezatan segar langsung dari oven Indah Bakery hari ini."* | Menggunakan citra panca indera (*sensory imagery: aroma roti hangat*) untuk mendorong konversi belanja. |
| **Closing CTA Section** | *"Temukan Pilihan Favorit Anda. Jelajahi berbagai kreasi roti, donat, pizza, dan brownies Indah Bakery untuk melengkapi sarapan pagi, acara keluarga, atau kebutuhan konsumsi rapat dan syukuran Anda."* | *"Siap Menikmati Kelezatan Roti Hangat Hari Ini? Baik untuk teman sarapan pagi, camilan keluarga, hingga pesanan khusus acara besar—kami siap memanggang yang terbaik untuk Anda."* | Menegaskan dua kapabilitas utama: kebutuhan harian personal dan pesanan partai besar/acara. |

---

## 9. RENCANA INTEGRASI MOTION.DEV & MIKROINTERAKSI

Studi teknis integrasi `motion.dev` (sebelumnya Motion One) dengan **Svelte 5 Runes** dan Vite:

### A. Kompatibilitas Teknis dengan Svelte 5
- `motion` (versi core v11+) beroperasi secara natif pada Web Animations API (WAAPI), menghasilkan animasi yang dieksekusi langsung pada browser compositor thread (60–120 FPS tanpa jank).
- **Pendekatan Integrasi Ideal untuk Svelte 5:**
  Menggunakan custom Svelte Action / Runes attachment:
  ```svelte
  <script>
    import { animate, inView, hover } from 'motion';

    function scrollFadeUp(node) {
      inView(node, () => {
        animate(node, { opacity: [0, 1], y: [24, 0] }, { duration: 0.6, easing: [0.16, 1, 0.3, 1] });
      });
    }

    function cardHover(node) {
      return hover(node, () => {
        animate(node, { y: -4, scale: 1.015 }, { duration: 0.25, easing: 'ease-out' });
        return () => animate(node, { y: 0, scale: 1 }, { duration: 0.25, easing: 'ease-out' });
      });
    }
  </script>

  <div use:scrollFadeUp use:cardHover class="product-card">...</div>
  ```

### B. Pemetaan Lokasi & Hierarki Animasi

| Komponen | Jenis Animasi | Durasi & Easing | Alasan UX |
| :--- | :--- | :--- | :--- |
| **Hero Headlines & Product Card** | Staggered Fade-Up (`opacity: 0->1, y: 30->0`) | Durasi 0.7s, stagger 0.12s, cubic-bezier(0.16, 1, 0.3, 1) | Memberikan impresi mewah saat pertama kali website dimuat. |
| **Product Grid Cards** | Batch Viewport Stagger | Durasi 0.45s, interval 0.08s | Menghilangkan kesan halaman "kaget/meloncat" saat katalog digulir. |
| **Category Pill Filter** | Layout Animation / Smooth Indicator Slide | Durasi 0.25s, spring physics | Memberikan feedback taktil instan saat pengguna menyaring roti, donat, atau pizza. |
| **Cart Quantity Stepper** | Scale Bounce (`scale: [1, 1.15, 1]`) | Durasi 0.18s | Memberi konfirmasi visual mikro saat jumlah item diubah. |
| **Promo Card Claim Alert** | Shimmer Gold Glow (`box-shadow glow loop`) | Durasi 2.5s infinite | Menarik perhatian pembeli bahwa mereka berhak atas diskon Rp50.000. |

### C. Perlindungan Aksesibilitas (`prefers-reduced-motion`)
Untuk pengguna yang mengaktifkan preferensi pengurangan gerak, seluruh animasi otomatis dinonaktifkan:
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

## 10. RESPONSIVE DESIGN PLANNING (10 VIEWPORT TARGET)

Perencanaan tata letak adaptif mencakup 10 titik resolusi pengujian:

```
+-------------------------------------------------------------------------------------------------------+
|  VIEWPORT MATRIKS INDAH BAKERY                                                                        |
|  320px | 360px | 375px | 390px | 430px | 768px | 1024px | 1280px | 1440px | 1920px                   |
|  [-- Compact Mobile --] [ Large Mobile ] [ Tablet Port/Land ] [-- Laptop & Desktop HD/Ultra --]       |
+-------------------------------------------------------------------------------------------------------+
```

1. **320px (Compact Mobile - iPhone SE Gen 1 / Galaxy Fold cover):**
   - Padding container: `0.75rem`.
   - Grid produk: 1 kolom penuh.
   - Cart header: 2 baris (Judul baris 1; badge & kosongkan baris 2).
   - Footer: 1 kolom tumpuk vertikal dengan jarak antar-elemen yang lega.
2. **360px (Android Standard - Galaxy A/S series):**
   - Padding container: `1rem`. Grid produk: 1 kolom dengan visual thumbnail 84px pada keranjang.
3. **375px & 390px (Modern Mobile - iPhone 12/13/14/15):**
   - Viewport standar mobile. Typography Playfair Display pada hero 2.2rem.
   - Touch target minimal 44×44 px untuk seluruh tombol interaktif.
4. **430px (Large Mobile - iPhone Pro Max / Plus):**
   - Hero layout tetap 1 kolom terpusat dengan padding kartu produk yang lebih lega.
5. **768px (Tablet Portrait - iPad Mini / Air):**
   - Navbar beralih dari hamburger drawer ke horizontal menu bersih.
   - Grid produk: 2 kolom seragam.
   - Layout About: 2 kolom berimbang dengan gambar di sisi kanan.
   - Footer: 2 kolom (Kolom 1: Brand & Jam; Kolom 2: Kontak & Peta).
6. **1024px (Tablet Landscape / Small Laptop):**
   - Grid produk: 3 kolom.
   - Cart layout: Transisi ke 2 kolom (Kiri: Daftar belanja & Form; Kanan: Ringkasan Sticky).
7. **1280px & 1440px (Desktop HD Standard):**
   - Container maksimal: `1200px` terpusat (*margin: 0 auto*).
   - Grid produk: 3 atau 4 kolom proporsional.
   - Footer: Grid 3 kolom seimbang (Brand, Jam & Kontak, Lokasi Gerai).
8. **1920px (Large Desktop / Ultrawide):**
   - Kanvas utama terkunci pada `max-width: 1320px` agar tidak terjadi perenggangan teks (*no over-stretching*).

---

## 11. SEO & SOCIAL MEDIA PREVIEW PLANNING (OPEN GRAPH)

Ketika tautan Indah Bakery dibagikan melalui WhatsApp, Facebook Messenger, Twitter/X, atau Telegram, preview visual harus tampil mewah dan memikat.

### A. Rencana Tag Metadata di `index.html`
```html
<!-- Primary SEO -->
<title>Indah Bakery — Artisan Bakery & Patisserie Sejak 2017</title>
<meta name="description" content="Nikmati kehangatan aneka roti artisan lembut, donat lumer istimewa, pizza panggang gurih, dan brownies fudgy lezat yang dipanggang segar setiap subuh di Jayasampurna, Bekasi." />
<link rel="canonical" href="https://indahbakery.com/" />

<!-- Open Graph / WhatsApp / Facebook -->
<meta property="og:type" content="website" />
<meta property="og:url" content="https://indahbakery.com/" />
<meta property="og:title" content="Indah Bakery — Artisan Patisserie Sejak 2017" />
<meta property="og:description" content="Dipanggang Segar Setiap Pagi. Pilihan aneka roti lembut, donat empuk lumer, pizza panggang, dan camilan istimewa di Bekasi." />
<meta property="og:image" content="https://indahbakery.com/img/indah-bakery-og.jpg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:site_name" content="Indah Bakery" />
<meta property="og:locale" content="id_ID" />

<!-- Twitter Cards -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Indah Bakery — Artisan Patisserie Sejak 2017" />
<meta name="twitter:description" content="Dipanggang Segar Setiap Pagi. Pesan mudah langsung via WhatsApp resmi Indah Bakery." />
<meta name="twitter:image" content="https://indahbakery.com/img/indah-bakery-og.jpg" />
```

### B. Spesifikasi Aset Gambar `public/img/indah-bakery-og.jpg`
- **Dimensi:** 1200 × 630 px (Aspek rasio standar 1.91:1).
- **Komposisi Visual:**
  - Sebelah Kiri: Logo resmi Indah Bakery dengan bingkai emas, teks Playfair Display *"Artisan Bakery & Patisserie"*, dan tagline *"Dipanggang Segar Setiap Subuh • Est. 2017"*.
  - Sebelah Kanan: Komposisi foto produk asli beresolusi tinggi (Mini Floss Roll Abon, Pizza Double Topping, dan Donat Tiramisu bertabur biskuit) dengan pencahayaan hangat dan menggugah selera.
  - Border luar: Bingkai halus warna terakota `#C87A3E` dengan latar belakang adonan hangat `#F6F1E8`.

---

## 12. AUDIT NAVIGASI & FITUR KOMPREHENSIF

| Halaman | Elemen / Fitur | Fungsi Utama | Status Audit | Rekomendasi Solusi UX |
| :--- | :--- | :--- | :--- | :--- |
| **Footer** | Kolom Navigasi Utama | Tautan ke Beranda, Menu, Cerita, Keranjang | **REDUNDAN** | **HAPUS** total sesuai tanda silang merah Screenshot 1. Navigasi sudah terwakili sempurna di Navbar dan Drawer. |
| **Footer** | Teks Nomor Telepon `+62 838...` | Teks statis nomor WhatsApp | **DUPLIKAT** | **HAPUS** baris teks sesuai tanda silang merah Screenshot 1. Cukup gunakan tombol ikon WhatsApp interaktif. |
| **Footer** | Jam Layanan Toko | Informasi jam buka harian | **VALID** | **PERTAHANKAN & RAPIKAN** sesuai lingkaran hijau Screenshot 1. Beri styling kartu jam yang lebih anggun. |
| **Footer** | Peta Lokasi Google Maps | Tautan dan iframe lokasi gerai | **VALID** | **PERTAHANKAN**. Pastikan link petunjuk arah dapat dibuka mulus di Google Maps mobile. |
| **Products** | Dropdown Menu Unggulan | Pengurutan produk (Rekomendasi, Harga, Alfabet) | **DISETUJUI** | **PERTAHANKAN 100%** sesuai centang hijau Screenshot 2. Jangan ubah posisi, bentuk, atau logikanya. |
| **Products** | Filter Kategori Pill | Filter 5 kategori (Semua, Roti, Pizza, Donat, Brownies) | **VALID** | **PERTAHANKAN**. Sempurnakan transisi active state dengan Motion.dev. |
| **Home** | Tombol CTA WhatsApp Hero | Membuka pesan WhatsApp untuk pemesanan instan | **VALID** | **PERTAHANKAN**. Samakan styling agar selaras dengan palet hangat. |
| **Home** | Tombol CTA WhatsApp Closing | Membuka konsultasi pesanan acara | **REDUNDAN** | **SELEKSI**. Ubah menjadi tombol sekunder ber-outline emas hangat, bukan tombol hijau solid ganda. |
| **Cart** | Tombol Kosongkan Keranjang | Menghapus seluruh item belanja | **VALID** | **PERTAHANKAN**. Desain 2 baris mobile terverifikasi rapi dan responsif. |
| **Cart** | Stepper Quantity (- / +) | Mengubah jumlah item reaktif | **VALID** | **PERTAHANKAN**. Pertahankan batas minimal 1 dan sinkronisasi store cart. |
| **Cart** | Form Data Pemesan & Pengiriman | Mengumpulkan Nama, WA, Alamat, Catatan | **VALID** | **PERTAHANKAN**. Sempurnakan visual input focus state agar lebih bersih dan elegan. |
| **Cart** | Diskon Promo Otomatis | Potongan Rp50.000 jika subtotal > Rp500.000 | **VALID** | **PERTAHANKAN 100%**. Jangan ubah rumus bisnis (tepat Rp500.000 tidak dapat diskon). |

---

## 13. MOCKUP REDESIGN (CETAK BIRU TATA LETAK MULTI-DEVICE)

Berikut adalah visualisasi tata letak arsitektur baru untuk halaman-halaman yang mengalami penyempurnaan mayor:

### A. Mockup Desktop — Footer Baru (3-Kolom Seimbang)

```
+---------------------------------------------------------------------------------------------------------+
| LUXURY ACCENT BORDER (1px Gradient #C87A3E to #D4A373)                                                  |
+---------------------------------------------------------------------------------------------------------+
|                                                                                                         |
|  [KOLOM 1: BRAND IDENTITY]            [KOLOM 2: JAM LAYANAN & KONTAK]       [KOLOM 3: LOKASI GERAI]     |
|                                                                                                         |
|   (Logo Indah Bakery)                 JAM LAYANAN TOKO                      LOKASI GERAI                |
|   INDAH BAKERY                        +---------------------------------+   Kunjungi toko fisik kami:   |
|   Artisan Patisserie • Est. 2017      |  Senin – Minggu                 |                               |
|                                       |  06.00 – 21.00 WIB              |   +-----------------------+   |
|   Menghadirkan kehangatan cita        |                                 |   | [ Google Maps Frame ] |   |
|   rasa otentik setiap hari. Dari      |  (i) Roti hangat tersedia di    |   |   Jayasampurna, Serang|   |
|   oven tradisional ke meja keluarga   |      display sejak 06.30 WIB    |   |   Baru, Bekasi 17530  |   |
|   Anda dengan bahan bermutu tinggi.   +---------------------------------+   +-----------------------+   |
|                                                                                                         |
|   [ 100% Halal ]                      HUBUNGI KAMI                          [-> Buka di Google Maps ]   |
|   [ Dipanggang Segar Tiap Pagi ]      Jl. Kongsi No. 2, Jayasampurna,                                   |
|                                       Serang Baru, Bekasi 17530                                         |
|                                                                                                         |
|                                       [(WA Icon)]  [(TikTok Icon)]                                      |
|                                                                                                         |
+---------------------------------------------------------------------------------------------------------+
|  © 2026 Indah Bakery. Hak Cipta Dilindungi Undang-Undang.                 Crafted with Passion • Fresh   |
+---------------------------------------------------------------------------------------------------------+
```

### B. Mockup Desktop — Products Header Baru (Dengan Background Atmosfer Bakery)

```
+---------------------------------------------------------------------------------------------------------+
| [ BACKGROUND ARTISAN: Subtle warm bakery ambience with soft gradient overlay ]                          |
|                                                                                                         |
|                                  [ KOLEKSI PILIHAN • DIPANGGANG SEGAR ]                                 |
|                                                                                                         |
|                              Temukan Kelezatan Favorit Anda                                             |
|                                                                                                         |
|             Pilihan roti hangat bertekstur lembut, donat lumer istimewa, pizza panggang                 |
|                   dan brownies legit siap menemani setiap momen istimewa Anda.                          |
|                                                                                                         |
|   +-------------------------------------------------------------+   +-------------------------------+   |
|   | (Search Icon) Cari roti abon, donat, pizza keju, brownies.. |   | Urutkan: [ Menu Unggulan  v ] |   |
|   +-------------------------------------------------------------+   +-------------------------------+   |
|                                                                                                         |
|   [ Semua Menu (20) ]  [ Roti (10) ]  [ Donat (6) ]  [ Pizza (3) ]  [ Brownies (1) ]                    |
|                                                                                                         |
+---------------------------------------------------------------------------------------------------------+
```

### C. Mockup Desktop — About Section Baru (Editorial Asymmetric Layout)

```
+---------------------------------------------------------------------------------------------------------+
|  [KOLOM KIRI: NARASI EDITORIAL]                    [KOLOM KANAN: COMPOSITION ARTWORK]                   |
|                                                                                                         |
|   • CERITA OTENTIK KAMI                                                                                 |
|                                                     +---------------------------------------+           |
|   Kehangatan Roti Segar,                            | [ FOTO UTAMA: Mini Floss Roll ]       |           |
|   Cerita Tulus dari Dapur Kami.                     | Dimensi anggun dengan sudut rounded   |           |
|                                                     |                                       |           |
|   Sejak 2017 di Jayasampurna, Serang Baru,          |       (Badge Terapung:)               |           |
|   kami mendedikasikan ketelitian memanggang         |       * Artisan Recipe Since 2017 *   |           |
|   aneka kreasi tanpa rekayasa rasa berlebihan.      +---------------------------------------+           |
|   Bagi kami, kelezatan sejati lahir dari                                                                |
|   perhatian pada detail: waktu fermentasi yang      +---------------------------------------+           |
|   pas dan ketepatan suhu oven pemanggang.           | Dipanggang Segar Setiap Pagi          |           |
|                                                     | Dari oven hangat langsung ke tanganmu |           |
|   +-------------------+-----------------------+     +---------------------------------------+           |
|   | 2017              | 20+                   |                                                         |
|   | Hadir Melayani    | Varian Pilihan        |                                                         |
|   +-------------------+-----------------------+                                                         |
|   | 06.00 WIB         | 100% Halal            |                                                         |
|   | Buka Setiap Hari  | Bahan Mutu Terjamin   |                                                         |
|   +-------------------+-----------------------+                                                         |
|                                                                                                         |
|   [ Jelajahi Menu Pilihan -> ]                                                                          |
|                                                                                                         |
+---------------------------------------------------------------------------------------------------------+
```

### D. Mockup Mobile — Cart Header & Empty State Baru

```
+-------------------------------------------+
| <- Kembali ke Katalog Menu                |
|                                           |
|             KERANJANG BELANJA             |
|                                           |
|      +-----------------------------+      |
|      |                             |      |
|      |    (  Bakery Bag Art  )     |      |
|      |                             |      |
|      |  Keranjang Belanja Anda     |      |
|      |       Masih Menanti         |      |
|      |                             |      |
|      |  Belum ada aroma roti       |      |
|      |  hangat di sini. Yuk pilih  |      |
|      |  aneka donat empuk, roti    |      |
|      |  gurih, dan pizza favorit!  |      |
|      |                             |      |
|      |  +-----------------------+  |      |
|      |  | Mulai Jelajahi Menu   |  |      |
|      |  +-----------------------+  |      |
|      +-----------------------------+      |
|                                           |
+-------------------------------------------+
```

### E. Mockup Mobile — Cart Active State (Layout 2-Baris Terverifikasi)

```
+-------------------------------------------+
| +---------------------------------------+ |
| | Daftar Roti Pilihan                   | |  <- Baris 1: Judul 100% Full Width
| |                                       | |
| | [ 2 item ]             [🗑 Kosongkan] | |  <- Baris 2: Badge Kiri & Tombol Kanan
| +---------------------------------------+ |
|                                           |
| [ Item 1: Roti Abon Sapi Spesial ]        |
| [ Item 2: Donat Tiramisu Glaze ]          |
|                                           |
| +---------------------------------------+ |
| | INFORMASI PENGIRIMAN & PEMESAN        | |
| | Nama Lengkap: [                    ]  | |
| | WhatsApp:     [                    ]  | |
| | Alamat:       [                    ]  | |
| +---------------------------------------+ |
|                                           |
| +---------------------------------------+ |
| | RINGKASAN BIAYA                       | |
| | Subtotal:                  Rp 24.000  | |
| | Diskon Promo:                   Rp 0  | |
| | Total:                     Rp 24.000  | |
| |                                       | |
| | [ Kirim Pesanan via WhatsApp -> ]     | |
| +---------------------------------------+ |
+-------------------------------------------+
```

---

## 14. BUSINESS LOGIC YANG WAJIB DIPERTAHANKAN (NON-NEGOTIABLE)

Seluruh logika bisnis yang telah dibangun dan diuji pada tahap-tahap sebelumnya **TIDAK BOLEH DIUBAH** sedikit pun:
1. **Framework & Arsitektur:** Svelte 5 (Runes / Writable Stores) + Vite SPA.
2. **Routing:** Hash routing (`src/stores/router.js`) dengan rute aktif: `home`, `products`, `about`, `cart`.
3. **Data Produk:** 20 produk asli di `src/data/products.js` dengan harga, gambar di `public/img/`, dan deskripsi otentik.
4. **Kategori Produk:** 5 kategori tetap (`Semua Menu`, `Roti Gurih`, `Pizza Panggang`, `Donat`, `Brownies`).
5. **Mekanisme Keranjang (`src/stores/cart.js`):**
   - Menambah produk (`addItem`), mengurangi (`removeItem`), mengubah jumlah, dan mengosongkan (`clearCart`).
   - Sinkronisasi otomatis ke `localStorage` dengan key `'cart'`.
6. **Rumus Diskon Bisnis:**
   - Subtotal $> \text{Rp } 500.000 \implies$ Diskon Promo otomatis $\text{Rp } 50.000$.
   - Subtotal $\le \text{Rp } 500.000 \implies$ Diskon Promo $\text{Rp } 0$.
   - Tepat $\text{Rp } 500.000$ **TIDAK MENDAPATKAN DISKON** (kondisi strictly $> 500000$).
   - Total pembayaran tidak boleh negatif.
7. **Kanal WhatsApp Resmi:** Nomor `6283821927793` (+62 838-2192-7793).
8. **Format Pesanan WhatsApp:** Struktur pesan checkout otomatis yang menyusun daftar item, total pembayaran, nama pemesan, dan alamat pengiriman dengan rapi dan ramah.

---

## 15. TAHAPAN PRIORITAS IMPLEMENTASI SELANJUTNYA (STAGE 2 & SETERUSNYA)

Jika dokumen Stage 1 ini telah disetujui pengguna, roadmap implementasi berikutnya adalah:

- **Stage 2 — Refinement Footer & Global Design Tokens:**
  - Menghapus kolom Navigasi Utama dan nomor telepon di `Footer.svelte`.
  - Menerapkan Grid 3-Kolom yang seimbang pada footer desktop & mobile.
  - Mempercantik kotak Jam Layanan Toko sesuai persetujuan.
- **Stage 3 — Products Page Header & Background Refinement:**
  - Mengintegrasikan background visual bakery bernuansa hangat pada header katalog `Products.svelte`.
  - Mempertahankan dropdown *Menu Unggulan* yang sudah disetujui.
- **Stage 4 — About Page Editorial Layout & Storytelling:**
  - Mengimplementasikan tata letak majalah asimetris pada section *Lebih dari Sekadar Roti* dan *Dedikasi Sederhana*.
  - Menata ulang tumpukan foto produk donat & pizza agar lebih artistik.
- **Stage 5 — Cart Page Empty State & Layout Polish:**
  - Merancang ulang Empty State dengan visual bakery hangat dan ajakan belanja yang ramah.
  - Menyempurnakan form data pemesan dan ringkasan biaya.
- **Stage 6 — Motion.dev Subtle Micro-interactions & Polish:**
  - Menambahkan animasi fade-up dan scale hover yang ringan dan bebas jank.
- **Stage 7 — Final Responsive QA, SEO Open Graph Setup & Build Verification:**
  - Pengujian lintas 10 viewport dan pengujian production build Vite (`npm run build`).

---

## 16. STOP CONDITION & KESIMPULAN

Dokumen **STAGE 1 — MAJOR UI/UX RESEARCH, FULL WEBSITE AUDIT & REDESIGN MOCKUP** telah selesai disusun secara komprehensif, objektif, dan mendalam. Sesuai instruksi:
- **TIDAK ADA KODE ATAU CSS YANG DIUBAH PADA TAHAP INI.**
- **TIDAK ADA DEPENDENCY BARU YANG DIINSTAL.**
- **STATUS SAAT INI: STOP & MENUNGGU PERSETUJUAN DARI PENGGUNA.**

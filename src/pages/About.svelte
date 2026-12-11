<script>
  import { router } from "../stores/router.js";
  import { fade, fly } from "svelte/transition";
  import { cubicOut } from "svelte/easing";

  // 4 Core Brand Commitment Pillars
  const brandPillars = [
    {
      num: "01",
      icon: "solar:heart-bold",
      title: "Dibuat Sepenuh Hati",
      desc: "Setiap adonan diolah perlahan dengan perhatian penuh pada konsistensi tekstur lembut dan keharmonisan rasa yang pas.",
      badge: "Artisan Craft"
    },
    {
      num: "02",
      icon: "lucide:leaf",
      title: "Bahan Pilihan Alami",
      desc: "Butter murni pilihan dan bahan baku premium tanpa bahan pengawet kimia berbahaya. Aman untuk seluruh keluarga.",
      badge: "100% Halal"
    },
    {
      num: "03",
      icon: "lucide:flame",
      title: "Fresh dari Oven Setiap Hari",
      desc: "Oven kami menyala sejak pagi hari. Roti yang Anda nikmati selalu dalam kondisi segar, hangat, dan wangi alami.",
      badge: "Panggang Tiap Hari"
    },
    {
      num: "04",
      icon: "solar:smile-circle-bold",
      title: "Pelayanan Hangat & Ramah",
      desc: "Melayani dengan ketulusan langsung di gerai toko maupun pemesanan via WhatsApp dengan kemasan bersih dan rapi.",
      badge: "Tepat Waktu"
    }
  ];

  // 3 Milestone Roadmap Steps
  // Interactive Hotspot Pins State (Image 8)
  let activeHotspot = null; // null | 'seal' | 'product'

  function toggleHotspot(id) {
    if (activeHotspot === id) {
      activeHotspot = null;
    } else {
      activeHotspot = id;
      // Di layar mobile/tablet, gulirkan lembut agar kartu info di bawah foto langsung terlihat nyaman
      if (typeof window !== "undefined" && window.innerWidth <= 1024) {
        setTimeout(() => {
          const dock = document.querySelector(".hotspot-dock-popup");
          if (dock) {
            dock.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        }, 120);
      }
    }
  }

  // Interactive Philosophy Reveal State (Awalnya gambar dulu, klik baru muncul teks)
  let isPhilosophyRevealed = false;

  function togglePhilosophy() {
    isPhilosophyRevealed = !isPhilosophyRevealed;
  }

  const milestones = [
    {
      year: "2017",
      phase: "Langkah Awal",
      title: "Dapur Pertama di Jayasampurna",
      desc: "Dimulai dari satu oven tradisional sederhana, kami meracik resep keluarga dan melahirkan Mini Floss Roll abon yang seketika dicintai warga sekitar.",
      highlight: "🍞 Kelahiran Mini Floss Roll"
    },
    {
      year: "2020",
      phase: "Inovasi Rasa",
      title: "Ekspansi Donat & Pizza Artisan",
      desc: "Menjawab antusiasme pelanggan, kami memperluas kreasi dengan aneka donat glaze lembut, brownies fudgy premium, dan pizza keju porsi keluarga.",
      highlight: "🍕 20+ Varian Menu Baru"
    },
    {
      year: "2024+",
      phase: "Layanan Unggulan",
      title: "Pilihan Utama Katering & Acara",
      desc: "Dipercaya instansi kantor, sekolah, hingga ratusan keluarga Cikarang untuk menyediakan paket snack box higienis dalam berbagai momen spesial.",
      highlight: "🎁 Ribuan Snack Box Terkirim"
    }
  ];
</script>

<div class="about-page fade-in">
  <!-- =========================================================================
       SECTION 1: HERO — THE ARTISAN HERITAGE (EDITORIAL DUAL-LAYER SHOWCASE)
       ========================================================================= -->
  <header class="about-hero">
    <div class="luxury-container hero-grid">
      <!-- Left Narrative Pane -->
      <div class="hero-text-pane">
        <div class="hero-kicker-pill">
          <iconify-icon icon="solar:stars-minimalistic-bold" class="sparkle-gold" aria-hidden="true"></iconify-icon>
          <span>KISAH PERJALANAN &bull; RESEP OTENTIK SEJAK 2017</span>
        </div>

        <h1 class="hero-title">
          Dari Dapur Tradisional Hingga Menjadi <span class="highlight-text">Pilihan Keluarga</span> Cikarang
        </h1>

        <p class="hero-lead">
          Sejak 2017, Indah Bakery mendedikasikan setiap adonan dengan ketulusan hati. Menggunakan resep otentik warisan dan butter murni, kami menghadirkan kehangatan roti segar langsung ke meja makan keluarga Anda.
        </p>

        <!-- 3 Independent Trust Badges (Pisah Rapi - Gambar 3) -->
        <div class="hero-trust-row" role="list" aria-label="Jaminan Kualitas Indah Bakery">
          <div class="individual-trust-pill" role="listitem">
            <span class="trust-icon-bubble bg-green-subtle" aria-hidden="true">
              <iconify-icon icon="lucide:check-circle-2" class="text-green"></iconify-icon>
            </span>
            <span class="trust-pill-text">100% Halal &amp; Higienis</span>
          </div>

          <div class="individual-trust-pill" role="listitem">
            <span class="trust-icon-bubble bg-orange-subtle" aria-hidden="true">
              <iconify-icon icon="lucide:flame" class="text-orange"></iconify-icon>
            </span>
            <span class="trust-pill-text">Fresh Oven Setiap Hari</span>
          </div>

          <div class="individual-trust-pill" role="listitem">
            <span class="trust-icon-bubble bg-amber-subtle" aria-hidden="true">
              <iconify-icon icon="solar:star-bold" class="text-amber"></iconify-icon>
            </span>
            <span class="trust-pill-text">Rating 4.9/5 Pelanggan</span>
          </div>
        </div>

        <!-- Action Link to Products -->
        <div class="hero-action-row">
          <button
            class="btn-hero-primary shimmer-action"
            on:click={() => router.navigate("products")}
          >
            <span>Lihat Menu Artisan Kami</span>
            <iconify-icon icon="lucide:arrow-right" aria-hidden="true"></iconify-icon>
          </button>
          <a
            href="https://wa.me/6283821927793?text=Halo%20Indah%20Bakery%2C%20saya%20ingin%20tanya%20seputar%20produk%20dan%20lokasi%20toko."
            target="_blank"
            rel="noopener noreferrer"
            class="btn-hero-secondary"
          >
            <iconify-icon icon="fa6-brands:whatsapp" class="wa-icon" aria-hidden="true"></iconify-icon>
            <span>Tanya via WhatsApp</span>
          </a>
        </div>
      </div>

      <!-- Right Visual: Layered Dual-Media Artisan Stage with Unobstructed Hotspots -->
      <div class="hero-visual-pane">
        <div class="hero-stage-card">
          <!-- Main Hero Photo Frame with Clickable Corner Hotspot Pins (Photo stays 100% uncovered!) -->
          <div class="hero-primary-frame">
            <div class="hero-img-canvas">
              <img
                src="/img/roti7.jpg"
                alt="Dedikasi Pembuatan Roti Tradisional Indah Bakery"
                class="hero-main-img"
                loading="eager"
              />
              <div class="hero-img-gradient-overlay" aria-hidden="true"></div>
            </div>

            <!-- Hotspot Pin 1: Top-Left (Resep Otentik 2017) -->
            <div class="hotspot-wrapper hotspot-top-left">
              <button
                type="button"
                class="hotspot-pin-btn {activeHotspot === 'seal' ? 'is-active' : ''}"
                on:click={() => toggleHotspot('seal')}
                aria-label="Lihat info keaslian resep (tampil di bawah foto)"
                title="Klik untuk melihat info resep di bawah foto"
              >
                <span class="pin-ring animate-ping" aria-hidden="true"></span>
                <span class="pin-core">
                  <iconify-icon icon="solar:stars-minimalistic-bold"></iconify-icon>
                </span>
                <span class="pin-tag-label">Resep 2017</span>
              </button>
            </div>

            <!-- Hotspot Pin 2: Bottom-Right (Donat & Pastry) -->
            <div class="hotspot-wrapper hotspot-bottom-right">
              <button
                type="button"
                class="hotspot-pin-btn {activeHotspot === 'product' ? 'is-active' : ''}"
                on:click={() => toggleHotspot('product')}
                aria-label="Lihat info donat & pastry (tampil di bawah foto)"
                title="Klik untuk melihat info produk di bawah foto"
              >
                <span class="pin-ring animate-ping" aria-hidden="true"></span>
                <span class="pin-core">
                  <iconify-icon icon="solar:bag-heart-bold"></iconify-icon>
                </span>
                <span class="pin-tag-label">Donat Favorit</span>
              </button>
            </div>

            <!-- Subdued bottom guidance pill -->
            <div class="hero-photo-guide-pill" aria-hidden="true">
              <iconify-icon icon="lucide:hand" class="text-gold"></iconify-icon>
              <span>Ketuk pin pada foto untuk melihat info di bawah</span>
            </div>
          </div>

          <!-- DOCK AREA STRICTLY BELOW PHOTO: Dynamic Popup or Default Cards (NEVER covers the bread photo!) -->
          {#if activeHotspot}
            <div
              class="hotspot-dock-popup"
              role="region"
              aria-label="Informasi Detail"
              in:fly={{ y: 16, duration: 650, easing: cubicOut }}
              out:fade={{ duration: 250, easing: cubicOut }}
            >
              <div class="dock-ambient-glow" aria-hidden="true"></div>

              <div class="popup-dock-header">
                <div class="popup-dock-kicker">
                  <iconify-icon icon="solar:sparkles-bold" class="text-gold" aria-hidden="true"></iconify-icon>
                  <span>{activeHotspot === 'seal' ? 'EST. 2017 • CIKARANG' : 'PRODUK UNGGULAN INDAH BAKERY'}</span>
                </div>
                <button
                  type="button"
                  class="popup-dock-close"
                  on:click={() => (activeHotspot = null)}
                  aria-label="Tutup info"
                >
                  <span>Tutup</span>
                  <iconify-icon icon="lucide:x"></iconify-icon>
                </button>
              </div>

              <div class="popup-dock-content-wrapper">
                {#if activeHotspot === 'seal'}
                  <div class="popup-dock-body">
                    <div class="popup-dock-icon bg-cream text-amber">
                      <iconify-icon icon="solar:medal-ribbons-star-bold"></iconify-icon>
                    </div>
                    <div class="popup-dock-text">
                      <h4 class="popup-dock-title">Artisan Patisserie &amp; Resep Warisan</h4>
                      <p class="popup-dock-desc">
                        Resep otentik warisan keluarga dipanggang segar setiap hari menggunakan 100% butter murni dan tepung terigu premium tanpa bahan pengawet.
                      </p>
                    </div>
                  </div>
                {:else if activeHotspot === 'product'}
                  <div class="popup-dock-body">
                    <img src="/img/donat3.jpg" alt="Donat Artisan" class="popup-dock-thumb" />
                    <div class="popup-dock-text">
                      <h4 class="popup-dock-title">Donat &amp; Pastry Lembut Terfavorit</h4>
                      <p class="popup-dock-desc">
                        Tekstur empuk lembut tahan lama dengan aneka topping lezat dan resep otentik yang disukai ribuan pelanggan setia Cikarang.
                      </p>
                      <div class="popup-dock-meta">
                        <span class="rating-badge">★ 4.9 Rating</span>
                        <span class="sold-badge">Ribuan Kotak Terjual</span>
                      </div>
                    </div>
                  </div>
                {/if}
              </div>
            </div>
          {/if}
        </div>
      </div>
    </div>
  </header>

  <!-- =========================================================================
       SECTION 2: LUXURY BENTO STATS STRIP (INTERACTIVE & ANIMATED)
       ========================================================================= -->
  <section class="stats-strip-section">
    <div class="luxury-container">
      <div class="bento-stats-grid">
        <!-- Stat 1: 2017 -->
        <div class="bento-stat-card card-hover-lift">
          <div class="bento-icon-circle bg-cream text-amber">
            <iconify-icon icon="solar:calendar-date-bold" aria-hidden="true"></iconify-icon>
          </div>
          <div class="bento-stat-content">
            <span class="bento-stat-value">2017</span>
            <h3 class="bento-stat-label">Tahun Berdiri</h3>
            <p class="bento-stat-desc">Dimulai dari dapur rumahan tradisional di Jayasampurna, Cikarang.</p>
          </div>
        </div>

        <!-- Stat 2: 20+ Varian -->
        <div class="bento-stat-card card-hover-lift">
          <div class="bento-icon-circle bg-orange text-orange">
            <iconify-icon icon="lucide:croissant" aria-hidden="true"></iconify-icon>
          </div>
          <div class="bento-stat-content">
            <span class="bento-stat-value">20+</span>
            <h3 class="bento-stat-label">Varian Menu Spesial</h3>
            <p class="bento-stat-desc">Kreasi roti lembut, donat artisan, pizza oven &amp; brownies fudgy.</p>
          </div>
        </div>

        <!-- Stat 3: 100% Resep Otentik -->
        <div class="bento-stat-card card-hover-lift">
          <div class="bento-icon-circle bg-green text-green">
            <iconify-icon icon="solar:shield-check-bold" aria-hidden="true"></iconify-icon>
          </div>
          <div class="bento-stat-content">
            <span class="bento-stat-value">100%</span>
            <h3 class="bento-stat-label">Bahan Baku Alami</h3>
            <p class="bento-stat-desc">Butter murni tanpa pengawet kimia berbahaya. 100% Halal terjamin.</p>
          </div>
        </div>

        <!-- Stat 4: Ribuan Pelanggan -->
        <div class="bento-stat-card card-hover-lift">
          <div class="bento-icon-circle bg-rose text-rose">
            <iconify-icon icon="solar:heart-bold" aria-hidden="true"></iconify-icon>
          </div>
          <div class="bento-stat-content">
            <span class="bento-stat-value">Ribuan</span>
            <h3 class="bento-stat-label">Pelanggan Setia</h3>
            <p class="bento-stat-desc">Dipercaya ratusan keluarga &amp; instansi untuk pesanan snack box rutin.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- =========================================================================
       SECTION 3: FILOSOFI & CERITA DAPUR KAMI (INTERACTIVE REVEAL CARD)
       Awalnya foto visual dengan tombol trigger, ketika diklik baru muncul teks dengan animasi keren!
       ========================================================================= -->
  <section class="philosophy-section" id="filosofi-section">
    <div class="luxury-container">
      <!-- Persistent Unified Card for Soft, Smooth Transition -->
      <div
        class="philosophy-card {isPhilosophyRevealed ? 'is-revealed' : 'is-unrevealed'}"
      >
        <!-- Left Visual Column (Photo) -->
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div
          class="philosophy-visual-box {!isPhilosophyRevealed ? 'is-clickable' : ''}"
          on:click={!isPhilosophyRevealed ? togglePhilosophy : undefined}
          title={!isPhilosophyRevealed ? 'Ketuk foto atau tombol untuk membuka cerita filosofi' : undefined}
        >
          <!-- Floating Artisan Stamp -->
          <div class="philosophy-badge-float float-gentle">
            <iconify-icon icon="solar:stars-minimalistic-bold" class="text-gold" aria-hidden="true"></iconify-icon>
            <span>Dibuat Penuh Ketulusan</span>
          </div>

          <!-- Image Frame -->
          <div class="philosophy-img-frame">
            <img
              src="/img/roti1.jpg"
              alt="Filosofi Pembuatan Roti Indah Bakery"
              class="philosophy-img"
              loading="lazy"
            />
            <div class="philosophy-overlay-gradient" aria-hidden="true"></div>
          </div>

          <!-- Prominent Interactive Trigger Overlay -->
          <div class="philosophy-trigger-overlay {isPhilosophyRevealed ? 'is-hidden' : ''}">
            <button
              type="button"
              class="philosophy-trigger-pill pulse-glow-btn"
              on:click|stopPropagation={togglePhilosophy}
              aria-label="Buka cerita filosofi dapur kami"
            >
              <span class="trigger-ring animate-ping" aria-hidden="true"></span>
              <span class="trigger-icon-bubble">
                <iconify-icon icon="solar:book-bookmark-bold" aria-hidden="true"></iconify-icon>
              </span>
              <div class="trigger-caption">
                <strong class="trigger-title">Buka Filosofi Dapur Kami</strong>
                <span class="trigger-subtitle">Ketuk untuk membaca rahasia kehangatan roti &rarr;</span>
              </div>
            </button>
          </div>
        </div>

        <!-- Right Narrative Column (Revealed with soft, gradual easing) -->
        {#if isPhilosophyRevealed}
          <div
            class="philosophy-narrative-box is-open"
            in:fly={{ x: 24, duration: 950, delay: 180, easing: cubicOut }}
            out:fade={{ duration: 400, easing: cubicOut }}
          >
            <div class="narrative-inner">
              <!-- Header Row with Kicker & Close Button -->
              <div class="narrative-top-bar">
                <div class="story-kicker-pill">
                  <iconify-icon icon="solar:chat-round-like-bold" class="sparkle-gold" aria-hidden="true"></iconify-icon>
                  <span>FILOSOFI DAPUR KAMI</span>
                </div>
                <button
                  type="button"
                  class="btn-close-narrative"
                  on:click={togglePhilosophy}
                  aria-label="Tutup cerita"
                  title="Tutup kembali ke foto"
                >
                  <span>Tutup</span>
                  <iconify-icon icon="lucide:x" aria-hidden="true"></iconify-icon>
                </button>
              </div>

              <h2 class="philosophy-title">
                Roti Hangat Bukan Sekadar Makanan, Tapi Kehangatan di Meja Makan
              </h2>

              <p class="philosophy-paragraph">
                Bagi kami, setiap adonan yang mengembang setiap hari adalah sebuah amanah. Kami memilih tepung pilihan, ragi alami, dan butter murni tanpa bahan pengawet kimiawi, agar setiap gigitan menghadirkan nostalgia kehangatan rumah.
              </p>

              <!-- Luxury Pullquote Capsule -->
              <blockquote class="philosophy-pullquote">
                <span class="quote-sign" aria-hidden="true">&ldquo;</span>
                <p>
                  &ldquo;Roti terbaik lahir dari kesabaran menguleni, ketepatan memanggang, dan cinta yang tak pernah berkurang sejak hari pertama.&rdquo;
                </p>
              </blockquote>

              <!-- Value Checkpoints with Glowing Iconify Badges -->
              <div class="philosophy-checklist">
                <div class="check-item">
                  <span class="check-icon">
                    <iconify-icon icon="lucide:check-circle-2" class="text-green" aria-hidden="true"></iconify-icon>
                  </span>
                  <span>Butter Berkualitas &amp; Pilihan Bahan Baku Segar</span>
                </div>
                <div class="check-item">
                  <span class="check-icon">
                    <iconify-icon icon="lucide:check-circle-2" class="text-green" aria-hidden="true"></iconify-icon>
                  </span>
                  <span>Fermentasi Alami Menghasilkan Tekstur Lembut Sempurna</span>
                </div>
                <div class="check-item">
                  <span class="check-icon">
                    <iconify-icon icon="lucide:check-circle-2" class="text-green" aria-hidden="true"></iconify-icon>
                  </span>
                  <span>Dipanggang Segar Setiap Pukul 05.00 Pagi</span>
                </div>
              </div>
            </div>
          </div>
        {/if}
      </div>
    </div>
  </section>

  <!-- =========================================================================
       SECTION 4: TIMELINE — JEJAK LANGKAH PERJALANAN (ROADMAP VISUAL KEREN)
       ========================================================================= -->
  <section class="timeline-section">
    <div class="luxury-container">
      <div class="section-intro-center">
        <div class="section-kicker-pill">
          <iconify-icon icon="solar:route-bold" class="sparkle-gold" aria-hidden="true"></iconify-icon>
          <span>JEJAK LANGKAH KAMI</span>
        </div>
        <h2 class="section-heading">Tumbuh Bersama Kepercayaan Anda</h2>
        <p class="section-subheading">
          Perjalanan konsistensi cita rasa dari oven tradisional sederhana hingga menjadi pilihan keluarga dan katering Cikarang.
        </p>
      </div>

      <div class="timeline-roadmap-grid">
        {#each milestones as ms, index}
          <div class="milestone-card card-hover-lift" style="--delay: {index * 100}ms">
            <!-- Year Header & Phase Badge -->
            <div class="milestone-top-row">
              <span class="milestone-year-pill">{ms.year}</span>
              <span class="milestone-phase-tag">{ms.phase}</span>
            </div>

            <h3 class="milestone-title">{ms.title}</h3>
            <p class="milestone-desc">{ms.desc}</p>

            <div class="milestone-footer">
              <span class="milestone-highlight-badge">{ms.highlight}</span>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- =========================================================================
       SECTION 5: 4 PILAR KOMITMEN KUALITAS (LUXURY BENTO QUALITY CARDS)
       ========================================================================= -->
  <section class="commitments-section">
    <div class="luxury-container">
      <div class="section-intro-center">
        <div class="section-kicker-pill">
          <iconify-icon icon="solar:medal-ribbon-bold" class="sparkle-gold" aria-hidden="true"></iconify-icon>
          <span>KOMITMEN KUALITAS</span>
        </div>
        <h2 class="section-heading">4 Janji Rasa &amp; Pelayanan Terbaik</h2>
        <p class="section-subheading">
          Standar tinggi yang selalu kami pegang teguh dalam setiap loyang roti dan kue yang keluar dari oven Indah Bakery.
        </p>
      </div>

      <div class="commitments-bento-grid">
        {#each brandPillars as pillar}
          <div class="commitment-bento-card card-hover-lift">
            <div class="pillar-top-bar">
              <span class="pillar-num">{pillar.num}</span>
              <span class="pillar-badge">{pillar.badge}</span>
            </div>

            <div class="pillar-icon-box">
              <iconify-icon icon={pillar.icon} aria-hidden="true"></iconify-icon>
            </div>

            <h3 class="pillar-title">{pillar.title}</h3>
            <p class="pillar-desc">{pillar.desc}</p>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- =========================================================================
       SECTION 6: CATERING & VISIT CONCIERGE (GRAND FINALE CARD)
       ========================================================================= -->
  <section class="special-order-section">
    <div class="luxury-container">
      <div class="special-concierge-card card-hover-lift">
        <!-- Content Pane -->
        <div class="special-content-pane">
          <div class="concierge-kicker-pill">
            <iconify-icon icon="solar:gift-bold" class="text-gold" aria-hidden="true"></iconify-icon>
            <span>LAYANAN KATERING &amp; ACARA SPESIAL</span>
          </div>

          <h2 class="special-title">Rayakan Setiap Momen Spesial Bersama Indah Bakery</h2>
          
          <p class="special-desc">
            Dari rapat kantor, seminar, hingga perayaan arisan dan syukuran keluarga, percayakan paket snack box dan donat box eksklusif Anda kepada kami. Higienis, kemasan rapi, dan rasa yang selalu memikat tamu Anda.
          </p>

          <div class="special-actions-cluster">
            <a
              href="https://wa.me/6283821927793?text=Halo%20Indah%20Bakery%2C%20saya%20ingin%20konsultasi%20pesanan%20snack%20box%20atau%20paket%20katering%20acara%20spesial."
              target="_blank"
              rel="noopener noreferrer"
              class="btn-whatsapp-concierge shimmer-action"
              aria-label="Konsultasi Pesanan via WhatsApp Resmi"
            >
              <iconify-icon icon="fa6-brands:whatsapp" class="wa-icon" aria-hidden="true"></iconify-icon>
              <span>Konsultasi Pesanan via WhatsApp</span>
              <iconify-icon icon="lucide:arrow-right" class="arrow-icon" aria-hidden="true"></iconify-icon>
            </a>

            <button
              type="button"
              class="btn-view-catalog"
              on:click={() => router.navigate("products")}
            >
              <iconify-icon icon="lucide:layout-grid" aria-hidden="true"></iconify-icon>
              <span>Jelajahi Menu Produk</span>
            </button>
          </div>
        </div>

        <!-- Visual Pane with Showcase Media -->
        <div class="special-visual-pane">
          <div class="special-floating-badge float-gentle">
            <iconify-icon icon="solar:crown-bold" class="text-gold" aria-hidden="true"></iconify-icon>
            <span>Kemasan Eksklusif &amp; Higienis</span>
          </div>

          <div class="special-img-outer-frame">
            <img
              src="/img/donat3.jpg"
              alt="Aneka Roti dan Donat Box Acara Spesial Indah Bakery"
              class="special-img"
              loading="lazy"
            />
            <div class="special-img-ambient-overlay" aria-hidden="true"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>

<style>
  .about-page {
    background: #fcfaf6;
    color: #24140c;
    padding-bottom: 4.5rem;
    overflow-x: hidden;
  }

  .luxury-container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1.5rem;
    box-sizing: border-box;
  }

  .text-gold {
    color: #d4a373;
  }
  .text-green {
    color: #16a34a;
  }
  .text-orange {
    color: #ea580c;
  }
  .text-amber {
    color: #d97706;
  }
  .text-rose {
    color: #e11d48;
  }

  .sparkle-gold {
    color: #ea580c;
    font-size: 0.85rem;
  }

  /* Micro Float Animations */
  .float-gentle {
    animation: floatGentle 4.2s ease-in-out infinite;
  }

  

  @keyframes floatGentle {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-6px);
    }
  }

  @keyframes floatGentleRev {
    0%, 100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(6px);
    }
  }

  /* ==========================================================================
     1. HERO SECTION (EDITORIAL MASTERPIECE WITH DUAL-LAYER ART COMPOSITION)
     ========================================================================== */
  .about-hero {
    padding: 3.25rem 0 2.75rem;
    background: radial-gradient(circle at 10% 20%, rgba(234, 88, 12, 0.07) 0%, transparent 40%),
      radial-gradient(circle at 90% 80%, rgba(200, 122, 62, 0.08) 0%, transparent 50%),
      linear-gradient(180deg, #fffaf5 0%, #fdf5ea 55%, #fcfaf6 100%);
    border-bottom: 1px solid rgba(212, 163, 115, 0.22);
    position: relative;
    overflow: hidden;
  }

  .hero-grid {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 3rem;
    align-items: center;
  }

  .hero-text-pane {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .hero-kicker-pill,
  .story-kicker-pill,
  .section-kicker-pill,
  .concierge-kicker-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.32rem 0.95rem;
    border-radius: 9999px;
    background: rgba(200, 122, 62, 0.09);
    border: 1px solid rgba(212, 163, 115, 0.35);
    color: #ae6228;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    margin-bottom: 0.85rem;
  }

  .concierge-kicker-pill {
    background: rgba(212, 163, 115, 0.14);
    border-color: rgba(212, 163, 115, 0.38);
    color: #d4a373;
  }

  .hero-title {
    font-family: var(--font-serif, "Playfair Display", Georgia, serif);
    font-size: clamp(2rem, 3.2vw, 2.75rem);
    line-height: 1.22;
    color: #24140c;
    margin: 0 0 1rem 0;
    letter-spacing: -0.01em;
  }

  .highlight-text {
    background: linear-gradient(135deg, #c87a3e 0%, #ae6228 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .hero-lead {
    font-size: 1rem;
    line-height: 1.72;
    color: #6e5c51;
    margin: 0 0 1.5rem 0;
    max-width: 540px;
  }

  

  

  .hero-action-row {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    flex-wrap: wrap;
  }

  .btn-hero-primary {
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
    background: linear-gradient(135deg, #c87a3e 0%, #ae6228 100%);
    color: #ffffff;
    border: 1px solid rgba(212, 163, 115, 0.35);
    padding: 0.85rem 1.85rem;
    border-radius: 9999px;
    font-size: 0.92rem;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 6px 20px rgba(200, 122, 62, 0.3);
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .btn-hero-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 26px rgba(174, 98, 40, 0.4);
  }

  .btn-hero-secondary {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    background: #ffffff;
    color: #24140c;
    border: 1.5px solid rgba(212, 163, 115, 0.35);
    padding: 0.82rem 1.6rem;
    border-radius: 9999px;
    font-size: 0.92rem;
    font-weight: 700;
    text-decoration: none;
    box-shadow: 0 2px 8px rgba(42, 23, 14, 0.04);
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .btn-hero-secondary .wa-icon {
    color: #16a34a;
    font-size: 1.1rem;
  }

  .btn-hero-secondary:hover {
    background: #fdfaf6;
    border-color: #c87a3e;
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(200, 122, 62, 0.15);
  }

  /* Layered Hero Media Stage */
  .hero-visual-pane {
    position: relative;
    width: 100%;
    display: flex;
    justify-content: center;
  }

  .hero-stage-card {
    position: relative;
    width: 100%;
    max-width: 480px;
    height: auto;
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
  }

  .hero-primary-frame {
    width: 100%;
    height: 320px;
    flex-shrink: 0;
    border-radius: 22px;
    overflow: hidden;
    position: relative;
    box-shadow: 0 18px 48px rgba(42, 23, 14, 0.12);
  }

  .hero-img-canvas {
    width: 100%;
    height: 100%;
    border-radius: 22px;
    overflow: hidden;
    position: relative;
    border: 1.5px solid rgba(212, 163, 115, 0.35);
    background: #efe8df;
  }

  .hero-main-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .hero-stage-card:hover .hero-main-img {
    transform: scale(1.04);
  }

  .hero-img-gradient-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(36, 20, 12, 0.18) 0%, transparent 45%, rgba(36, 20, 12, 0.45) 100%);
    pointer-events: none;
  }

  /* Floating Artisan Seal Badge */
  

  

  

  

  /* Floating Polaroid Card */
  

  

  

  

  

  

  /* 3 INDEPENDENT TRUST PILLS (Gambar 3 - Terpisah & Rapi) */
  .hero-trust-row {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 2rem;
    flex-wrap: wrap;
  }

  .individual-trust-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.45rem 0.95rem;
    border-radius: 9999px;
    background: #ffffff;
    border: 1.5px solid rgba(212, 163, 115, 0.32);
    box-shadow: 0 2px 8px rgba(42, 23, 14, 0.04);
    transition: all 0.25s ease;
  }

  .individual-trust-pill:hover {
    border-color: #c87a3e;
    transform: translateY(-2px);
    box-shadow: 0 4px 14px rgba(200, 122, 62, 0.12);
  }

  .trust-icon-bubble {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.85rem;
    flex-shrink: 0;
  }

  .bg-green-subtle { background: #dcfce7; color: #15803d; }
  .bg-orange-subtle { background: #ffedd5; color: #ea580c; }
  .bg-amber-subtle { background: #fef3c7; color: #d97706; }

  .trust-pill-text {
    font-size: 0.82rem;
    font-weight: 700;
    color: #4b3629;
    white-space: nowrap;
  }



  /* Hotspot Pin Buttons on Photo Corners (Never covering the center bread!) */
  .hotspot-wrapper {
    position: absolute;
    z-index: 10;
  }

  .hotspot-top-left {
    top: 14px;
    left: 14px;
  }

  .hotspot-bottom-right {
    bottom: 40px;
    right: 14px;
  }

  .hotspot-pin-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.38rem 0.82rem 0.38rem 0.45rem;
    background: rgba(36, 20, 12, 0.88);
    backdrop-filter: blur(10px);
    border: 1.5px solid rgba(212, 163, 115, 0.65);
    border-radius: 9999px;
    color: #ffffff;
    cursor: pointer;
    box-shadow: 0 6px 20px rgba(24, 12, 6, 0.35);
    transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .hotspot-pin-btn:hover {
    background: rgba(56, 28, 14, 0.95);
    border-color: #ffd8a8;
    transform: translateY(-2px) scale(1.03);
    box-shadow: 0 10px 26px rgba(0, 0, 0, 0.4);
  }

  .hotspot-pin-btn.is-active {
    background: linear-gradient(135deg, #c87a3e 0%, #b45309 100%);
    border-color: #fef08a;
    transform: translateY(-3px) scale(1.06);
    box-shadow: 0 0 0 4px rgba(234, 88, 12, 0.28), 0 12px 28px rgba(200, 122, 62, 0.45);
  }

  .pin-core {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.82rem;
    color: #fff;
    transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .hotspot-pin-btn.is-active .pin-core {
    background: rgba(255, 255, 255, 0.35);
    transform: scale(1.12);
    box-shadow: 0 0 10px rgba(255, 255, 255, 0.6);
  }

  .pin-tag-label {
    font-size: 0.74rem;
    font-weight: 700;
    letter-spacing: 0.02em;
  }

  .hero-photo-guide-pill {
    position: absolute;
    bottom: 10px;
    left: 50%;
    transform: translateX(-50%);
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.25rem 0.75rem;
    background: rgba(36, 20, 12, 0.75);
    backdrop-filter: blur(6px);
    border-radius: 9999px;
    color: #ded4c5;
    font-size: 0.68rem;
    font-weight: 600;
    pointer-events: none;
    white-space: nowrap;
    border: 1px solid rgba(212, 163, 115, 0.25);
  }

  /* POPUP DOCK POSITIONED STRICTLY BELOW PHOTO (Never covering the bread!) */
  .hotspot-dock-popup {
    background: linear-gradient(145deg, #ffffff 0%, #fffdfa 60%, #fdf8f0 100%);
    border: 1.5px solid rgba(200, 122, 62, 0.45);
    border-radius: 20px;
    padding: 1.05rem 1.25rem;
    box-shadow: 0 16px 38px -6px rgba(180, 83, 9, 0.16), 0 4px 16px rgba(42, 23, 14, 0.05);
    position: relative;
    width: 100%;
    box-sizing: border-box;
    overflow: hidden;
  }

  .dock-ambient-glow {
    position: absolute;
    top: -35px;
    right: -35px;
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(234, 88, 12, 0.12) 0%, transparent 70%);
    pointer-events: none;
  }

  .popup-dock-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 0.65rem;
    padding-bottom: 0.55rem;
    border-bottom: 1px solid rgba(212, 163, 115, 0.2);
    position: relative;
    z-index: 2;
  }

  .popup-dock-kicker {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.68rem;
    font-weight: 800;
    color: #c87a3e;
    letter-spacing: 0.08em;
  }

  .popup-dock-close {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    background: #fdf5ea;
    border: 1px solid rgba(200, 122, 62, 0.3);
    color: #c87a3e;
    border-radius: 9999px;
    padding: 0.25rem 0.65rem;
    font-size: 0.74rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .popup-dock-close:hover {
    background: #c87a3e;
    color: #ffffff;
    border-color: #c87a3e;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(200, 122, 62, 0.25);
  }

  .popup-dock-content-wrapper {
    position: relative;
    z-index: 2;
    width: 100%;
  }

  .popup-dock-body {
    display: flex;
    align-items: flex-start;
    gap: 0.95rem;
  }

  .popup-dock-icon {
    width: 44px;
    height: 44px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.35rem;
    flex-shrink: 0;
    box-shadow: 0 4px 14px rgba(180, 83, 9, 0.15);
    transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .popup-dock-thumb {
    width: 52px;
    height: 52px;
    border-radius: 14px;
    object-fit: cover;
    border: 2px solid rgba(212, 163, 115, 0.4);
    flex-shrink: 0;
    box-shadow: 0 4px 14px rgba(42, 23, 14, 0.1);
    transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .hotspot-dock-popup:hover .popup-dock-icon,
  .hotspot-dock-popup:hover .popup-dock-thumb {
    transform: scale(1.05);
  }

  .popup-dock-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .popup-dock-title {
    font-size: 0.95rem;
    font-weight: 700;
    color: #24140c;
    margin: 0 0 0.25rem;
    line-height: 1.3;
  }

  .popup-dock-desc {
    font-size: 0.82rem;
    color: #5c4a3e;
    line-height: 1.5;
    margin: 0;
  }

  .popup-dock-meta {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    margin-top: 0.45rem;
  }

  .rating-badge {
    font-size: 0.72rem;
    font-weight: 800;
    color: #b45309;
    background: #fef3c7;
    padding: 0.15rem 0.5rem;
    border-radius: 9999px;
  }

  .sold-badge {
    font-size: 0.72rem;
    color: #78350f;
    font-weight: 600;
  }





  /* ==========================================================================
     2. BENTO STATS GRID STRIP
     ========================================================================== */
  .stats-strip-section {
    padding: 2.25rem 0;
    background: #fcfaf6;
    border-bottom: 1px solid rgba(212, 163, 115, 0.18);
  }

  .bento-stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.15rem;
  }

  .bento-stat-card {
    background: #ffffff;
    border: 1px solid rgba(212, 163, 115, 0.25);
    border-radius: 18px;
    padding: 1.25rem 1.15rem;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.85rem;
    box-shadow: 0 4px 16px rgba(42, 23, 14, 0.03);
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .bento-stat-card:hover {
    border-color: #c87a3e;
    transform: translateY(-4px);
    box-shadow: 0 10px 28px rgba(200, 122, 62, 0.14);
  }

  .bento-icon-circle {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.35rem;
    transition: transform 0.25s ease;
  }

  .bento-stat-card:hover .bento-icon-circle {
    transform: scale(1.1) rotate(-4deg);
  }

  .bg-cream {
    background: #fdf5ea;
  }
  .bg-orange {
    background: #fff0e6;
  }
  .bg-green {
    background: #ecfdf5;
  }
  .bg-rose {
    background: #fff1f2;
  }

  .bento-stat-content {
    display: flex;
    flex-direction: column;
  }

  .bento-stat-value {
    font-family: var(--font-serif, "Playfair Display", Georgia, serif);
    font-size: 1.75rem;
    font-weight: 700;
    color: #c87a3e;
    line-height: 1.1;
    margin-bottom: 0.2rem;
  }

  .bento-stat-label {
    font-size: 0.88rem;
    font-weight: 800;
    color: #24140c;
    margin: 0 0 0.3rem 0;
  }

  .bento-stat-desc {
    font-size: 0.78rem;
    line-height: 1.5;
    color: #7d6b60;
    margin: 0;
  }

  /* ==========================================================================
     3. PHILOSOPHY & STORY SECTION (INTERACTIVE REVEAL CARD - SOFT & GENTLE)
     ========================================================================== */
  .philosophy-section {
    padding: 2.25rem 0;
    scroll-margin-top: 80px;
  }

  /* BASE CARD - PERSISTENT CONTAINER WITH SOFT EXPANSION */
  .philosophy-card {
    background: #ffffff;
    border: 1.5px solid rgba(212, 163, 115, 0.35);
    border-radius: 22px;
    overflow: hidden;
    margin: 0 auto;
    box-shadow: 0 8px 28px rgba(42, 23, 14, 0.05);
    box-sizing: border-box;
    transition: max-width 1.1s cubic-bezier(0.16, 1, 0.3, 1),
                border-color 0.8s ease,
                box-shadow 1.1s cubic-bezier(0.16, 1, 0.3, 1),
                padding 0.9s cubic-bezier(0.16, 1, 0.3, 1);
  }

  /* 1. INITIAL UNREVEALED STATE (Awalnya Gambar Dulu - Ukuran Compact Rapi) */
  .philosophy-card.is-unrevealed {
    display: block;
    max-width: 500px;
    padding: 0.65rem;
  }

  .philosophy-card.is-unrevealed:hover {
    border-color: #c87a3e;
    box-shadow: 0 16px 40px rgba(200, 122, 62, 0.16);
    transform: translateY(-2px);
  }

  .philosophy-card.is-unrevealed .philosophy-visual-box {
    width: 100%;
    height: 270px;
    min-height: 270px;
    max-height: 270px;
  }

  /* 2. REVEALED STATE (Muncul Teks di Samping - Ukuran Pas, Anggun & Tidak Terlalu Besar) */
  .philosophy-card.is-revealed {
    display: grid;
    grid-template-columns: 290px 1fr;
    gap: 1.15rem;
    max-width: 820px;
    padding: 0.75rem;
    align-items: center;
    border-color: rgba(200, 122, 62, 0.45);
    box-shadow: 0 18px 50px rgba(200, 122, 62, 0.14);
    transform: translateY(0);
  }

  .philosophy-card.is-revealed .philosophy-visual-box {
    width: 100%;
    height: 320px;
    min-height: 320px;
    max-height: 320px;
  }

  /* NARRATIVE BOX WITH SOFT WARM REVEAL */
  .philosophy-narrative-box {
    min-width: 0;
    overflow: hidden;
    padding: 0.65rem 0.85rem 0.65rem 0.25rem;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .narrative-inner {
    padding: 0.1rem 0.25rem;
    width: 100%;
  }

  .narrative-top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    margin-bottom: 0.45rem;
  }

  .story-kicker-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.22rem 0.65rem;
    background: #fdf5ea;
    border: 1px solid rgba(212, 163, 115, 0.35);
    border-radius: 9999px;
    font-size: 0.62rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: #c87a3e;
  }

  .btn-close-narrative {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    background: rgba(253, 245, 234, 0.8);
    border: 1px solid rgba(212, 163, 115, 0.3);
    border-radius: 9999px;
    padding: 0.22rem 0.6rem;
    font-size: 0.68rem;
    font-weight: 700;
    color: #8c532b;
    cursor: pointer;
    transition: all 0.25s ease;
  }

  .btn-close-narrative:hover {
    background: #c87a3e;
    color: #ffffff;
    border-color: #c87a3e;
  }

  .philosophy-title {
    font-family: var(--font-serif, "Playfair Display", Georgia, serif);
    font-size: clamp(1.15rem, 1.5vw, 1.38rem);
    font-weight: 700;
    color: #24140c;
    line-height: 1.28;
    margin: 0 0 0.5rem;
    letter-spacing: -0.01em;
  }

  .philosophy-paragraph {
    font-size: 0.82rem;
    line-height: 1.5;
    color: #6e5c51;
    margin: 0 0 0.55rem;
    max-width: 480px;
  }

  .philosophy-pullquote {
    display: flex;
    align-items: flex-start;
    gap: 0.55rem;
    padding: 0.45rem 0.75rem;
    background: #fdfaf6;
    border-left: 3px solid #c87a3e;
    border-radius: 0 10px 10px 0;
    margin: 0 0 0.65rem 0;
    max-width: 480px;
    box-shadow: 0 2px 8px rgba(42, 23, 14, 0.02);
  }

  .quote-sign {
    font-family: Georgia, serif;
    font-size: 1.45rem;
    color: #c87a3e;
    line-height: 1;
    flex-shrink: 0;
  }

  .philosophy-pullquote p {
    font-family: var(--font-serif, "Playfair Display", Georgia, serif);
    font-style: italic;
    font-size: 0.78rem;
    color: #5c4a3e;
    line-height: 1.42;
    margin: 0;
  }

  .philosophy-checklist {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .check-item {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.76rem;
    font-weight: 600;
    color: #4b3629;
  }

  .check-icon {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: #fdf5ea;
    border: 1px solid rgba(200, 122, 62, 0.35);
    color: #c87a3e;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.6rem;
    flex-shrink: 0;
  }

  /* SOFT WARM STAGGERED CASCADE */
  .narrative-top-bar,
  .philosophy-title,
  .philosophy-paragraph,
  .philosophy-pullquote,
  .philosophy-checklist {
    opacity: 0;
    transform: translateY(10px);
    transition: opacity 0.85s cubic-bezier(0.16, 1, 0.3, 1),
                transform 0.85s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .philosophy-narrative-box.is-open .narrative-top-bar {
    opacity: 1;
    transform: translateY(0);
    transition-delay: 0.22s;
  }

  .philosophy-narrative-box.is-open .philosophy-title {
    opacity: 1;
    transform: translateY(0);
    transition-delay: 0.34s;
  }

  .philosophy-narrative-box.is-open .philosophy-paragraph {
    opacity: 1;
    transform: translateY(0);
    transition-delay: 0.46s;
  }

  .philosophy-narrative-box.is-open .philosophy-pullquote {
    opacity: 1;
    transform: translateY(0);
    transition-delay: 0.58s;
  }

  .philosophy-narrative-box.is-open .philosophy-checklist {
    opacity: 1;
    transform: translateY(0);
    transition-delay: 0.70s;
  }

  /* TRIGGER OVERLAY ON IMAGE */
  .philosophy-trigger-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding: 1.5rem;
    background: linear-gradient(180deg, transparent 40%, rgba(36, 20, 12, 0.78) 100%);
    z-index: 3;
    transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
                transform 0.7s cubic-bezier(0.22, 1, 0.36, 1),
                visibility 0.7s;
    visibility: visible;
    opacity: 1;
  }

  .philosophy-trigger-overlay.is-hidden {
    opacity: 0;
    pointer-events: none;
    transform: translateY(14px) scale(0.96);
    visibility: hidden;
  }

  .philosophy-trigger-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(12px);
    border: 1.5px solid #c87a3e;
    border-radius: 9999px;
    padding: 0.55rem 1.25rem 0.55rem 0.65rem;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
                background-color 0.4s ease,
                color 0.4s ease,
                box-shadow 0.4s ease;
    cursor: pointer;
    font-family: inherit;
  }

  .philosophy-trigger-pill:hover {
    background: #c87a3e;
    color: #ffffff;
    transform: translateY(-2px) scale(1.03);
    box-shadow: 0 12px 30px rgba(200, 122, 62, 0.4);
  }

  .philosophy-trigger-pill:active {
    transform: scale(0.96);
    transition: transform 0.15s ease;
  }

  .philosophy-trigger-pill:hover .trigger-caption .trigger-title {
    color: #ffffff;
  }

  .philosophy-trigger-pill:hover .trigger-caption .trigger-subtitle {
    color: #fef3c7;
  }

  .philosophy-trigger-pill:hover .trigger-icon-bubble {
    background: rgba(255, 255, 255, 0.2);
    color: #ffffff;
    border-color: rgba(255, 255, 255, 0.4);
  }

  .trigger-icon-bubble {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: #fdf5ea;
    color: #c87a3e;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.15rem;
    flex-shrink: 0;
    border: 1px solid rgba(200, 122, 62, 0.3);
  }

  .trigger-caption {
    display: flex;
    flex-direction: column;
    text-align: left;
  }

  .trigger-title {
    font-size: 0.88rem;
    font-weight: 800;
    color: #24140c;
    line-height: 1.25;
  }

  .trigger-subtitle {
    font-size: 0.74rem;
    color: #78350f;
    font-weight: 600;
  }

  /* TOP BAR WITH CLOSE BUTTON */
  .narrative-top-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    margin-bottom: 0.45rem;
  }

  .btn-close-narrative {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    background: #fdf5ea;
    border: 1px solid rgba(200, 122, 62, 0.3);
    color: #c87a3e;
    border-radius: 9999px;
    padding: 0.25rem 0.65rem;
    font-size: 0.74rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .btn-close-narrative:hover {
    background: #c87a3e;
    color: #ffffff;
  }

  .philosophy-overlay-gradient {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(36, 20, 12, 0.12) 0%, transparent 45%, rgba(36, 20, 12, 0.4) 100%);
    pointer-events: none;
  }

  .philosophy-card:hover {
    box-shadow: 0 18px 48px rgba(42, 23, 14, 0.09);
    border-color: rgba(200, 122, 62, 0.4);
  }

  .philosophy-visual-box {
    position: relative;
    width: 100%;
    height: 100%;
    border-radius: 16px;
    overflow: hidden;
    box-sizing: border-box;
  }

  .philosophy-badge-float {
    position: absolute;
    top: 14px;
    left: 14px;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.38rem 0.85rem;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(212, 163, 115, 0.4);
    border-radius: 9999px;
    font-size: 0.72rem;
    font-weight: 700;
    color: #c87a3e;
    box-shadow: 0 4px 14px rgba(42, 23, 14, 0.12);
    z-index: 2;
  }

  .philosophy-img-frame {
    width: 100%;
    height: 100%;
    border-radius: 18px;
    overflow: hidden;
    position: relative;
    border: 1px solid rgba(212, 163, 115, 0.25);
  }

  .philosophy-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .philosophy-card:hover .philosophy-img {
    transform: scale(1.04);
  }





  /* ==========================================================================
     4. TIMELINE SECTION (ROADMAP VISUAL KEREN)
     ========================================================================== */
  .timeline-section {
    padding: 3.5rem 0;
    background: #fcfaf6;
  }

  .section-intro-center {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-bottom: 2.25rem;
  }

  .section-heading {
    font-family: var(--font-serif, "Playfair Display", Georgia, serif);
    font-size: clamp(1.85rem, 2.7vw, 2.35rem);
    color: #24140c;
    margin: 0 0 0.65rem 0;
    line-height: 1.25;
  }

  .section-subheading {
    font-size: 0.92rem;
    line-height: 1.6;
    color: #6e5c51;
    max-width: 560px;
    margin: 0 auto;
  }

  .timeline-roadmap-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.35rem;
  }

  .milestone-card {
    background: #ffffff;
    border: 1px solid rgba(212, 163, 115, 0.28);
    border-radius: 20px;
    padding: 1.6rem 1.45rem;
    display: flex;
    flex-direction: column;
    box-shadow: 0 4px 16px rgba(42, 23, 14, 0.03);
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    position: relative;
    box-sizing: border-box;
  }

  .milestone-card:hover {
    border-color: #c87a3e;
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(200, 122, 62, 0.14);
  }

  .milestone-top-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1rem;
  }

  .milestone-year-pill {
    display: inline-flex;
    background: linear-gradient(135deg, #c87a3e 0%, #ae6228 100%);
    color: #ffffff;
    font-family: var(--font-serif, "Playfair Display", Georgia, serif);
    font-weight: 700;
    font-size: 1.05rem;
    padding: 0.25rem 0.85rem;
    border-radius: 9999px;
    box-shadow: 0 4px 12px rgba(200, 122, 62, 0.25);
  }

  .milestone-phase-tag {
    font-size: 0.72rem;
    font-weight: 800;
    color: #8c7a6e;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .milestone-title {
    font-family: var(--font-serif, "Playfair Display", Georgia, serif);
    font-size: 1.22rem;
    font-weight: 700;
    color: #24140c;
    margin: 0 0 0.55rem 0;
    line-height: 1.3;
  }

  .milestone-desc {
    font-size: 0.88rem;
    line-height: 1.62;
    color: #6e5c51;
    margin: 0 0 1.25rem 0;
    flex-grow: 1;
  }

  .milestone-footer {
    padding-top: 0.75rem;
    border-top: 1px solid rgba(232, 223, 209, 0.7);
  }

  .milestone-highlight-badge {
    display: inline-flex;
    align-items: center;
    font-size: 0.74rem;
    font-weight: 700;
    color: #c87a3e;
    background: #fdf6ec;
    border: 1px solid rgba(212, 163, 115, 0.3);
    padding: 0.22rem 0.65rem;
    border-radius: 9999px;
  }

  /* ==========================================================================
     5. COMMITMENTS SECTION (4 PILAR BENTO GRID)
     ========================================================================== */
  .commitments-section {
    padding: 3.5rem 0;
    background: linear-gradient(180deg, #fcfaf6 0%, #f9f4ec 50%, #fcfaf6 100%);
    border-top: 1px solid rgba(212, 163, 115, 0.18);
    border-bottom: 1px solid rgba(212, 163, 115, 0.18);
  }

  .commitments-bento-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.25rem;
  }

  .commitment-bento-card {
    background: #ffffff;
    border: 1px solid rgba(212, 163, 115, 0.28);
    border-radius: 20px;
    padding: 1.6rem 1.35rem;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    box-shadow: 0 4px 16px rgba(42, 23, 14, 0.03);
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    box-sizing: border-box;
  }

  .commitment-bento-card:hover {
    border-color: #c87a3e;
    transform: translateY(-4px);
    box-shadow: 0 12px 30px rgba(200, 122, 62, 0.14);
  }

  .pillar-top-bar {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1rem;
  }

  .pillar-num {
    font-family: var(--font-serif, "Playfair Display", Georgia, serif);
    font-size: 1.2rem;
    font-weight: 700;
    color: #d4a373;
  }

  .pillar-badge {
    font-size: 0.68rem;
    font-weight: 800;
    color: #ae6228;
    background: rgba(200, 122, 62, 0.08);
    border: 1px solid rgba(212, 163, 115, 0.3);
    padding: 0.18rem 0.6rem;
    border-radius: 9999px;
  }

  .pillar-icon-box {
    width: 48px;
    height: 48px;
    border-radius: 14px;
    background: #fdf5ea;
    border: 1px solid rgba(212, 163, 115, 0.25);
    color: #c87a3e;
    font-size: 1.4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1rem;
    transition: transform 0.25s ease;
  }

  .commitment-bento-card:hover .pillar-icon-box {
    transform: scale(1.1) rotate(6deg);
    background: #c87a3e;
    color: #ffffff;
  }

  .pillar-title {
    font-family: var(--font-serif, "Playfair Display", Georgia, serif);
    font-size: 1.15rem;
    color: #24140c;
    margin: 0 0 0.5rem 0;
    line-height: 1.3;
  }

  .pillar-desc {
    font-size: 0.84rem;
    line-height: 1.62;
    color: #6e5c51;
    margin: 0;
  }

  /* ==========================================================================
     6. SPECIAL ORDER / CATERING CONCIERGE (GRAND FINALE CARD)
     ========================================================================== */
  .special-order-section {
    padding: 2.25rem 0;
  }

  .special-concierge-card {
    max-width: 820px;
    margin: 0 auto;
    background: radial-gradient(circle at 85% 50%, rgba(200, 122, 62, 0.18) 0%, transparent 60%),
      linear-gradient(145deg, #180d07 0%, #24140c 50%, #2b170e 100%);
    border: 1px solid rgba(212, 163, 115, 0.32);
    border-radius: 20px;
    overflow: hidden;
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    align-items: center;
    padding: 0.75rem;
    gap: 1rem;
    box-shadow: 0 16px 42px rgba(24, 13, 7, 0.22);
    box-sizing: border-box;
    transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .special-concierge-card:hover {
    box-shadow: 0 20px 52px rgba(24, 13, 7, 0.32);
    border-color: rgba(212, 163, 115, 0.45);
  }

  .special-content-pane {
    padding: 1.15rem 0.85rem 1.15rem 1.15rem;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    box-sizing: border-box;
  }

  .concierge-kicker-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.65rem;
    font-weight: 800;
    color: #c87a3e;
    background: rgba(200, 122, 62, 0.12);
    border: 1px solid rgba(212, 163, 115, 0.3);
    padding: 0.22rem 0.65rem;
    border-radius: 9999px;
    margin-bottom: 0.55rem;
    letter-spacing: 0.06em;
  }

  .special-title {
    font-family: var(--font-serif, "Playfair Display", Georgia, serif);
    font-size: clamp(1.25rem, 1.6vw, 1.55rem);
    color: #ffffff;
    line-height: 1.28;
    margin: 0 0 0.55rem 0;
    letter-spacing: -0.01em;
  }

  .special-desc {
    font-size: 0.84rem;
    line-height: 1.55;
    color: #ded4c5;
    margin: 0 0 1.15rem 0;
    max-width: 440px;
  }

  .special-actions-cluster {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    flex-wrap: wrap;
  }

  .btn-whatsapp-concierge {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: #faf6f0;
    color: #24140c;
    border: none;
    padding: 0.62rem 1.25rem;
    border-radius: 9999px;
    font-size: 0.82rem;
    font-weight: 700;
    text-decoration: none;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.24);
  }

  .btn-whatsapp-concierge .wa-icon {
    font-size: 1.05rem;
    color: #16a34a;
  }

  .btn-whatsapp-concierge:hover {
    background: #ffffff;
    color: #c87a3e;
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
  }

  .btn-view-catalog {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    background: transparent;
    color: #e5b887;
    border: 1.5px solid rgba(229, 184, 135, 0.4);
    padding: 0.58rem 1.05rem;
    border-radius: 9999px;
    font-size: 0.8rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .btn-view-catalog:hover {
    background: rgba(229, 184, 135, 0.12);
    border-color: #e5b887;
    color: #ffffff;
    transform: translateY(-2px);
  }

  .special-visual-pane {
    position: relative;
    height: 100%;
    min-height: 235px;
    max-height: 255px;
    border-radius: 14px;
    overflow: hidden;
    box-sizing: border-box;
  }

  .special-floating-badge {
    position: absolute;
    top: 10px;
    right: 10px;
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    padding: 0.26rem 0.65rem;
    border-radius: 9999px;
    background: rgba(24, 13, 7, 0.88);
    border: 1px solid rgba(212, 163, 115, 0.4);
    color: #ffffff;
    font-size: 0.66rem;
    font-weight: 700;
    backdrop-filter: blur(10px);
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
    z-index: 2;
  }

  .special-img-outer-frame {
    width: 100%;
    height: 100%;
    border-radius: 14px;
    overflow: hidden;
    position: relative;
    border: 1px solid rgba(212, 163, 115, 0.28);
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
  }

  .special-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .special-concierge-card:hover .special-img {
    transform: scale(1.04);
  }

  .special-img-ambient-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(24, 13, 7, 0.15) 0%, transparent 45%, rgba(24, 13, 7, 0.4) 100%);
    pointer-events: none;
  }

  /* ==========================================================================
     RESPONSIVE BREAKPOINTS (TABLET & MOBILE)
     ========================================================================== */
  @media (max-width: 1024px) {
    .about-hero {
      padding: 2.5rem 0 2rem;
    }

    .hero-grid {
      grid-template-columns: 1fr;
      gap: 2.25rem;
    }

    .hero-stage-card {
      max-width: 480px;
      height: auto;
    }

    .hero-primary-frame {
      height: 320px;
      flex-shrink: 0;
    }

    .bento-stats-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
    }

    .philosophy-card.is-unrevealed {
      display: block;
      max-width: 480px;
      padding: 0.65rem;
    }

    .philosophy-card.is-unrevealed .philosophy-visual-box {
      height: 250px;
      min-height: 250px;
      max-height: 250px;
    }

    .philosophy-card.is-revealed {
      display: flex;
      flex-direction: column;
      max-width: 520px;
      padding: 0.7rem;
      gap: 0.85rem;
    }

    .philosophy-card.is-revealed .philosophy-visual-box {
      height: 230px;
      min-height: 230px;
      max-height: 230px;
    }

    .philosophy-card.is-revealed .philosophy-narrative-box {
      padding: 0.5rem 0.25rem;
      width: 100%;
    }

    .special-concierge-card {
      grid-template-columns: 1fr;
      max-width: 580px;
      margin: 0 auto;
      gap: 0.85rem;
    }

    .special-visual-pane {
      order: -1;
      min-height: 220px;
      height: 220px;
      max-height: 220px;
    }

    .special-content-pane {
      padding: 1.15rem 0.75rem;
    }

    .timeline-roadmap-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
    }

    .timeline-roadmap-grid .milestone-card:last-child {
      grid-column: 1 / -1;
    }

    .commitments-bento-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
    }
  }

  @media (max-width: 640px) {
    .about-hero {
      padding: 1.75rem 0 1.5rem;
    }

    .hero-title {
      font-size: 1.6rem;
      margin-bottom: 0.75rem;
    }

    .hero-lead {
      font-size: 0.86rem;
      line-height: 1.58;
      margin-bottom: 1.15rem;
    }

    

    

    .hero-action-row {
      flex-direction: column;
      width: 100%;
      gap: 0.65rem;
    }

    .btn-hero-primary,
    .btn-hero-secondary {
      width: 100%;
      justify-content: center;
      padding: 0.75rem 1rem;
      font-size: 0.88rem;
    }

    .hero-stage-card {
      max-width: 100%;
      height: auto;
    }

    .hero-primary-frame {
      height: 260px;
      flex-shrink: 0;
      border-radius: 18px;
    }

    

    

    

    

    .bento-stats-grid {
      grid-template-columns: 1fr;
      gap: 0.75rem;
    }

    .bento-stat-card {
      padding: 1rem;
      flex-direction: row;
      align-items: center;
      gap: 1rem;
    }

    .bento-stat-value {
      font-size: 1.45rem;
    }

    .philosophy-section,
    .timeline-section,
    .commitments-section,
    .special-order-section {
      padding: 2rem 0;
    }

    .philosophy-card.is-unrevealed {
      display: block;
      width: 100%;
      max-width: 380px;
      margin: 0 auto;
      border-radius: 18px;
      padding: 0.55rem;
    }

    .philosophy-card.is-unrevealed .philosophy-visual-box {
      height: 210px;
      min-height: 210px;
      max-height: 210px;
    }

    .philosophy-card.is-revealed {
      display: flex;
      flex-direction: column;
      width: 100%;
      max-width: 380px;
      margin: 0 auto;
      border-radius: 18px;
      padding: 0.55rem;
      gap: 0.75rem;
    }

    .philosophy-card.is-revealed .philosophy-visual-box {
      height: 190px;
      min-height: 190px;
      max-height: 190px;
    }

    .philosophy-card.is-revealed .philosophy-narrative-box {
      padding: 0.35rem 0.15rem;
    }

    .special-concierge-card {
      border-radius: 16px;
      padding: 0.55rem;
      grid-template-columns: 1fr;
      max-width: 380px;
      margin: 0 auto;
    }

    .special-visual-pane {
      min-height: 180px;
      height: 180px;
      max-height: 180px;
    }

    .special-content-pane {
      padding: 0.85rem 0.35rem;
    }

    .philosophy-title {
      font-size: 1.15rem;
    }

    .special-title {
      font-size: 1.22rem;
    }

    .section-heading {
      font-size: 1.45rem;
    }

    .special-desc {
      font-size: 0.82rem;
      line-height: 1.5;
      margin-bottom: 0.95rem;
    }

    .philosophy-paragraph,
    .section-subheading {
      font-size: 0.85rem;
      line-height: 1.55;
    }

    .special-actions-cluster {
      flex-direction: column;
      width: 100%;
      gap: 0.5rem;
    }

    .btn-whatsapp-concierge,
    .btn-view-catalog {
      width: 100%;
      justify-content: center;
      box-sizing: border-box;
    }

    .timeline-roadmap-grid {
      grid-template-columns: 1fr;
      gap: 0.85rem;
    }

    .timeline-roadmap-grid .milestone-card:last-child {
      grid-column: auto;
    }

    .commitments-bento-grid {
      grid-template-columns: 1fr;
      gap: 0.85rem;
    }

    .special-actions-cluster {
      flex-direction: column;
      width: 100%;
      gap: 0.65rem;
    }

    .btn-whatsapp-concierge,
    .btn-view-catalog {
      width: 100%;
      justify-content: center;
      padding: 0.75rem 1rem;
      font-size: 0.86rem;
    }
  }
</style>

<footer class="luxury-footer" id="lokasi">
  <!-- Top Accent Shimmer Hairline -->
  <div class="footer-top-accent" aria-hidden="true"></div>

  <div class="luxury-container footer-body">
    <div class="footer-grid">
      <!-- =====================================================================
           KOLOM 1: IDENTITAS BRAND, DESKRIPSI & JAMINAN KUALITAS / HALAL
           ===================================================================== -->
      <div class="footer-col brand-col">
        <div class="footer-brand-header">
          <div class="footer-logo-ring">
            <img
              src="/img/logo-circle.png"
              alt="Logo Indah Bakery"
              class="footer-logo"
              on:error={(e) => { e.currentTarget.src = '/img/roti1.jpg'; }}
            />
          </div>
          <div>
            <h3 class="footer-brand-title">Indah Bakery</h3>
            <span class="footer-brand-tag">ARTISAN PATISSERIE</span>
          </div>
        </div>

        <p class="brand-description">
          Menghadirkan kehangatan cita rasa roti dan kue artisan setiap hari dari dapur tradisional kami di Jayasampurna ke meja keluarga Anda.
        </p>

        <div class="brand-values-grid">
          <div class="brand-value-item">
            <iconify-icon icon="lucide:badge-check" class="text-gold" aria-hidden="true"></iconify-icon>
            <span>100% Halal &amp; Terjamin</span>
          </div>
          <div class="brand-value-item">
            <iconify-icon icon="lucide:shield-check" class="text-gold" aria-hidden="true"></iconify-icon>
            <span>Standar Kebersihan Higienis</span>
          </div>
          <div class="brand-value-item">
            <iconify-icon icon="lucide:sprout" class="text-gold" aria-hidden="true"></iconify-icon>
            <span>Pilihan Bahan Baku Segar</span>
          </div>
          <div class="brand-value-item">
            <iconify-icon icon="lucide:package-open" class="text-gold" aria-hidden="true"></iconify-icon>
            <span>Pesanan Katering &amp; Acara</span>
          </div>
        </div>
      </div>

      <!-- =====================================================================
           KOLOM 2: JAM LAYANAN TOKO & TOMBOL WHATSAPP RESMI
           ===================================================================== -->
      <div class="footer-col hours-col">
        <h4 class="col-title">Jam Layanan Toko</h4>
        <div class="hours-block">
          <div class="hours-row">
            <span class="days">
              <iconify-icon icon="lucide:calendar" class="text-gold" aria-hidden="true"></iconify-icon>
              Senin – Minggu
            </span>
            <span class="time-pill">06.00 – 21.00 WIB</span>
          </div>
          <p class="hours-subnote">
            <iconify-icon icon="lucide:clock" class="text-gold" aria-hidden="true"></iconify-icon>
            <span>Roti hangat siap display mulai pukul <strong>06.30 WIB</strong></span>
          </p>
        </div>

        <a
          href="https://wa.me/6283821927793?text=Halo%20Indah%20Bakery%2C%20saya%20ingin%20memesan%20roti."
          target="_blank"
          rel="noopener noreferrer"
          class="footer-wa-pill"
          aria-label="Chat WhatsApp Resmi Indah Bakery"
        >
          <iconify-icon icon="fa6-brands:whatsapp" aria-hidden="true"></iconify-icon>
          <span>Chat WhatsApp • 0838-2192-7793</span>
        </a>
      </div>

      <!-- =====================================================================
           KOLOM 3: LOKASI GERAI, GOOGLE MAPS & MEDIA SOSIAL
           ===================================================================== -->
      <div class="footer-col map-col">
        <h4 class="col-title">Lokasi Gerai</h4>
        <p class="address-text">
          <iconify-icon icon="lucide:map-pin" class="text-gold" aria-hidden="true"></iconify-icon>
          <span>Jl. Kongsi No.2, Jayasampurna, Serang Baru, Cikarang, Jawa Barat 17530</span>
        </p>

        <div class="footer-actions-group">
          <a
            href="https://maps.google.com/?q=Jl.+Kongsi+No.2,+Jayasampurna,+Serang+Baru,+Cikarang,+Jawa+Barat+17530"
            target="_blank"
            rel="noopener noreferrer"
            class="footer-maps-btn"
            title="Buka Petunjuk Arah Google Maps"
          >
            <iconify-icon icon="lucide:navigation" class="text-gold" aria-hidden="true"></iconify-icon>
            <span>Petunjuk Arah Google Maps</span>
          </a>

          <div class="footer-links-row" aria-label="Media Sosial Indah Bakery">
            <a
              href="https://www.instagram.com/indahbakery"
              target="_blank"
              rel="noopener noreferrer"
              class="footer-inline-link"
              title="Ikuti Instagram Indah Bakery"
            >
              <iconify-icon icon="fa6-brands:instagram" class="text-gold" aria-hidden="true"></iconify-icon>
              <span>Instagram</span>
            </a>

            <span class="sep-dot" aria-hidden="true">&bull;</span>

            <a
              href="https://www.tiktok.com/@indahbakery"
              target="_blank"
              rel="noopener noreferrer"
              class="footer-inline-link"
              title="Ikuti TikTok Indah Bakery"
            >
              <iconify-icon icon="fa6-brands:tiktok" class="text-gold" aria-hidden="true"></iconify-icon>
              <span>TikTok</span>
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- =====================================================================
         BOTTOM BAR: COPYRIGHT & SIGNATURE (TANPA NAVIGASI REDUNDAN)
         ===================================================================== -->
    <div class="footer-bottom">
      <p class="copyright">
        &copy; {new Date().getFullYear()} <strong>Indah Bakery</strong>. Hak Cipta Dilindungi Undang-Undang.
      </p>

      <p class="artisan-signature">
        The Art of Baking, Since 2017
      </p>
    </div>
  </div>
</footer>

<style>
  .luxury-footer {
    background: #24140C; /* Exact Deep Roasted Espresso from Design System */
    color: #E2D3C7;
    position: relative;
    margin-top: 4.5rem;
    overflow: hidden;
    border-top: 1px solid rgba(212, 163, 115, 0.25);
  }

  .footer-top-accent {
    height: 3px;
    background: linear-gradient(90deg, #AE6228, #D4A373, #AE6228);
    width: 100%;
  }

  .footer-body {
    padding-top: 3.5rem;
    padding-bottom: 2rem;
  }

  .footer-grid {
    display: grid;
    grid-template-columns: 1.25fr 1fr 1fr;
    gap: 2.75rem;
    align-items: start;
    margin-bottom: 2.5rem;
  }

  /* Brand Col */
  .footer-brand-header {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    margin-bottom: 1.1rem;
  }

  .footer-logo-ring {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    padding: 2px;
    background: linear-gradient(135deg, #C87A3E, #D4A373);
    flex-shrink: 0;
  }

  .footer-logo {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    background: white;
  }

  .footer-brand-title {
    font-family: var(--font-serif);
    font-size: 1.45rem;
    color: #FCFAF6;
    line-height: 1.15;
    margin: 0;
  }

  .footer-brand-tag {
    font-size: 0.62rem;
    letter-spacing: 0.16em;
    font-weight: 700;
    color: #D4A373;
    display: block;
    margin-top: 0.2rem;
  }

  .brand-description {
    font-size: 0.88rem;
    line-height: 1.65;
    color: #BAA89B;
    margin-bottom: 1.25rem;
  }

  .brand-values-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.65rem 1rem;
  }

  .brand-value-item {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.8rem;
    font-weight: 500;
    color: #E2D3C7;
  }

  .brand-value-item iconify-icon {
    flex-shrink: 0;
    font-size: 0.95rem;
  }

  /* Common Col Title */
  .col-title {
    font-family: var(--font-serif);
    font-size: 1.15rem;
    color: #FCFAF6;
    margin-bottom: 1.15rem;
    position: relative;
    padding-bottom: 0.45rem;
  }

  .col-title::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 24px;
    height: 2px;
    background: #C87A3E;
    border-radius: 2px;
  }

  /* Hours Col */
  .hours-col {
    display: flex;
    flex-direction: column;
  }

  .hours-block {
    background: rgba(255, 255, 255, 0.04);
    border: 1px solid rgba(212, 163, 115, 0.18);
    border-radius: 12px;
    padding: 1.1rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin-bottom: 1rem;
  }

  .hours-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  .days {
    font-size: 0.85rem;
    font-weight: 600;
    color: #FCFAF6;
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
  }

  .time-pill {
    font-size: 0.78rem;
    font-weight: 700;
    color: #D4A373;
    background: rgba(200, 122, 62, 0.2);
    padding: 0.2rem 0.55rem;
    border-radius: 6px;
    border: 1px solid rgba(212, 163, 115, 0.3);
  }

  .hours-subnote {
    font-size: 0.8rem;
    color: #BAA89B;
    margin: 0;
    line-height: 1.5;
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
  }

  .hours-subnote iconify-icon {
    margin-top: 2px;
    flex-shrink: 0;
  }

  .hours-subnote strong {
    color: #FCFAF6;
  }

  .footer-wa-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    padding: 0.65rem 1.2rem;
    background: rgba(37, 211, 102, 0.15);
    color: #4ADE80;
    border: 1px solid rgba(37, 211, 102, 0.35);
    border-radius: 8px;
    font-size: 0.86rem;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.25s ease;
    align-self: flex-start;
  }

  .footer-wa-pill:hover {
    background: #16A34A;
    color: white;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(22, 163, 74, 0.3);
  }

  /* Map & Location Col */
  .address-text {
    font-size: 0.86rem;
    color: #BAA89B;
    line-height: 1.55;
    margin-bottom: 1.1rem;
    display: flex;
    align-items: flex-start;
    gap: 0.55rem;
  }

  .address-text iconify-icon {
    margin-top: 3px;
    flex-shrink: 0;
  }

  .footer-actions-group {
    display: flex;
    flex-direction: column;
    gap: 0.95rem;
  }

  .footer-maps-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    padding: 0.55rem 1rem;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(212, 163, 115, 0.28);
    border-radius: 8px;
    font-size: 0.83rem;
    font-weight: 600;
    color: #F6F1E8;
    text-decoration: none;
    align-self: flex-start;
    transition: all 0.25s ease;
  }

  .footer-maps-btn:hover {
    background: rgba(212, 163, 115, 0.16);
    border-color: #D4A373;
    transform: translateY(-1px);
  }

  .footer-links-row {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
  }

  .footer-inline-link {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.84rem;
    font-weight: 600;
    color: #D4A373;
    text-decoration: none;
    transition: color 0.2s ease;
  }

  .footer-inline-link:hover {
    color: #FCFAF6;
    text-decoration: underline;
  }

  .sep-dot {
    color: rgba(212, 163, 115, 0.35);
    font-size: 0.75rem;
  }

  .text-gold {
    color: #D4A373;
  }

  /* =========================================================================
     BOTTOM BAR: COPYRIGHT & SIGNATURE
     ========================================================================= */
  .footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 1rem;
    padding-top: 1.75rem;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    font-size: 0.82rem;
    color: #9E8D82;
  }

  .copyright {
    margin: 0;
  }

  .footer-bottom strong {
    color: #D6C7BC;
  }

  .artisan-signature {
    font-size: 0.8rem;
    letter-spacing: 0.04em;
    color: #D4A373;
    font-weight: 600;
    margin: 0;
  }

  /* Responsive Rules */
  @media (max-width: 1024px) {
    .footer-grid {
      grid-template-columns: 1fr 1fr;
      gap: 2.25rem;
    }

    .brand-col {
      grid-column: 1 / -1;
    }

    .footer-bottom {
      flex-direction: column;
      text-align: center;
      gap: 0.75rem;
    }
  }

  @media (max-width: 640px) {
    .footer-body {
      padding-top: 2.8rem;
    }

    .footer-grid {
      grid-template-columns: 1fr;
      gap: 2rem;
      margin-bottom: 2rem;
    }

    .brand-values-grid {
      grid-template-columns: 1fr;
      gap: 0.55rem;
    }

    .footer-wa-pill,
    .footer-maps-btn {
      width: 100%;
      justify-content: center;
    }
  }
</style>

<script>
  import { onMount, onDestroy } from "svelte";
  import { products } from "../data/products.js";
  import { router } from "../stores/router.js";
  import ProductCard from "../components/ProductCard.svelte";

  // TasteHouse-style Hero Carousel Slides (Strictly authentic Indah Bakery photos)
  const heroSlides = [
    {
      id: "mini-floss-roll-abon",
      tag: "SIGNATURE TERLARIS",
      title: "Mini Floss Roll Abon",
      subtitle: "Roti gulung abon sapi gurih melimpah",
      price: "Rp 30.000",
      image: "/img/roti1.jpg",
      highlightTitle: "Roti Hangat & Lembut,",
      highlightAccent: "Dipanggang Segar.",
      description:
        "Roti lembut dengan taburan abon sapi gurih melimpah, dipanggang hangat setiap pagi dari resep andalan keluarga sejak 2017 untuk momen istimewa Anda.",
    },
    {
      id: "donat-coklat-kacang",
      tag: "DONAT ARTISAN",
      title: "Donat Coklat Kacang",
      subtitle: "Donat empuk taburan cokelat & kacang",
      price: "Rp 5.000",
      image: "/img/donut6.jpg",
      highlightTitle: "Donat Empuk Manis,",
      highlightAccent: "Topping Melimpah.",
      description:
        "Donat bertekstur empuk dengan lelehan cokelat premium manis pas dan taburan cincangan kacang gurih renyah kesukaan seluruh keluarga.",
    },
    {
      id: "pizza-double-topping",
      tag: "PIZZA PANGGANG OVEN",
      title: "Pizza Double Topping",
      subtitle: "Keju leleh & sosis daging melimpah",
      price: "Rp 65.000",
      image: "/img/pizza3.jpg",
      highlightTitle: "Pizza Gurih Renyah,",
      highlightAccent: "Keju Meleleh.",
      description:
        "Crust pizza tebal empuk khas artisan dengan saus tomat rempah, taburan daging sosis dan keju mozzarella leleh melimpah.",
    },
    {
      id: "brownis",
      tag: "KUE & BROWNIES",
      title: "Brownies Fudgy Legit",
      subtitle: "Cokelat pekat taburan almond keju",
      price: "Rp 65.000",
      image: "/img/bolu.png",
      highlightTitle: "Brownies Fudgy Legit,",
      highlightAccent: "Cokelat Pekat Murni.",
      description:
        "Brownies panggang dengan tekstur fudgy legit, aroma cokelat pekat murni, dan aneka taburan topping almond keju berlimpah.",
    },
    {
      id: "doubble-choco",
      tag: "ROTI MANIS FAVORIT",
      title: "Doubble Choco Roll",
      subtitle: "Roti lembut lumer cokelat premium",
      price: "Rp 5.000",
      image: "/img/roti11.jpg",
      highlightTitle: "Kelembutan Cokelat,",
      highlightAccent: "Lumer di Mulut.",
      description:
        "Roti manis lembut dengan taburan dan isian cokelat ganda yang lumer nikmat di setiap gigitan hangat dari oven tradisional kami.",
    },
  ];

  let currentHeroSlide = 0;
  let heroAutoPlayTimer = null;
  let isHeroHovered = false;
  let heroSlideDirection = "next";

  function nextHeroSlide() {
    heroSlideDirection = "next";
    currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
  }

  function prevHeroSlide() {
    heroSlideDirection = "prev";
    currentHeroSlide =
      (currentHeroSlide - 1 + heroSlides.length) % heroSlides.length;
  }

  function goToHeroSlide(index) {
    heroSlideDirection = index >= currentHeroSlide ? "next" : "prev";
    currentHeroSlide = index;
    resetHeroTimer();
  }

  function startHeroTimer() {
    stopHeroTimer();
    heroAutoPlayTimer = setInterval(() => {
      if (!isHeroHovered) {
        nextHeroSlide();
      }
    }, 4200);
  }

  function stopHeroTimer() {
    if (heroAutoPlayTimer) {
      clearInterval(heroAutoPlayTimer);
      heroAutoPlayTimer = null;
    }
  }

  function resetHeroTimer() {
    startHeroTimer();
  }

  onMount(() => {
    startHeroTimer();
    startCoverflowAutoPlay();
  });

  onDestroy(() => {
    stopHeroTimer();
    stopCoverflowAutoPlay();
  });

  // Popular/featured order for initial view, displaying all 20 authentic Indah Bakery products
  const popularFirstIds = [
    "donat-coklat-kacang",
    "pizza-double-topping",
    "pizza-cheese",
    "brownis",
    "mini-floss-roll-abon",
    "donat-tiramisu",
    "donat-box",
    "doubble-choco",
  ];

  // Authentic Indah Bakery products from products.js - Curated favorites first, displaying all 20 products
  const favoriteProducts = [
    ...popularFirstIds
      .map((id) => products.find((p) => p.id === id))
      .filter(Boolean),
    ...products.filter((p) => !popularFirstIds.includes(p.id)),
  ];

  // Infinite circular 3D Coverflow stage state
  let activeCarouselIndex = 0;
  let coverflowAutoPlayTimer = null;
  let isCoverflowHovered = false;
  let isCoverflowInteracting = false;
  let isDraggingCoverflow = false;
  let hasDraggedCoverflow = false;

  function getCircularDiff(i, active, total) {
    let diff = i - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  }

  function goToSlide(index) {
    const total = favoriteProducts.length;
    activeCarouselIndex = ((index % total) + total) % total;
    resetCoverflowTimer();
  }

  function nextSlide() {
    goToSlide(activeCarouselIndex + 1);
  }

  function prevSlide() {
    goToSlide(activeCarouselIndex - 1);
  }

  function startCoverflowAutoPlay() {
    stopCoverflowAutoPlay();
    coverflowAutoPlayTimer = setInterval(() => {
      if (
        !isCoverflowHovered &&
        !isCoverflowInteracting &&
        !isDraggingCoverflow
      ) {
        nextSlide();
      }
    }, 4000); // Waktu sedang (4.0 detik) - nyaman dibaca & tidak tergesa-gesa
  }

  function stopCoverflowAutoPlay() {
    if (coverflowAutoPlayTimer) {
      clearInterval(coverflowAutoPlayTimer);
      coverflowAutoPlayTimer = null;
    }
  }

  function resetCoverflowTimer() {
    startCoverflowAutoPlay();
  }

  // --- Elegant Per-Menu Coverflow Swipe & Drag Action ---
  function carouselSwipe(node) {
    let startX = 0;
    let startY = 0;
    let currentX = 0;
    let startTime = 0;
    let isDragging = false;
    let isHorizontal = null;
    let hasTriggeredSlide = false;

    function handleStart(clientX, clientY, target) {
      if (
        target &&
        target.closest &&
        target.closest(
          "button, a, input, select, textarea, .btn-circle-add, .btn-favorite",
        )
      ) {
        return false;
      }
      startX = clientX;
      startY = clientY;
      currentX = clientX;
      startTime = Date.now();
      isHorizontal = null;
      isDragging = true;
      hasTriggeredSlide = false;
      hasDraggedCoverflow = false;
      isCoverflowInteracting = true;
      isDraggingCoverflow = true;
      return true;
    }

    function handleMove(clientX, clientY, cancelable, e) {
      if (!isDragging) return;
      currentX = clientX;
      const dx = clientX - startX;
      const dy = clientY - startY;

      if (isHorizontal === null) {
        if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
          isHorizontal = Math.abs(dx) >= Math.abs(dy);
        }
      }

      if (isHorizontal === false) {
        return; // Allow native vertical page scroll
      }

      if (isHorizontal === true) {
        if (cancelable && e && typeof e.preventDefault === "function") {
          e.preventDefault();
        }

        if (Math.abs(dx) > 8) {
          hasDraggedCoverflow = true;
        }

        // Trigger smooth per-menu slide as soon as swipe threshold (28px) is reached
        if (!hasTriggeredSlide && Math.abs(dx) >= 28) {
          hasTriggeredSlide = true;
          if (dx < 0) {
            nextSlide();
          } else {
            prevSlide();
          }
        }
      }
    }

    function handleEnd() {
      if (!isDragging) return;
      isDragging = false;
      isDraggingCoverflow = false;
      isCoverflowHovered = false;

      const elapsed = Date.now() - startTime;
      const dx = currentX - startX;

      // Also trigger on fast flick if not yet triggered during motion
      if (!hasTriggeredSlide && isHorizontal === true) {
        const isFlick = elapsed < 320 && Math.abs(dx) >= 16;
        const isDrag = Math.abs(dx) >= 28;

        if (isFlick || isDrag) {
          hasTriggeredSlide = true;
          if (dx < 0) {
            nextSlide();
          } else {
            prevSlide();
          }
        }
      }

      resetCoverflowTimer();

      setTimeout(() => {
        hasDraggedCoverflow = false;
        isCoverflowInteracting = false;
      }, 150);
    }

    // --- Desktop Mouse Listeners ---
    function onMouseDown(e) {
      if (e.button !== 0) return;
      if (handleStart(e.clientX, e.clientY, e.target)) {
        window.addEventListener("mousemove", onMouseMove, { passive: false });
        window.addEventListener("mouseup", onMouseUp);
      }
    }

    function onMouseMove(e) {
      handleMove(e.clientX, e.clientY, e.cancelable, e);
    }

    function onMouseUp(e) {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      handleEnd();
    }

    // --- Mobile Touch Listeners ---
    function onTouchStart(e) {
      if (!e.touches || !e.touches[0]) return;
      handleStart(e.touches[0].clientX, e.touches[0].clientY, e.target);
    }

    function onTouchMove(e) {
      if (!e.touches || !e.touches[0]) return;
      handleMove(e.touches[0].clientX, e.touches[0].clientY, e.cancelable, e);
    }

    function onTouchEnd() {
      isCoverflowHovered = false;
      handleEnd();
    }

    node.addEventListener("mousedown", onMouseDown);
    node.addEventListener("touchstart", onTouchStart, { passive: true });
    node.addEventListener("touchmove", onTouchMove, { passive: false });
    node.addEventListener("touchend", onTouchEnd);
    node.addEventListener("touchcancel", onTouchEnd);

    return {
      destroy() {
        node.removeEventListener("mousedown", onMouseDown);
        node.removeEventListener("touchstart", onTouchStart);
        node.removeEventListener("touchmove", onTouchMove);
        node.removeEventListener("touchend", onTouchEnd);
        node.removeEventListener("touchcancel", onTouchEnd);
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("mouseup", onMouseUp);
      },
    };
  }

  // Testimonials matching Mockup with verified customer status
  const testimonials = [
    {
      name: "Rina A.",
      initial: "R",
      rating: 5,
      tag: "Pelanggan Terverifikasi",
      review:
        "Roti dan donatnya empuk banget, selalu jadi pilihan utama untuk acara keluarga dan syukuran kami.",
    },
    {
      name: "Andi S.",
      initial: "A",
      rating: 5,
      tag: "Pelanggan Terverifikasi",
      review:
        "Pizzanya lembut dan toppingnya melimpah, anak-anak selalu minta beli lagi tiap akhir pekan!",
    },
    {
      name: "Siska M.",
      initial: "S",
      rating: 5,
      tag: "Pelanggan Terverifikasi",
      review:
        "Pelayanan via WhatsApp sangat ramah dan pesanan snack box kantor selalu dikemas rapi dan tepat waktu.",
    },
  ];

  let testimonialContainer;
  let activeTestimonialDot = 0;

  function scrollTestimonials(direction) {
    if (testimonialContainer) {
      const step = testimonialContainer.clientWidth * 0.86;
      const scrollAmount = direction === "left" ? -step : step;
      testimonialContainer.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  }

  function handleTestimonialScroll() {
    if (!testimonialContainer) return;
    const maxScroll =
      testimonialContainer.scrollWidth - testimonialContainer.clientWidth;
    if (maxScroll <= 0) {
      activeTestimonialDot = 0;
      return;
    }
    const ratio = testimonialContainer.scrollLeft / maxScroll;
    activeTestimonialDot = Math.min(
      testimonials.length - 1,
      Math.max(0, Math.round(ratio * (testimonials.length - 1))),
    );
  }

  function scrollTestimonialTo(idx) {
    if (!testimonialContainer) return;
    const maxScroll =
      testimonialContainer.scrollWidth - testimonialContainer.clientWidth;
    testimonialContainer.scrollTo({
      left: (maxScroll * idx) / Math.max(1, testimonials.length - 1),
      behavior: "smooth",
    });
    activeTestimonialDot = idx;
  }
</script>

<div class="home-page fade-in">
  <!-- Ambient Atmospheric Golden Lighting (High-End Bakery Glow) -->
  <div class="ambient-glow top-left-glow" aria-hidden="true"></div>
  <div class="ambient-glow center-right-glow" aria-hidden="true"></div>
  <div class="ambient-glow bottom-left-glow" aria-hidden="true"></div>

  <!-- =========================================================================
       SECTION 1: TASTEHOUSE-STYLE HERO CARD WITH AUTO/MANUAL SLIDER
       ========================================================================= -->
  <section class="hero-section" id="beranda">
    <div class="luxury-container">
      <div
        class="tastehouse-hero-card"
        on:mouseenter={() => (isHeroHovered = true)}
        on:mouseleave={() => (isHeroHovered = false)}
        role="region"
        aria-label="Koleksi Unggulan Indah Bakery"
      >
        <!-- Left Column: Narrative, CTA Buttons, Social Proof -->
        <div class="hero-card-left">
          <div class="hero-pill-badge">
            <span class="pill-dot" aria-hidden="true"></span>
            <span>GOOD FOOD, GOOD MOOD &bull; EST. 2017</span>
          </div>

          {#key currentHeroSlide}
            <div class="hero-narrative-group">
              <h1 class="tastehouse-title animate-hero-title">
                {heroSlides[currentHeroSlide].highlightTitle}<br />
                <span class="title-accent-orange"
                  >{heroSlides[currentHeroSlide].highlightAccent}</span
                >
              </h1>

              <p class="tastehouse-desc animate-hero-desc">
                {heroSlides[currentHeroSlide].description}
              </p>
            </div>
          {/key}

          <!-- 2 CTA Action Buttons matching Reference Image -->
          <div class="tastehouse-cta-row">
            <button
              class="btn-tastehouse-order"
              on:click={() => router.navigate("products")}
              aria-label="Pesan Menu Pilihan Sekarang"
            >
              <span>Pesan Sekarang</span>
              <span class="btn-arrow-circle-white" aria-hidden="true">
                <iconify-icon icon="lucide:arrow-right"></iconify-icon>
              </span>
            </button>

            <button
              class="btn-tastehouse-explore"
              on:click={() => router.navigate("products")}
              aria-label="Jelajahi Menu Lengkap"
            >
              <span>Explore Menu</span>
              <span class="btn-play-circle" aria-hidden="true">
                <iconify-icon icon="lucide:play"></iconify-icon>
              </span>
            </button>
          </div>

          <!-- Social Proof Avatar Stack below CTA (Matching Reference Image) -->
          <div class="tastehouse-social-proof">
            <div class="avatar-group" aria-hidden="true">
              <span class="avatar-pill av-1">R</span>
              <span class="avatar-pill av-2">A</span>
              <span class="avatar-pill av-3">S</span>
              <span class="avatar-pill av-4"
                ><iconify-icon icon="solar:heart-bold"></iconify-icon></span
              >
            </div>
            <div class="social-proof-meta">
              <div class="stars-gold" aria-hidden="true">
                <iconify-icon icon="solar:star-bold"></iconify-icon>
                <iconify-icon icon="solar:star-bold"></iconify-icon>
                <iconify-icon icon="solar:star-bold"></iconify-icon>
                <iconify-icon icon="solar:star-bold"></iconify-icon>
                <iconify-icon icon="solar:star-bold"></iconify-icon>
              </div>
              <span class="social-text"
                ><strong>500+</strong> Happy Customers di Cikarang</span
              >
            </div>
          </div>
        </div>

        <!-- Right Column: Food Showcase + Floating Dish Tag + Slider Controls -->
        <div class="hero-card-right">
          <!-- Food Showcase Plate Stage (Clean, Elegant, Luxury Patisserie) -->
          <div class="food-display-stage">
            <div class="food-platter-glow" aria-hidden="true"></div>
            {#key currentHeroSlide}
              <div
                class="food-orbital-ring animate-orbital-pulse"
                aria-hidden="true"
              ></div>
            {/key}

            <div class="food-image-frame">
              {#key currentHeroSlide}
                <img
                  src={heroSlides[currentHeroSlide].image}
                  alt={heroSlides[currentHeroSlide].title}
                  class="food-main-img animate-hero-slide dir-{heroSlideDirection}"
                  loading="eager"
                />
              {/key}
            </div>
          </div>

          <!-- Dedicated Dish Showcase Card (Below Plate, Clean Separation, ZERO Overlap) -->
          {#key currentHeroSlide}
            <div
              class="dish-showcase-card animate-tag-slide"
              on:click={() => router.navigate("products")}
              role="button"
              tabindex="0"
              on:keydown={(e) =>
                e.key === "Enter" && router.navigate("products")}
              aria-label="Lihat detail menu {heroSlides[currentHeroSlide]
                .title}"
            >
              <div class="dish-card-text">
                <span class="tag-badge">{heroSlides[currentHeroSlide].tag}</span
                >
                <h3 class="tag-title">{heroSlides[currentHeroSlide].title}</h3>
                <p class="tag-sub">{heroSlides[currentHeroSlide].subtitle}</p>
              </div>
              <div class="dish-card-price-wrap">
                <span class="dish-price-label">Harga</span>
                <div class="tag-price">
                  {heroSlides[currentHeroSlide].price}
                </div>
              </div>
            </div>
          {/key}

          <!-- Bottom Right Carousel Navigation Controls (Left Arrow, Dots, Right Arrow) -->
          <div class="carousel-control-pill">
            <button
              class="carousel-arrow-btn"
              on:click={prevHeroSlide}
              aria-label="Geser ke slide sebelumnya"
            >
              <iconify-icon icon="lucide:chevron-left" aria-hidden="true"
              ></iconify-icon>
            </button>

            <div class="carousel-dots-list" role="tablist">
              {#each heroSlides as slide, i}
                <button
                  class="carousel-dot-btn {currentHeroSlide === i
                    ? 'active'
                    : ''}"
                  on:click={() => goToHeroSlide(i)}
                  role="tab"
                  aria-selected={currentHeroSlide === i}
                  aria-label="Pilih {slide.title}"
                ></button>
              {/each}
            </div>

            <button
              class="carousel-arrow-btn"
              on:click={nextHeroSlide}
              aria-label="Geser ke slide berikutnya"
            >
              <iconify-icon icon="lucide:chevron-right" aria-hidden="true"
              ></iconify-icon>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- =========================================================================
       SECTION 2: LUXURY CRAFTSMANSHIP BENTO GRID (4 PILLARS)
       ========================================================================= -->
  <section class="features-bar-section" id="keunggulan">
    <div class="luxury-container">
      <div class="features-bento-grid">
        <div class="feature-card card-hover-lift">
          <div class="feature-card-icon">
            <iconify-icon icon="lucide:sprout" aria-hidden="true"
            ></iconify-icon>
          </div>
          <div class="feature-card-text">
            <h3 class="feature-card-title">Bahan Pilihan</h3>
            <p class="feature-card-desc">Butter murni &amp; 100% Halal</p>
          </div>
        </div>

        <div class="feature-card card-hover-lift">
          <div class="feature-card-icon">
            <iconify-icon icon="lucide:croissant" aria-hidden="true"
            ></iconify-icon>
          </div>
          <div class="feature-card-text">
            <h3 class="feature-card-title">Fresh dari Oven</h3>
            <p class="feature-card-desc">Dipanggang hangat tiap hari</p>
          </div>
        </div>

        <div class="feature-card card-hover-lift">
          <div class="feature-card-icon">
            <iconify-icon icon="lucide:utensils" aria-hidden="true"
            ></iconify-icon>
          </div>
          <div class="feature-card-text">
            <h3 class="feature-card-title">20+ Varian Rasa</h3>
            <p class="feature-card-desc">Roti, donat, pizza &amp; brownies</p>
          </div>
        </div>

        <div class="feature-card card-hover-lift">
          <div class="feature-card-icon">
            <iconify-icon icon="lucide:package-open" aria-hidden="true"
            ></iconify-icon>
          </div>
          <div class="feature-card-text">
            <h3 class="feature-card-title">Paket Acara</h3>
            <p class="feature-card-desc">Snack box rapi &amp; higienis</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- =========================================================================
       SECTION 3: MENU FAVORIT INDAH BAKERY (CAROUSEL & CARDS)
       ========================================================================= -->
  <section class="favorites-section" id="menu">
    <div class="luxury-container">
      <div class="section-header-center">
        <span class="section-kicker"
          >&mdash; ✦ KOLEKSI PILIHAN ARTISAN ✦ &mdash;</span
        >
        <h2 class="section-title">Menu Favorit Indah Bakery</h2>
        <p class="section-subtitle">
          Beragam pilihan roti, donat, pizza, dan brownies dengan cita rasa khas
          yang selalu dirindukan.
        </p>
      </div>

      <!-- Infinite Symmetrical 3D Coverflow Carousel Stage with Auto-Play & Smooth Drag/Swipe -->
      <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
      <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
      <div
        class="carousel-stage coverflow-stage {isDraggingCoverflow
          ? 'is-dragging'
          : ''}"
        use:carouselSwipe
        on:dragstart|preventDefault
        on:mouseenter={() => {
          if (
            typeof window !== "undefined" &&
            window.matchMedia("(hover: hover)").matches
          ) {
            isCoverflowHovered = true;
          }
        }}
        on:mouseleave={() => (isCoverflowHovered = false)}
        role="region"
        aria-label="Koleksi Menu Favorit Indah Bakery (Geser untuk memilih)"
        tabindex="0"
        on:keydown={(e) => {
          if (e.key === "ArrowLeft") prevSlide();
          else if (e.key === "ArrowRight") nextSlide();
        }}
      >
        <div class="coverflow-ambient-glow" aria-hidden="true"></div>

        <div class="coverflow-cards-track">
          {#each favoriteProducts as product, idx (product.id)}
            {@const diff = getCircularDiff(
              idx,
              activeCarouselIndex,
              favoriteProducts.length,
            )}
            {@const absDiff = Math.abs(diff)}
            <div
              class="product-carousel-item coverflow-item {diff === 0
                ? 'is-active-center'
                : diff === -1
                  ? 'is-neighbor is-neighbor-left'
                  : diff === 1
                    ? 'is-neighbor is-neighbor-right'
                    : diff === -2
                      ? 'is-far is-far-left'
                      : diff === 2
                        ? 'is-far is-far-right'
                        : 'is-hidden'}"
              style="z-index: {10 - absDiff};"
              on:click={() => {
                if (hasDraggedCoverflow) return;
                if (idx !== activeCarouselIndex) goToSlide(idx);
              }}
              on:keydown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  if (idx !== activeCarouselIndex) goToSlide(idx);
                }
              }}
              tabindex={idx === activeCarouselIndex ? 0 : -1}
              role="button"
              aria-roledescription="slide"
              aria-label="Produk {idx +
                1} dari {favoriteProducts.length}: {product.name}"
            >
              <ProductCard {product} />
            </div>
          {/each}
        </div>
      </div>

      <!-- Action Button to View All Products -->
      <div class="view-all-container">
        <button
          class="btn-view-all-catalog shimmer-action"
          on:click={() => router.navigate("products")}
        >
          <span>Jelajahi Seluruh 20+ Menu Lengkap</span>
          <span class="btn-arrow" aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </div>
  </section>

  <!-- =========================================================================
       SECTION 4: STORY CARD — DARI DAPUR KECIL MENJADI KELUARGA BESAR
       Refined & Compact Luxury Layout with Smooth Micro-Animations
       ========================================================================= -->
  <section class="story-card-section">
    <div class="luxury-container">
      <div class="unified-story-card card-hover-lift">
        <!-- Left Image Column with Double Frame & Animated Artisan Stamps -->
        <div class="story-image-box">
          <div class="story-image-stamp float-gentle">
            <iconify-icon
              icon="solar:medal-ribbons-star-bold"
              class="text-gold"
              aria-hidden="true"
            ></iconify-icon>
            <span>Dedikasi Rasa Sejak 2017</span>
          </div>

          <div class="story-floating-bottom-badge float-gentle-rev">
            <iconify-icon
              icon="lucide:flame"
              class="text-orange"
              aria-hidden="true"
            ></iconify-icon>
            <span>Fresh dari Oven Setiap Hari</span>
          </div>

          <div class="story-img-outer-frame">
            <img
              src="/img/roti7.jpg"
              alt="Dedikasi Pembuatan Roti Tradisional Indah Bakery"
              class="story-img"
              loading="lazy"
            />
            <div class="story-img-ambient-overlay" aria-hidden="true"></div>
          </div>
        </div>

        <!-- Right Content Column with Decorative Wheat Watermark & Pullquote -->
        <div class="story-content-box">
          <div class="story-kicker-pill">
            <iconify-icon
              icon="solar:stars-minimalistic-bold"
              class="sparkle-gold"
              aria-hidden="true"
            ></iconify-icon>
            <span>CERITA DARI DAPUR KAMI</span>
          </div>

          <h2 class="story-title">Dari Dapur Kecil Menjadi Keluarga Besar</h2>

          <p class="story-text">
            Berdiri sejak 2017 di Jayasampurna, Cikarang, Indah Bakery tumbuh
            dari kecintaan mendalam pada seni pembuatan roti dan kue tradisional
            yang dibuat dengan resep otentik serta ketulusan hati.
          </p>

          <!-- Luxury Pullquote Capsule with Ambient Glow -->
          <div class="story-quote-pill">
            <span class="quote-icon" aria-hidden="true">&ldquo;</span>
            <span class="quote-text"
              >Bagi kami, roti bukan hanya tentang rasa, tapi tentang kehangatan
              yang kami hadirkan di setiap meja makan keluarga.</span
            >
          </div>

          <!-- 3 Milestone Stats Badges (Interactive & Compact) -->
          <div class="story-stats-grid">
            <div class="story-stat-item">
              <span class="stat-value">7+</span>
              <span class="stat-desc">Tahun Konsistensi</span>
            </div>
            <div class="story-stat-item">
              <span class="stat-value">100%</span>
              <span class="stat-desc">Resep Otentik</span>
            </div>
            <div class="story-stat-item">
              <span class="stat-value">Ratusan</span>
              <span class="stat-desc">Pelanggan Setia</span>
            </div>
          </div>

          <button
            class="btn-story-action shimmer-action"
            on:click={() => router.navigate("about")}
          >
            <span>Baca Selengkapnya Kisah Kami</span>
            <span class="btn-arrow" aria-hidden="true">&rarr;</span>
          </button>

          <!-- Decorative Subtle Wheat Watermark Graphic -->
          <div class="story-watermark float-gentle-rev" aria-hidden="true">
            <svg
              width="150"
              height="180"
              viewBox="0 0 140 180"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 170C30 120 60 70 110 20"
                stroke="#D4A373"
                stroke-width="2"
                stroke-linecap="round"
              />
              <path
                d="M110 20C98 25 90 38 95 50C100 62 116 58 110 20Z"
                fill="#D4A373"
                fill-opacity="0.25"
              />
              <path
                d="M110 20C118 32 130 38 138 28C146 18 132 8 110 20Z"
                fill="#D4A373"
                fill-opacity="0.25"
              />
              <path
                d="M88 55C75 60 70 72 75 84C80 96 95 90 88 55Z"
                fill="#D4A373"
                fill-opacity="0.25"
              />
              <path
                d="M88 55C96 68 108 72 115 62C122 52 108 42 88 55Z"
                fill="#D4A373"
                fill-opacity="0.25"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- =========================================================================
       SECTION 5: CATERING CONCIERGE — LAYANAN KATERING & ACARA SPESIAL
       Compact Luxury VIP Banner (Tanpa foto raksasa agar rapi, kompak & elegan)
       ========================================================================= -->
  <section class="catering-card-section" id="katering-section">
    <div class="luxury-container">
      <div class="compact-catering-banner card-hover-lift">
        <!-- Ambient Decorative Radial Glow -->
        <div class="banner-ambient-glow" aria-hidden="true"></div>

        <div class="catering-banner-content">
          <!-- Top Row: Kicker Pill & Status Badge -->
          <div class="banner-header-row">
            <div class="catering-kicker-pill">
              <iconify-icon
                icon="solar:gift-bold"
                class="text-gold"
                aria-hidden="true"
              ></iconify-icon>
              <span>LAYANAN KATERING &amp; ACARA SPESIAL</span>
            </div>
            <div class="banner-delivery-badge">
              <iconify-icon
                icon="solar:box-minimalistic-bold"
                class="text-gold"
                aria-hidden="true"
              ></iconify-icon>
              <span>Kemasan Eksklusif &amp; Higienis</span>
            </div>
          </div>

          <!-- Main Title & Narrative -->
          <h2 class="catering-title">
            Rayakan Setiap Momen Spesial Bersama Indah Bakery
          </h2>
          <p class="catering-subtitle">
            Dari rapat kantor, seminar, hingga perayaan arisan dan syukuran
            keluarga, percayakan paket snack box dan donat box eksklusif Anda
            kepada kami. Higienis, kemasan rapi, dan rasa yang selalu memikat
            tamu Anda.
          </p>

          <!-- 3 Compact Perks Chips -->
          <div class="catering-perks-row">
            <div class="perk-chip">
              <span class="perk-check">
                <iconify-icon icon="lucide:check" aria-hidden="true"
                ></iconify-icon>
              </span>
              <span>Kemasan Box Eksklusif, Bersih &amp; Rapi</span>
            </div>
            <div class="perk-chip">
              <span class="perk-check">
                <iconify-icon icon="lucide:check" aria-hidden="true"
                ></iconify-icon>
              </span>
              <span>Bebas Custom Pilihan Roti, Donat &amp; Kue</span>
            </div>
            <div class="perk-chip">
              <span class="perk-check">
                <iconify-icon icon="lucide:check" aria-hidden="true"
                ></iconify-icon>
              </span>
              <span>Pengantaran Tepat Waktu ke Lokasi Anda di Cikarang</span>
            </div>
          </div>

          <!-- Action Buttons Row -->
          <div class="catering-actions-row">
            <a
              href="https://wa.me/6283821927793?text=Halo%20Indah%20Bakery%2C%20saya%20ingin%20konsultasi%20paket%20snack%20box%20dan%20katering%20untuk%20acara%20spesial."
              target="_blank"
              rel="noopener noreferrer"
              class="btn-catering-action shimmer-action"
              aria-label="Konsultasi Pesanan via WhatsApp Resmi"
            >
              <iconify-icon
                icon="solar:chat-round-dots-bold"
                class="wa-icon"
                aria-hidden="true"
              ></iconify-icon>
              <span>Konsultasi Pesanan via WhatsApp</span>
              <span class="btn-arrow" aria-hidden="true">&rarr;</span>
            </a>

            <button
              type="button"
              class="btn-catering-catalog"
              on:click={() => router.navigate("products")}
              aria-label="Jelajahi Menu Produk"
            >
              <iconify-icon icon="lucide:layout-grid" aria-hidden="true"
              ></iconify-icon>
              <span>Jelajahi Menu Produk</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- =========================================================================
       SECTION 6: TESTIMONIALS — SUARA PELANGGAN SETIA
       ========================================================================= -->
  <section class="testimonials-section" id="testimoni">
    <div class="luxury-container">
      <div class="section-header-center">
        <span class="section-kicker"
          >&mdash; ✦ SUARA PELANGGAN SETIA ✦ &mdash;</span
        >
        <h2 class="section-title">Apa Kata Pelanggan Kami?</h2>
        <p class="section-subtitle">
          Berbagai pengalaman menyenangkan dari keluarga dan pelanggan setia
          Indah Bakery.
        </p>
      </div>

      <!-- Testimonial Stage (Clean 3-column Grid on Desktop) -->
      <div class="testimonials-stage">
        <div
          class="testimonials-track"
          bind:this={testimonialContainer}
          on:scroll={handleTestimonialScroll}
        >
          {#each testimonials as item}
            <div class="testimonial-card card-hover-lift">
              <div class="testimonial-top">
                <div class="testimonial-user-group">
                  <div class="testimonial-avatar">{item.initial}</div>
                  <div class="testimonial-user-meta">
                    <h3 class="user-name">{item.name}</h3>
                    <div class="user-stars">
                      {#each Array(item.rating) as _}
                        <iconify-icon icon="solar:star-bold" aria-hidden="true"
                        ></iconify-icon>
                      {/each}
                    </div>
                    <span class="user-verified"
                      ><iconify-icon
                        icon="lucide:check-circle-2"
                        aria-hidden="true"
                      ></iconify-icon>
                      {item.tag}</span
                    >
                  </div>
                </div>
                <span class="quote-mark" aria-hidden="true">&ldquo;</span>
              </div>

              <p class="testimonial-quote-text">
                &ldquo;{item.review}&rdquo;
              </p>
            </div>
          {/each}
        </div>
      </div>

      <!-- Mobile/Tablet Swipe Controls for Testimonials -->
      <div
        class="testimonials-swipe-bar"
        role="group"
        aria-label="Kontrol geser ulasan pelanggan"
      >
        <button
          class="swipe-icon-btn"
          on:click={() => scrollTestimonials("left")}
          aria-label="Ulasan sebelumnya"
        >
          <iconify-icon icon="lucide:chevron-left" aria-hidden="true"
          ></iconify-icon>
        </button>

        <div class="carousel-dots-row">
          {#each testimonials as _, idx}
            <button
              class="carousel-indicator-dot {activeTestimonialDot === idx
                ? 'active'
                : ''}"
              on:click={() => scrollTestimonialTo(idx)}
              aria-label="Lihat ulasan {idx + 1}"
            ></button>
          {/each}
        </div>

        <button
          class="swipe-icon-btn"
          on:click={() => scrollTestimonials("right")}
          aria-label="Ulasan berikutnya"
        >
          <iconify-icon icon="lucide:chevron-right" aria-hidden="true"
          ></iconify-icon>
        </button>
      </div>
    </div>
  </section>
</div>

<style>
  /* Base Home Styles with Atmospheric Radial Gradients */
  .home-page {
    position: relative;
    overflow-x: hidden;
    padding-bottom: 2rem;
  }

  /* Ambient Golden Glows */
  .ambient-glow {
    position: absolute;
    pointer-events: none;
    border-radius: 50%;
    z-index: 0;
    filter: blur(80px);
  }

  .top-left-glow {
    top: -60px;
    left: 15%;
    width: 650px;
    height: 480px;
    background: radial-gradient(
      circle,
      rgba(212, 163, 115, 0.22) 0%,
      transparent 70%
    );
  }

  .center-right-glow {
    top: 42%;
    right: -80px;
    width: 580px;
    height: 580px;
    background: radial-gradient(
      circle,
      rgba(200, 122, 62, 0.12) 0%,
      transparent 70%
    );
  }

  .bottom-left-glow {
    bottom: 5%;
    left: -80px;
    width: 520px;
    height: 520px;
    background: radial-gradient(
      circle,
      rgba(212, 163, 115, 0.14) 0%,
      transparent 70%
    );
  }

  /* ==========================================================================
     SECTION 1: TASTEHOUSE-STYLE HERO CARD WITH AUTO/MANUAL SLIDER
     ========================================================================== */
  .hero-section {
    position: relative;
    padding: 2.25rem 0 3rem;
  }

  .tastehouse-hero-card {
    background: linear-gradient(135deg, #fff7ed 0%, #feebd7 45%, #fff8f1 100%);
    border-radius: 36px;
    border: 1.5px solid rgba(234, 88, 12, 0.16);
    box-shadow:
      0 24px 60px -15px rgba(194, 65, 12, 0.12),
      0 0 0 1px rgba(255, 255, 255, 0.8) inset;
    display: grid;
    grid-template-columns: 1.12fr 0.88fr;
    gap: 3.5rem;
    padding: 3.5rem 4rem 3.25rem;
    position: relative;
    overflow: hidden;
    align-items: center;
  }

  /* Subtle background radial highlight inside hero card */
  .tastehouse-hero-card::before {
    content: "";
    position: absolute;
    top: -40%;
    right: -20%;
    width: 600px;
    height: 600px;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      rgba(249, 115, 22, 0.12) 0%,
      transparent 65%
    );
    pointer-events: none;
    z-index: 0;
  }

  .hero-card-left {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    position: relative;
    z-index: 2;
    min-width: 0;
    width: 100%;
  }

  .hero-pill-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    font-size: 0.78rem;
    font-weight: 800;
    letter-spacing: 0.12em;
    color: #c2410c;
    text-transform: uppercase;
    margin-bottom: 1.25rem;
    background: rgba(234, 88, 12, 0.08);
    padding: 0.35rem 0.95rem;
    border-radius: 9999px;
    border: 1px solid rgba(234, 88, 12, 0.18);
  }

  .pill-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #ea580c;
    box-shadow: 0 0 0 3px rgba(234, 88, 12, 0.25);
  }

  .tastehouse-title {
    font-family: var(--font-sans);
    font-size: clamp(2.3rem, 3.8vw, 3.5rem);
    font-weight: 800;
    color: #1c110a;
    line-height: 1.15;
    letter-spacing: -0.025em;
    margin: 0 0 1.25rem;
  }

  .title-accent-orange {
    color: #ea580c;
    background: linear-gradient(135deg, #ea580c 0%, #c2410c 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .tastehouse-desc {
    font-size: 1.02rem;
    color: #635147;
    line-height: 1.7;
    max-width: 490px;
    margin: 0 0 2.2rem;
  }

  .tastehouse-cta-row {
    display: flex;
    align-items: center;
    gap: 1.15rem;
    margin-bottom: 2.25rem;
    flex-wrap: wrap;
  }

  .btn-tastehouse-order {
    display: inline-flex;
    align-items: center;
    gap: 0.85rem;
    padding: 0.95rem 1.95rem;
    border-radius: 9999px;
    background: linear-gradient(135deg, #f97316 0%, #ea580c 100%);
    color: #ffffff;
    font-weight: 700;
    font-size: 0.95rem;
    border: none;
    cursor: pointer;
    box-shadow: 0 10px 28px rgba(234, 88, 12, 0.35);
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .btn-tastehouse-order:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 34px rgba(234, 88, 12, 0.45);
    background: linear-gradient(135deg, #ea580c 0%, #c2410c 100%);
  }

  .btn-arrow-circle-white {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.32);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    transition: transform 0.25s ease;
  }

  .btn-tastehouse-order:hover .btn-arrow-circle-white {
    transform: translateX(3px);
  }

  .btn-tastehouse-explore {
    display: inline-flex;
    align-items: center;
    gap: 0.85rem;
    padding: 0.9rem 1.85rem;
    border-radius: 9999px;
    background: #ffffff;
    color: #24140c;
    font-weight: 700;
    font-size: 0.95rem;
    border: 1.5px solid rgba(226, 109, 39, 0.25);
    cursor: pointer;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.04);
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .btn-tastehouse-explore:hover {
    border-color: #ea580c;
    color: #ea580c;
    transform: translateY(-2px);
    box-shadow: 0 8px 22px rgba(234, 88, 12, 0.15);
  }

  .btn-play-circle {
    width: 26px;
    height: 26px;
    border-radius: 50%;
    background: #ffedd5;
    color: #ea580c;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.72rem;
    transition:
      transform 0.25s ease,
      background 0.25s ease;
  }

  .btn-tastehouse-explore:hover .btn-play-circle {
    transform: scale(1.08);
    background: #ea580c;
    color: #ffffff;
  }

  .tastehouse-social-proof {
    display: flex;
    align-items: center;
    gap: 1.15rem;
  }

  .avatar-group {
    display: flex;
    align-items: center;
  }

  .avatar-pill {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    border: 2.5px solid #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    font-weight: 800;
    margin-left: -9px;
    color: #ffffff;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
  }

  .avatar-pill:first-child {
    margin-left: 0;
  }

  .av-1 {
    background: #ea580c;
  }
  .av-2 {
    background: #d97706;
  }
  .av-3 {
    background: #b45309;
  }
  .av-4 {
    background: #dc2626;
    font-size: 0.7rem;
  }

  .social-proof-meta {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
  }

  .stars-gold {
    color: #f59e0b;
    font-size: 0.75rem;
    display: flex;
    gap: 3px;
  }

  .social-text {
    font-size: 0.84rem;
    color: #5c4a3e;
  }

  .hero-card-right {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    z-index: 2;
    min-width: 0;
    width: 100%;
  }

  .food-display-stage {
    position: relative;
    width: 100%;
    max-width: 310px;
    aspect-ratio: 1 / 1;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .food-display-stage:hover {
    transform: translateY(-3px) scale(1.02);
  }

  .food-platter-glow {
    position: absolute;
    inset: -8px;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      rgba(234, 88, 12, 0.12) 0%,
      rgba(217, 119, 6, 0.04) 55%,
      transparent 72%
    );
    filter: blur(14px);
    pointer-events: none;
  }

  .food-orbital-ring {
    position: absolute;
    inset: -6px;
    border-radius: 50%;
    border: 1.5px solid rgba(212, 163, 115, 0.35);
    pointer-events: none;
  }

  .food-image-frame {
    position: relative;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    padding: 0;
    background: #ffffff;
    box-shadow:
      0 14px 32px -8px rgba(42, 23, 14, 0.15),
      0 0 0 1px rgba(234, 88, 12, 0.12);
    border: 4px solid #ffffff;
    overflow: hidden;
    z-index: 1;
  }

  .food-main-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
    display: block;
    transition: transform 0.4s ease;
  }

  .food-display-stage:hover .food-main-img {
    transform: scale(1.03);
  }

  /* =========================================================================
     HERO SLIDE DYNAMIC TRANSITIONS (KEREN, LUXURY, SMOOTH)
     ========================================================================= */
  .hero-narrative-group {
    display: flex;
    flex-direction: column;
  }

  .animate-hero-title {
    animation: heroTitleGlide 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  .animate-hero-desc {
    animation: heroDescGlide 0.52s cubic-bezier(0.16, 1, 0.3, 1) 0.05s backwards;
  }

  @keyframes heroTitleGlide {
    0% {
      opacity: 0;
      transform: translateY(14px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes heroDescGlide {
    0% {
      opacity: 0;
      transform: translateY(10px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Direction-aware Circular Food Image Transition */
  .animate-hero-slide.dir-next {
    animation: heroSlideInNext 0.52s cubic-bezier(0.2, 0.9, 0.3, 1) forwards;
  }

  .animate-hero-slide.dir-prev {
    animation: heroSlideInPrev 0.52s cubic-bezier(0.2, 0.9, 0.3, 1) forwards;
  }

  @keyframes heroSlideInNext {
    0% {
      opacity: 0;
      transform: scale(0.91) translateX(28px) rotate(4deg);
      filter: blur(4px);
    }
    60% {
      opacity: 0.96;
      transform: scale(1.02) translateX(-2px) rotate(-0.5deg);
      filter: blur(0px);
    }
    100% {
      opacity: 1;
      transform: scale(1) translateX(0) rotate(0deg);
      filter: blur(0px);
    }
  }

  @keyframes heroSlideInPrev {
    0% {
      opacity: 0;
      transform: scale(0.91) translateX(-28px) rotate(-4deg);
      filter: blur(4px);
    }
    60% {
      opacity: 0.96;
      transform: scale(1.02) translateX(2px) rotate(0.5deg);
      filter: blur(0px);
    }
    100% {
      opacity: 1;
      transform: scale(1) translateX(0) rotate(0deg);
      filter: blur(0px);
    }
  }

  /* Orbital Ring Ripple on Slide Change */
  .animate-orbital-pulse {
    animation: orbitalRipple 0.58s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  @keyframes orbitalRipple {
    0% {
      transform: rotate(-12deg) scale(0.93);
      opacity: 0.3;
    }
    50% {
      transform: rotate(4deg) scale(1.025);
      opacity: 0.85;
    }
    100% {
      transform: rotate(0deg) scale(1);
      opacity: 1;
    }
  }

  .dish-showcase-card {
    position: relative;
    width: 100%;
    max-width: 380px;
    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(14px);
    border-radius: 20px;
    padding: 12px 18px;
    box-shadow:
      0 12px 30px rgba(42, 23, 14, 0.08),
      0 0 0 1px rgba(255, 255, 255, 0.9) inset;
    border: 1px solid rgba(234, 88, 12, 0.15);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    cursor: pointer;
    transition:
      transform 0.25s cubic-bezier(0.16, 1, 0.3, 1),
      box-shadow 0.25s ease,
      border-color 0.25s ease;
    z-index: 3;
  }

  .dish-showcase-card:hover {
    transform: translateY(-2px);
    border-color: #ea580c;
    box-shadow:
      0 16px 36px rgba(234, 88, 12, 0.14),
      0 0 0 1px rgba(255, 255, 255, 0.9) inset;
  }

  .animate-tag-slide {
    animation: tagSpringUp 0.52s cubic-bezier(0.16, 1, 0.3, 1) 0.04s backwards;
  }

  @keyframes tagSpringUp {
    0% {
      opacity: 0;
      transform: translateY(16px) scale(0.95);
    }
    65% {
      opacity: 1;
      transform: translateY(-2px) scale(1.01);
    }
    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .dish-card-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .tag-badge {
    font-size: 0.65rem;
    font-weight: 800;
    color: #ea580c;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    display: block;
    margin-bottom: 2px;
  }

  .tag-title {
    font-size: 1.05rem;
    font-weight: 800;
    color: #20140d;
    line-height: 1.25;
    margin: 0 0 2px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .tag-sub {
    font-size: 0.74rem;
    color: #7d6b60;
    margin: 0;
    line-height: 1.3;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .dish-card-price-wrap {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: center;
    background: #fff7ed;
    border: 1px solid rgba(234, 88, 12, 0.16);
    border-radius: 14px;
    padding: 6px 14px;
    flex-shrink: 0;
  }

  .dish-price-label {
    font-size: 0.62rem;
    font-weight: 700;
    color: #9a6a4e;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    line-height: 1;
    margin-bottom: 2px;
  }

  .tag-price {
    font-size: 1.1rem;
    font-weight: 800;
    color: #ea580c;
    line-height: 1.1;
  }

  .carousel-control-pill {
    margin-top: 0.25rem;
    display: inline-flex;
    align-items: center;
    gap: 12px;
    background: rgba(255, 255, 255, 0.94);
    backdrop-filter: blur(10px);
    padding: 6px 14px;
    border-radius: 9999px;
    box-shadow: 0 6px 20px rgba(42, 23, 14, 0.08);
    border: 1px solid rgba(234, 88, 12, 0.18);
  }

  .carousel-arrow-btn {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: #ffffff;
    border: 1px solid rgba(234, 88, 12, 0.2);
    color: #20140d;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    cursor: pointer;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
    transition: all 0.2s ease;
  }

  .carousel-arrow-btn:hover {
    background: #ea580c;
    color: #ffffff;
    border-color: #ea580c;
    transform: scale(1.08);
  }

  .carousel-dots-list {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .carousel-dot-btn {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: rgba(234, 88, 12, 0.25);
    border: none;
    cursor: pointer;
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    padding: 0;
  }

  .carousel-dot-btn.active {
    width: 24px;
    border-radius: 9999px;
    background: #ea580c;
    box-shadow: 0 2px 8px rgba(234, 88, 12, 0.4);
  }

  /* ==========================================================================
     SECTION 2: LUXURY CRAFTSMANSHIP BENTO GRID (4 PILLARS)
     ========================================================================== */
  .features-bar-section {
    padding: 1rem 0 2.5rem;
    position: relative;
    z-index: 2;
  }

  .features-bento-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 0.7rem;
  }

  .features-bento-grid .feature-card:nth-child(1) {
    background: linear-gradient(135deg, #fffbf5 0%, #fff4e8 100%);
    border-color: rgba(234, 88, 12, 0.22);
  }

  .features-bento-grid .feature-card:nth-child(4) {
    background: linear-gradient(135deg, #2b180e 0%, #3d2214 100%);
    border-color: rgba(212, 163, 115, 0.35);
    color: #fcfaf6;
  }

  .features-bento-grid .feature-card:nth-child(4) .feature-card-title {
    color: #fcfaf6;
  }

  .features-bento-grid .feature-card:nth-child(4) .feature-card-desc {
    color: #d8c8bc;
  }

  .features-bento-grid .feature-card:nth-child(4) .feature-card-icon {
    background: rgba(212, 163, 115, 0.16);
    border-color: rgba(212, 163, 115, 0.45);
    color: #fdba74;
  }

  .feature-card {
    position: relative;
    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(212, 163, 115, 0.28);
    border-radius: 13px;
    padding: 0.68rem 0.85rem;
    display: flex;
    align-items: center;
    gap: 0.65rem;
    height: 100%;
    box-shadow: 0 4px 14px rgba(42, 23, 14, 0.04);
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    overflow: hidden;
  }

  .feature-card::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2.5px;
    background: linear-gradient(90deg, #c87a3e, #d4a373);
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .feature-card:hover::before {
    opacity: 1;
  }

  .feature-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 14px 32px rgba(42, 23, 14, 0.08);
    border-color: #d4a373;
  }

  .feature-card-icon {
    width: 36px;
    height: 36px;
    border-radius: 10px;
    background: linear-gradient(
      135deg,
      rgba(200, 122, 62, 0.12) 0%,
      rgba(212, 163, 115, 0.22) 100%
    );
    border: 1px solid rgba(212, 163, 115, 0.35);
    color: #c87a3e;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.98rem;
    flex-shrink: 0;
    transition: all 0.3s ease;
  }

  .feature-card:hover .feature-card-icon {
    background: linear-gradient(135deg, #c87a3e, #ae6228);
    color: #ffffff;
    transform: scale(1.08);
  }

  .feature-card-text {
    display: flex;
    flex-direction: column;
    gap: 0.12rem;
    min-width: 0;
  }

  .feature-card-title {
    font-family: var(--font-sans);
    font-size: 0.85rem;
    font-weight: 700;
    color: #24140c;
    margin: 0;
    line-height: 1.2;
    transition: color 0.2s ease;
  }

  .feature-card:hover .feature-card-title {
    color: #c87a3e;
  }

  .feature-card-desc {
    font-size: 0.72rem;
    color: #7d6b60;
    line-height: 1.32;
    margin: 0;
  }

  /* ==========================================================================
     SECTION 3: MENU FAVORIT (CAROUSEL & CARDS)
     ========================================================================== */
  .favorites-section {
    padding: 2.5rem 0 4rem;
  }

  .section-header-center {
    text-align: center;
    margin-bottom: 2rem;
  }

  .section-kicker {
    font-size: 0.8rem;
    font-weight: 700;
    letter-spacing: 0.16em;
    color: #c87a3e;
    display: block;
    margin-bottom: 0.5rem;
  }

  .section-title {
    font-family: var(--font-serif);
    font-size: clamp(1.45rem, 4.5vw, 2.4rem);
    font-weight: 700;
    color: #24140c;
    margin: 0 0 0.65rem;
    letter-spacing: -0.01em;
    line-height: 1.22;
    word-break: break-word;
  }

  .section-subtitle {
    font-size: 1.02rem;
    color: #6e5c51;
    margin: 0;
  }

  /* 3D Coverflow Stage & Perspective - Ultra-soft physics */
  .carousel-stage.coverflow-stage {
    position: relative;
    display: flex;
    align-items: center;
    margin-bottom: 1.25rem;
    overflow: hidden;
    padding: 1.8rem 0 2.2rem;
    perspective: 1400px;
    perspective-origin: 50% 50%;
    cursor: grab;
    user-select: none;
    -webkit-user-select: none;
    touch-action: pan-y !important;
  }

  .carousel-stage.coverflow-stage.is-dragging {
    cursor: grabbing;
  }

  .carousel-stage.coverflow-stage,
  .carousel-stage.coverflow-stage *,
  .coverflow-cards-track,
  .product-carousel-item.coverflow-item,
  .luxury-product-card {
    touch-action: pan-y !important;
    -webkit-user-drag: none;
    user-select: none;
    -webkit-user-select: none;
  }

  .carousel-stage.coverflow-stage :global(img) {
    pointer-events: none;
    user-select: none;
    -webkit-user-drag: none;
    user-drag: none;
  }

  .coverflow-ambient-glow {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 440px;
    height: 440px;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      rgba(200, 122, 62, 0.15) 0%,
      rgba(217, 119, 6, 0.05) 50%,
      transparent 72%
    );
    pointer-events: none;
    z-index: 0;
  }

  .coverflow-cards-track {
    position: relative;
    width: 100%;
    min-height: 520px;
    height: 520px;
    display: flex;
    align-items: center;
    justify-content: center;
    perspective: 1200px;
    perspective-origin: 50% 50%;
  }

  .product-carousel-item.coverflow-item {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 285px;
    max-width: 285px;
    transform-style: preserve-3d;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    will-change: transform, opacity;
    transition:
      transform 0.65s cubic-bezier(0.22, 1, 0.36, 1),
      opacity 0.5s ease,
      box-shadow 0.55s ease;
    user-select: none;
    -webkit-font-smoothing: subpixel-antialiased;
  }

  .product-carousel-item.coverflow-item :global(.luxury-product-card) {
    width: 100%;
    transition:
      box-shadow 0.48s cubic-bezier(0.25, 1, 0.5, 1),
      border-color 0.45s ease;
  }

  /* Ambient Depth Dimmer pseudo-element - subtle and soft */
  .product-carousel-item.coverflow-item::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 18px;
    background: rgba(36, 20, 12, 0.16);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.45s ease;
    z-index: 6;
  }

  /* Center Active Card: Soft, subtle elevation */
  .product-carousel-item.coverflow-item.is-active-center {
    transform: translate(-50%, -50%) scale(1.02) rotateY(0deg);
    opacity: 1;
    cursor: default;
    z-index: 10;
    pointer-events: auto;
  }

  .product-carousel-item.coverflow-item.is-active-center::after {
    opacity: 0;
  }

  .product-carousel-item.coverflow-item.is-active-center
    :global(.luxury-product-card) {
    transform: none !important;
    box-shadow:
      0 16px 36px rgba(42, 23, 14, 0.14),
      0 3px 12px rgba(200, 122, 62, 0.1);
    border-color: rgba(200, 122, 62, 0.38);
  }

  /* Inactive Neighbor Cards: Softly dim action buttons and favorite so neighbor cards don't poke out noisily behind active card */
  .product-carousel-item.coverflow-item:not(.is-active-center)
    :global(.luxury-product-card) {
    transform: none !important;
  }

  .product-carousel-item.coverflow-item:not(.is-active-center)
    :global(.btn-circle-add),
  .product-carousel-item.coverflow-item:not(.is-active-center)
    :global(.btn-favorite) {
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s ease;
  }

  .product-carousel-item.coverflow-item.is-active-center
    :global(.btn-circle-add),
  .product-carousel-item.coverflow-item.is-active-center
    :global(.btn-favorite) {
    opacity: 1;
    pointer-events: auto;
    transition: opacity 0.3s ease;
  }

  /* Left Neighbor: Gentle, subtle 5deg curve */
  .product-carousel-item.coverflow-item.is-neighbor-left {
    transform: translate(calc(-50% - 210px), -50%) scale(0.94) rotateY(5deg);
    opacity: 0.88;
    z-index: 8;
    cursor: pointer;
  }

  .product-carousel-item.coverflow-item.is-neighbor-left::after {
    opacity: 0.05;
  }

  /* Right Neighbor: Gentle, subtle 5deg curve */
  .product-carousel-item.coverflow-item.is-neighbor-right {
    transform: translate(calc(-50% + 210px), -50%) scale(0.94) rotateY(-5deg);
    opacity: 0.88;
    z-index: 8;
    cursor: pointer;
  }

  .product-carousel-item.coverflow-item.is-neighbor-right::after {
    opacity: 0.05;
  }

  /* Far Left Cards */
  .product-carousel-item.coverflow-item.is-far-left {
    transform: translate(calc(-50% - 390px), -50%) scale(0.86) rotateY(8deg);
    opacity: 0.55;
    z-index: 6;
    cursor: pointer;
  }

  .product-carousel-item.coverflow-item.is-far-left::after {
    opacity: 0.12;
  }

  /* Far Right Cards */
  .product-carousel-item.coverflow-item.is-far-right {
    transform: translate(calc(-50% + 390px), -50%) scale(0.86) rotateY(-8deg);
    opacity: 0.55;
    z-index: 6;
    cursor: pointer;
  }

  .product-carousel-item.coverflow-item.is-far-right::after {
    opacity: 0.12;
  }

  /* Hidden Cards beyond visible range */
  .product-carousel-item.coverflow-item.is-hidden {
    transform: translate(-50%, -50%) scale(0.7);
    opacity: 0;
    pointer-events: none;
    visibility: hidden;
    z-index: 0;
  }

  .product-carousel-item.coverflow-item:hover:not(.is-active-center) {
    opacity: 0.95;
  }

  .product-carousel-item.coverflow-item:hover:not(.is-active-center)::after {
    opacity: 0.03;
  }

  /* Testimonials Mobile/Tablet Dots & Controls */
  .carousel-dots-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    max-width: 100%;
    overflow-x: auto;
    scrollbar-width: none;
    padding: 4px 6px;
  }

  .carousel-dots-row::-webkit-scrollbar {
    display: none;
  }

  .carousel-indicator-dot {
    width: 6px;
    height: 6px;
    border-radius: 9999px;
    border: none;
    background: rgba(200, 122, 62, 0.25);
    padding: 0;
    cursor: pointer;
    flex-shrink: 0;
    transition: all 0.35s cubic-bezier(0.25, 1, 0.5, 1);
  }

  .carousel-indicator-dot.compact {
    width: 5px;
    height: 5px;
  }

  .carousel-indicator-dot.active {
    width: 22px;
    height: 6px;
    background: linear-gradient(135deg, #d48b50 0%, #b86b32 100%);
    box-shadow: 0 2px 8px rgba(200, 122, 62, 0.4);
  }

  .carousel-indicator-dot.compact.active {
    width: 18px;
    height: 5px;
  }

  @media (hover: hover) and (pointer: fine) {
    .carousel-indicator-dot:hover:not(.active) {
      background: rgba(200, 122, 62, 0.6);
      transform: scale(1.2);
    }
  }

  .swipe-icon-btn {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: #ffffff;
    border: 1.5px solid rgba(200, 122, 62, 0.22);
    color: #3d2314;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 1.15rem;
    cursor: pointer;
    box-shadow:
      0 3px 12px rgba(42, 23, 14, 0.08),
      0 1px 3px rgba(42, 23, 14, 0.04);
    transition: all 0.25s cubic-bezier(0.25, 1, 0.5, 1);
    flex-shrink: 0;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
  }

  @media (hover: hover) and (pointer: fine) {
    .swipe-icon-btn:hover:not(:disabled) {
      background: #faf4ed;
      border-color: #c87a3e;
      color: #c87a3e;
      transform: scale(1.08);
      box-shadow:
        0 6px 18px rgba(200, 122, 62, 0.18),
        0 2px 6px rgba(42, 23, 14, 0.06);
    }
  }

  .swipe-icon-btn:active:not(:disabled) {
    transform: scale(0.92);
    background: #f3e8dc;
    border-color: #c87a3e;
    color: #c87a3e;
  }

  .testimonials-swipe-bar {
    display: none;
    align-items: center;
    justify-content: center;
    gap: 1.25rem;
    margin-top: 1.5rem;
  }

  /* View All Button */
  .view-all-container {
    display: flex;
    justify-content: center;
  }

  .btn-view-all-catalog {
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.85rem 2.2rem;
    background: #ffffff;
    border: 1.5px solid #c87a3e;
    color: #c87a3e;
    border-radius: 9999px;
    font-size: 0.95rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: 0 4px 14px rgba(200, 122, 62, 0.12);
  }

  .btn-view-all-catalog:hover {
    background: linear-gradient(135deg, #c87a3e 0%, #ae6228 100%);
    color: #ffffff;
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(200, 122, 62, 0.28);
  }

  .btn-arrow {
    font-size: 1.15rem;
    transition: transform 0.25s ease;
  }

  .btn-view-all-catalog:hover .btn-arrow,
  .btn-story-action:hover .btn-arrow,
  .btn-catering-action:hover .btn-arrow {
    transform: translateX(4px);
  }

  /* ==========================================================================
     SECTION 4: STORY CARD (REFINED, COMPACT & ANIMATED LUXURY CONTAINER)
     ========================================================================== */
  .story-card-section {
    padding: 2.25rem 0;
  }

  .float-gentle {
    animation: floatGentle 4s ease-in-out infinite;
  }

  .float-gentle-rev {
    animation: floatGentleRev 4.5s ease-in-out infinite;
  }

  @keyframes floatGentle {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-5px);
    }
  }

  @keyframes floatGentleRev {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(5px);
    }
  }

  .unified-story-card {
    background: linear-gradient(135deg, #ffffff 0%, #fdfaf6 100%);
    border: 1.5px solid rgba(212, 163, 115, 0.32);
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 10px 32px rgba(42, 23, 14, 0.05);
    display: grid;
    grid-template-columns: 0.88fr 1.12fr;
    position: relative;
    align-items: center;
    padding: 0.75rem 1rem;
    gap: 1.25rem;
    box-sizing: border-box;
    max-width: 1040px;
    margin: 0 auto;
    transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .unified-story-card:hover {
    box-shadow: 0 18px 48px rgba(42, 23, 14, 0.09);
    border-color: rgba(200, 122, 62, 0.4);
  }

  .story-image-box {
    position: relative;
    height: 310px;
    min-height: 310px;
    border-radius: 16px;
    overflow: hidden;
    box-sizing: border-box;
  }

  .story-image-stamp {
    position: absolute;
    top: 14px;
    left: 14px;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.38rem 0.85rem;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(212, 163, 115, 0.38);
    border-radius: 9999px;
    font-size: 0.72rem;
    font-weight: 700;
    color: #24140c;
    box-shadow: 0 4px 14px rgba(42, 23, 14, 0.12);
    z-index: 2;
  }

  .story-floating-bottom-badge {
    position: absolute;
    bottom: 14px;
    left: 14px;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.38rem 0.85rem;
    background: rgba(36, 20, 12, 0.88);
    color: #fffaf5;
    border: 1px solid rgba(212, 163, 115, 0.35);
    border-radius: 9999px;
    font-size: 0.72rem;
    font-weight: 700;
    backdrop-filter: blur(10px);
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
    z-index: 2;
  }

  .story-img-outer-frame {
    width: 100%;
    height: 100%;
    border-radius: 18px;
    overflow: hidden;
    position: relative;
    border: 1px solid rgba(212, 163, 115, 0.25);
  }

  .story-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .story-img-ambient-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      rgba(36, 20, 12, 0.15) 0%,
      transparent 45%,
      rgba(36, 20, 12, 0.45) 100%
    );
    pointer-events: none;
  }

  .unified-story-card:hover .story-img {
    transform: scale(1.04);
  }

  .story-content-box {
    padding: 0.65rem 0.85rem 0.65rem 0.25rem;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    box-sizing: border-box;
  }

  .story-kicker-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.26rem 0.75rem;
    border-radius: 9999px;
    background: rgba(200, 122, 62, 0.08);
    border: 1px solid rgba(212, 163, 115, 0.3);
    color: #ae6228;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    margin-bottom: 0.65rem;
  }

  .story-title {
    font-family: var(--font-serif);
    font-size: clamp(1.4rem, 1.9vw, 1.7rem);
    font-weight: 700;
    color: #24140c;
    line-height: 1.22;
    margin: 0 0 0.45rem;
    letter-spacing: -0.01em;
  }

  .story-text {
    font-size: 0.86rem;
    color: #6e5c51;
    line-height: 1.5;
    margin: 0 0 0.65rem;
    max-width: 490px;
  }

  .story-quote-pill {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    padding: 0.5rem 0.85rem;
    background: #fdfaf6;
    border-left: 3px solid #c87a3e;
    border-radius: 0 10px 10px 0;
    margin-bottom: 0.75rem;
    max-width: 480px;
    box-shadow: 0 2px 8px rgba(42, 23, 14, 0.02);
  }

  .quote-icon {
    font-family: Georgia, serif;
    font-size: 1.8rem;
    color: #c87a3e;
    line-height: 1;
    flex-shrink: 0;
  }

  .quote-text {
    font-size: 0.86rem;
    color: #5c4a3e;
    font-style: italic;
    line-height: 1.55;
  }

  /* 3 Milestone Stats Badges (Interactive Bento Style) */
  .story-stats-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.5rem;
    width: 100%;
    margin-bottom: 0.85rem;
    padding-bottom: 0.65rem;
    border-bottom: 1px solid rgba(232, 223, 209, 0.75);
  }

  .story-stat-item {
    display: flex;
    flex-direction: column;
    background: #faf6f0;
    padding: 0.38rem 0.55rem;
    border-radius: 10px;
    border: 1px solid rgba(212, 163, 115, 0.22);
    transition: all 0.25s ease;
  }

  .story-stat-item:hover {
    background: #ffffff;
    border-color: #c87a3e;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(200, 122, 62, 0.12);
  }

  .stat-value {
    font-family: var(--font-serif);
    font-size: 1.45rem;
    font-weight: 700;
    color: #c87a3e;
    line-height: 1.1;
  }

  .stat-desc {
    font-size: 0.72rem;
    font-weight: 600;
    color: #8c7a6e;
    margin-top: 0.15rem;
  }

  .btn-story-action {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    background: linear-gradient(135deg, #c87a3e 0%, #ae6228 100%);
    color: #ffffff;
    border: 1px solid rgba(212, 163, 115, 0.4);
    padding: 0.75rem 1.65rem;
    border-radius: 9999px;
    font-size: 0.88rem;
    position: relative;
    z-index: 2;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: 0 4px 16px rgba(200, 122, 62, 0.28);
  }

  .btn-story-action:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(174, 98, 40, 0.38);
  }

  .story-watermark {
    position: absolute;
    bottom: -10px;
    right: 15px;
    z-index: 0;
    pointer-events: none;
    opacity: 0.12;
  }

  /* ==========================================================================
     SECTION 5: CATERING CARD (REFINED, COMPACT & ANIMATED LUXURY ESPRESSO)
     ========================================================================== */
  .catering-card-section {
    padding: 2rem 0;
  }

  .compact-catering-banner {
    background: radial-gradient(
        circle at 85% 30%,
        rgba(200, 122, 62, 0.18) 0%,
        transparent 65%
      ),
      linear-gradient(145deg, #180d07 0%, #24140c 50%, #2b170e 100%);
    border: 1.5px solid rgba(212, 163, 115, 0.35);
    border-radius: 20px;
    position: relative;
    overflow: hidden;
    padding: 1.5rem 1.85rem;
    box-shadow: 0 14px 40px rgba(24, 13, 7, 0.25);
    box-sizing: border-box;
    max-width: 1040px;
    margin: 0 auto;
    transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .compact-catering-banner:hover {
    box-shadow: 0 20px 52px rgba(24, 13, 7, 0.35);
    border-color: rgba(212, 163, 115, 0.55);
  }

  .banner-ambient-glow {
    position: absolute;
    top: -50px;
    right: -50px;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      rgba(212, 163, 115, 0.25) 0%,
      transparent 70%
    );
    pointer-events: none;
  }

  .catering-banner-content {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    position: relative;
    z-index: 2;
  }

  .banner-header-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    margin-bottom: 0.65rem;
    flex-wrap: wrap;
    gap: 0.6rem;
  }

  .catering-kicker-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    background: rgba(212, 163, 115, 0.12);
    border: 1px solid rgba(212, 163, 115, 0.35);
    color: #d4a373;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.08em;
  }

  .banner-delivery-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.72rem;
    font-weight: 700;
    color: #f6f1e8;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(212, 163, 115, 0.25);
    border-radius: 9999px;
    padding: 0.22rem 0.65rem;
  }

  .catering-title {
    font-family: var(--font-serif);
    font-size: clamp(1.4rem, 2.1vw, 1.85rem);
    font-weight: 700;
    color: #ffffff;
    line-height: 1.25;
    margin: 0 0 0.5rem;
    letter-spacing: -0.01em;
  }

  .catering-subtitle {
    font-size: 0.88rem;
    color: #ded4c5;
    line-height: 1.55;
    margin: 0 0 1rem;
    max-width: 820px;
  }

  .catering-perks-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.65rem;
    margin-bottom: 1.25rem;
  }

  .perk-chip {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.3rem 0.75rem;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(212, 163, 115, 0.22);
    border-radius: 9999px;
    color: #f6f1e8;
    font-size: 0.78rem;
    font-weight: 600;
    transition: all 0.2s ease;
  }

  .perk-chip:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: #d4a373;
    transform: translateY(-1px);
  }

  .perk-check {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: rgba(200, 122, 62, 0.3);
    border: 1px solid #d4a373;
    color: #d4a373;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.65rem;
    flex-shrink: 0;
  }

  .catering-actions-row {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    flex-wrap: wrap;
  }

  .btn-catering-action {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: #faf6f0;
    color: #24140c;
    border: none;
    padding: 0.62rem 1.45rem;
    border-radius: 9999px;
    font-size: 0.86rem;
    font-weight: 700;
    text-decoration: none;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.22);
  }

  .btn-catering-action .wa-icon {
    font-size: 1.15rem;
    color: #16a34a;
  }

  .btn-catering-action:hover {
    background: #ffffff;
    color: #c87a3e;
    transform: translateY(-2px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.32);
  }

  .btn-catering-catalog {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    background: transparent;
    color: #ded4c5;
    border: 1.5px solid rgba(212, 163, 115, 0.35);
    padding: 0.58rem 1.25rem;
    border-radius: 9999px;
    font-size: 0.86rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.25s ease;
  }

  .btn-catering-catalog:hover {
    background: rgba(255, 255, 255, 0.08);
    color: #ffffff;
    border-color: #d4a373;
  }

  /* ==========================================================================
     SECTION 6: TESTIMONIALS
     ========================================================================== */
  .testimonials-section {
    padding: 3.5rem 0 5rem;
  }

  .testimonials-stage {
    position: relative;
    display: flex;
    align-items: center;
  }

  .testimonials-track {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.6rem;
    width: 100%;
  }

  .testimonial-card {
    position: relative;
    background: #ffffff;
    border: 1px solid #e8dfd1;
    border-radius: 24px;
    padding: 1.95rem 1.75rem;
    box-shadow: 0 6px 22px rgba(42, 23, 14, 0.04);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
  }

  .testimonial-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 1.35rem;
  }

  .testimonial-user-group {
    display: flex;
    align-items: center;
    gap: 1rem;
    min-width: 0;
  }

  .testimonial-avatar {
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #fdf9f4 0%, #f5ecdf 100%);
    color: #c87a3e;
    font-weight: 700;
    font-size: 1.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1.5px solid rgba(212, 163, 115, 0.45);
    box-shadow: 0 2px 8px rgba(200, 122, 62, 0.15);
    flex-shrink: 0;
  }

  .testimonial-user-meta {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
    min-width: 0;
  }

  .user-name {
    font-weight: 700;
    font-size: 1rem;
    color: #24140c;
    margin: 0;
  }

  .user-stars {
    display: flex;
    gap: 2px;
    color: #e09f3e;
    font-size: 0.85rem;
  }

  .user-verified {
    font-size: 0.72rem;
    color: #15803d;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    margin-top: 2px;
  }

  .quote-mark {
    font-family: Georgia, serif;
    font-size: 2.8rem;
    color: rgba(212, 163, 115, 0.35);
    line-height: 0.8;
  }

  .testimonial-quote-text {
    font-size: 0.96rem;
    color: #6e5c51;
    line-height: 1.68;
    margin: 0;
  }

  /* ==========================================================================
     RESPONSIVE BREAKPOINTS
     ========================================================================== */
  @media (max-width: 1024px) {
    .tastehouse-hero-card {
      grid-template-columns: 1fr;
      padding: 2.5rem 2rem;
      gap: 2rem;
      text-align: center;
    }

    .hero-card-right {
      order: -1;
    }

    .hero-card-left {
      align-items: center;
    }

    .tastehouse-desc {
      max-width: 540px;
    }

    .tastehouse-cta-row {
      justify-content: center;
    }

    .tastehouse-social-proof {
      justify-content: center;
    }

    .features-bento-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 0.75rem;
    }

    .features-bento-grid .feature-card:nth-child(n) {
      grid-column: span 1;
    }

    .coverflow-cards-track {
      height: 480px;
      min-height: 480px;
    }

    .product-carousel-item.coverflow-item {
      width: 260px;
      max-width: 260px;
    }

    .product-carousel-item.coverflow-item.is-neighbor-left {
      transform: translate(calc(-50% - 180px), -50%) scale(0.94) rotateY(4deg);
    }

    .product-carousel-item.coverflow-item.is-neighbor-right {
      transform: translate(calc(-50% + 180px), -50%) scale(0.94) rotateY(-4deg);
    }

    .product-carousel-item.coverflow-item.is-far-left {
      transform: translate(calc(-50% - 330px), -50%) scale(0.86) rotateY(7deg);
      opacity: 0.45;
    }

    .product-carousel-item.coverflow-item.is-far-right {
      transform: translate(calc(-50% + 330px), -50%) scale(0.86) rotateY(-7deg);
      opacity: 0.45;
    }

    .unified-story-card {
      grid-template-columns: 1fr;
    }

    .story-content-box {
      padding: 2rem;
    }

    .story-image-box {
      min-height: 250px;
      height: 280px;
      padding: 0;
    }

    .story-watermark {
      display: none;
    }

    .story-img-outer-frame {
      border-radius: 0;
      border: none;
    }

    .compact-catering-banner {
      padding: 1.35rem 1.25rem;
    }

    .testimonials-track {
      display: grid;
      grid-template-columns: none;
      grid-auto-flow: column;
      grid-auto-columns: calc((100% - 1.25rem) / 2);
      gap: 1.25rem;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      scroll-behavior: smooth;
      scrollbar-width: none;
      padding-bottom: 0.5rem;
    }

    .testimonials-track::-webkit-scrollbar {
      display: none;
    }

    .testimonial-card {
      scroll-snap-align: start;
    }

    .testimonials-swipe-bar {
      display: flex;
    }
  }

  @media (max-width: 640px) {
    .hero-section {
      padding: 0.75rem 0 1.25rem;
    }

    .tastehouse-hero-card {
      padding: 1.35rem 1.1rem 1.5rem;
      border-radius: 22px;
      gap: 1.35rem;
    }

    .hero-card-right {
      order: -1;
      width: 100%;
    }

    .food-display-stage {
      max-width: 195px;
      margin: 0 auto;
    }

    .dish-showcase-card {
      max-width: 100%;
      width: 100%;
      padding: 8px 12px;
      border-radius: 14px;
      gap: 0.5rem;
      box-sizing: border-box;
      margin: 0.35rem auto 0;
    }

    .dish-card-text {
      flex: 1;
      min-width: 0;
      text-align: left;
    }

    .tag-title {
      font-size: 0.88rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .tag-sub {
      font-size: 0.7rem;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .dish-card-price-wrap {
      padding: 4px 8px;
      border-radius: 10px;
      flex-shrink: 0;
    }

    .tag-price {
      font-size: 0.88rem;
    }

    .hero-pill-badge {
      font-size: 0.62rem;
      padding: 0.35rem 0.75rem;
      margin-bottom: 0.75rem;
      max-width: 100%;
    }

    .tastehouse-title {
      font-size: clamp(1.45rem, 5.5vw, 1.7rem);
      margin-bottom: 0.65rem;
      line-height: 1.25;
    }

    .tastehouse-desc {
      font-size: 0.88rem;
      margin-bottom: 1.15rem;
      line-height: 1.55;
    }

    .tastehouse-cta-row {
      display: flex;
      flex-direction: column;
      width: 100%;
      gap: 0.55rem;
      margin-bottom: 1.15rem;
    }

    .btn-tastehouse-order,
    .btn-tastehouse-explore {
      width: 100%;
      justify-content: center;
      padding: 0.75rem 1rem;
      font-size: 0.85rem;
      box-sizing: border-box;
    }

    .btn-arrow-circle-white,
    .btn-play-circle {
      width: 24px;
      height: 24px;
      font-size: 0.72rem;
    }

    .tastehouse-social-proof {
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 0.35rem;
      text-align: center;
    }

    /* Compact 2x2 Dense Bento Grid on Mobile */
    .features-bar-section {
      padding: 0.65rem 0 1.75rem;
    }

    .features-bento-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 0.55rem;
    }

    .features-bento-grid .feature-card:nth-child(n) {
      grid-column: span 1;
    }

    .feature-card {
      flex-direction: column;
      align-items: flex-start;
      padding: 0.65rem 0.75rem;
      gap: 0.35rem;
      border-radius: 12px;
      min-height: 82px;
    }

    .feature-card-icon {
      width: 28px;
      height: 28px;
      font-size: 0.82rem;
      border-radius: 8px;
    }

    .feature-card-title {
      font-size: 0.8rem;
      font-weight: 700;
    }

    .feature-card-desc {
      font-size: 0.68rem;
      line-height: 1.25;
    }

    .section-title {
      font-size: 1.65rem;
    }

    .section-subtitle {
      font-size: 0.88rem;
    }

    .carousel-stage.coverflow-stage {
      padding: 0.85rem 0 1.5rem;
      margin-bottom: 1.15rem;
    }

    .coverflow-ambient-glow {
      width: 280px;
      height: 280px;
    }

    .coverflow-cards-track {
      height: 450px;
      min-height: 450px;
    }

    .product-carousel-item.coverflow-item {
      width: 240px;
      max-width: 240px;
    }

    .product-carousel-item.coverflow-item.is-neighbor-left {
      transform: translate(calc(-50% - 145px), -50%) scale(0.93) rotateY(3deg);
      opacity: 0.84;
    }

    .product-carousel-item.coverflow-item.is-neighbor-right {
      transform: translate(calc(-50% + 145px), -50%) scale(0.93) rotateY(-3deg);
      opacity: 0.84;
    }

    .product-carousel-item.coverflow-item.is-far-left,
    .product-carousel-item.coverflow-item.is-far-right {
      opacity: 0;
      pointer-events: none;
      visibility: hidden;
    }

    .btn-view-all-catalog {
      padding: 0.78rem 1.5rem;
      font-size: 0.86rem;
    }

    /* Story Card Mobile Polish */
    .story-card-section,
    .catering-card-section {
      padding: 1.5rem 0;
      scroll-margin-top: 80px;
    }

    .unified-story-card {
      border-radius: 20px;
    }

    .story-image-box {
      min-height: 220px;
      height: 235px;
      padding: 0;
    }

    .story-image-stamp {
      top: 14px;
      left: 14px;
      font-size: 0.7rem;
      padding: 0.35rem 0.75rem;
    }

    .story-floating-bottom-badge {
      bottom: 12px;
      left: 12px;
      font-size: 0.68rem;
      padding: 0.32rem 0.7rem;
    }

    .compact-catering-banner {
      padding: 1.25rem 1rem;
      border-radius: 18px;
    }

    .banner-header-row {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.4rem;
    }

    .catering-actions-row {
      width: 100%;
      flex-direction: column;
      align-items: stretch;
      gap: 0.65rem;
    }

    .btn-catering-action,
    .btn-catering-catalog {
      width: 100%;
      justify-content: center;
      box-sizing: border-box;
    }

    .story-content-box {
      padding: 1.35rem 1.15rem 1.5rem;
    }

    .story-title,
    .catering-title {
      font-size: 1.5rem;
      margin-bottom: 0.75rem;
    }

    .story-text,
    .catering-subtitle {
      font-size: 0.88rem;
      line-height: 1.55;
      margin-bottom: 1rem;
    }

    .story-quote-pill {
      padding: 0.75rem 0.95rem;
      gap: 0.6rem;
      margin-bottom: 1.15rem;
    }

    .quote-text {
      font-size: 0.8rem;
    }

    .story-stats-grid {
      grid-template-columns: repeat(3, 1fr);
      gap: 0.5rem;
      text-align: center;
      padding-bottom: 1rem;
      margin-bottom: 1.15rem;
    }

    .stat-value {
      font-size: 1.25rem;
    }

    .stat-desc {
      font-size: 0.68rem;
    }

    .story-watermark {
      display: none;
    }

    .btn-story-action,
    .btn-catering-action {
      width: 100%;
      justify-content: center;
      padding: 0.8rem 1rem;
      font-size: 0.86rem;
      white-space: nowrap;
    }

    .catering-perks-list {
      gap: 0.5rem;
      margin-bottom: 1.25rem;
    }

    .perk-row {
      font-size: 0.84rem;
      gap: 0.55rem;
    }

    /* Testimonials Mobile Swipeable Carousel */
    .testimonials-section {
      padding: 2rem 0 3rem;
    }

    .testimonials-track {
      grid-auto-columns: 86%;
      gap: 0.9rem;
    }

    .testimonial-card {
      padding: 1.25rem 1.1rem;
      border-radius: 18px;
    }

    .testimonial-quote-text {
      font-size: 0.86rem;
    }
  }
</style>

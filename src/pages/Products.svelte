<script>
  import { onMount } from "svelte";
  import { products, categories } from "../data/products.js";
  import ProductCard from "../components/ProductCard.svelte";
  import { cart } from "../stores/cart.js";

  let selectedCategory = "Semua";
  let searchQuery = "";
  let sortBy = "default";
  let currentPage = 1;

  let isSortDropdownOpen = false;

  const sortOptions = [
    {
      value: "default",
      label: "Menu Unggulan",
      icon: "solar:star-bold",
      desc: "Rekomendasi chef terfavorit",
    },
    {
      value: "name-az",
      label: "Nama: A ke Z",
      icon: "solar:sort-by-alphabet-bold",
      desc: "Urutan alfabetik A - Z",
    },
    {
      value: "name-za",
      label: "Nama: Z ke A",
      icon: "solar:sort-by-alphabet-bold",
      desc: "Urutan alfabetik Z - A",
    },
    {
      value: "price-low",
      label: "Harga: Termurah",
      icon: "solar:tag-price-bold",
      desc: "Mulai dari Rp 5.000",
    },
    {
      value: "price-high",
      label: "Harga: Tertinggi",
      icon: "solar:crown-bold",
      desc: "Menu premium & box spesial",
    },
  ];

  $: currentSortOption =
    sortOptions.find((o) => o.value === sortBy) || sortOptions[0];

  function toggleSortDropdown(e) {
    if (e) e.stopPropagation();
    isSortDropdownOpen = !isSortDropdownOpen;
  }

  function selectSort(val) {
    sortBy = val;
    isSortDropdownOpen = false;
  }

  function handleDocumentClick(e) {
    if (isSortDropdownOpen) {
      const container = document.querySelector(".custom-sort-container");
      if (container && !container.contains(e.target)) {
        isSortDropdownOpen = false;
      }
    }
  }

  onMount(() => {
    window.addEventListener("click", handleDocumentClick);
    return () => {
      window.removeEventListener("click", handleDocumentClick);
    };
  });

  // Category Icon Mapping
  const categoryIcons = {
    Semua: "lucide:layout-grid",
    Roti: "lucide:croissant",
    Pizza: "lucide:pizza",
    Donut: "solar:donut-bold",
    Brownis: "lucide:cake-slice",
  };

  const categoryDisplayNames = {
    Semua: "Semua Menu",
    Roti: "Roti",
    Pizza: "Pizza",
    Donut: "Donat",
    Brownis: "Brownies",
  };

  function getCategoryCount(cat) {
    if (cat === "Semua") return products.length;
    return products.filter((p) => {
      if (cat === "Donat" || cat === "Donut")
        return p.category.toLowerCase().includes("don");
      if (cat === "Brownies" || cat === "Brownis")
        return p.category.toLowerCase().includes("brown");
      return p.category.toLowerCase() === cat.toLowerCase();
    }).length;
  }

  $: filteredProducts = products
    .filter((product) => {
      const matchesCategory =
        selectedCategory === "Semua" ||
        (selectedCategory === "Donut" &&
          product.category.toLowerCase().includes("don")) ||
        (selectedCategory === "Brownis" &&
          product.category.toLowerCase().includes("brown")) ||
        product.category.toLowerCase() === selectedCategory.toLowerCase();

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        (product.description &&
          product.description.toLowerCase().includes(q)) ||
        (product.category && product.category.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    })
    .slice()
    .sort((a, b) => {
      const priceA = typeof a.price === "number" ? a.price : 0;
      const priceB = typeof b.price === "number" ? b.price : 0;

      if (sortBy === "price-low") return priceA - priceB;
      if (sortBy === "price-high") return priceB - priceA;
      if (sortBy === "name-az") return a.name.localeCompare(b.name, "id");
      if (sortBy === "name-za") return b.name.localeCompare(a.name, "id");
      return 0;
    });

  // Reset pagination on filter or search change
  $: {
    if (selectedCategory || searchQuery || sortBy) {
      currentPage = 1;
    }
  }

  $: totalPages = 1;
  $: paginatedProducts = filteredProducts;

  function goToPage(p) {
    currentPage = p;
  }

  function selectCategory(cat) {
    selectedCategory = cat;
  }

  function resetFilters() {
    selectedCategory = "Semua";
    searchQuery = "";
    sortBy = "default";
    currentPage = 1;
  }

  let viewMode = "grid"; // 'grid' | 'list'
  let activeQuickViewProduct = null;

  function openQuickView(e) {
    activeQuickViewProduct = e.detail;
  }

  function closeQuickView() {
    activeQuickViewProduct = null;
  }
</script>

<div class="products-page">
  <!-- =========================================================================
       PAGE HEADER: ARTISANAL EDITORIAL COMPACT HEADER
       Catalog-first UX: directly introduces collection without pushing menu off-screen!
       ========================================================================= -->
  <header class="products-compact-header">
    <div class="luxury-container header-compact-inner">
      <div class="header-editorial-pill">
        <iconify-icon
          icon="solar:stars-minimalistic-bold"
          class="sparkle-gold"
          aria-hidden="true"
        ></iconify-icon>
        <span>KREASI ARTISANAL &bull; DIPANGGANG SEGAR SETIAP HARI</span>
      </div>

      <h1 class="compact-header-title">Menu Pilihan &amp; Kreasi Spesial</h1>

      <p class="compact-header-desc">
        Jelajahi 20 mahakarya roti lembut, donat artisan, pizza oven, dan
        brownies istimewa dengan butter murni serta resep otentik keluarga sejak
        2017.
      </p>

      <div class="compact-trust-row">
        <div class="trust-badge">
          <iconify-icon
            icon="lucide:check-circle-2"
            class="text-green"
            aria-hidden="true"
          ></iconify-icon>
          <span>100% Halal Certified</span>
        </div>
        <div class="trust-badge">
          <iconify-icon
            icon="lucide:flame"
            class="text-orange"
            aria-hidden="true"
          ></iconify-icon>
          <span>Fresh dari Oven Hari Ini</span>
        </div>
        <div class="trust-badge">
          <iconify-icon
            icon="lucide:sparkles"
            class="text-amber"
            aria-hidden="true"
          ></iconify-icon>
          <span>Resep Asli Sejak 2017</span>
        </div>
      </div>
    </div>
  </header>

  <!-- =========================================================================
       SEARCH, FILTER, SORT & CONTROL SUITE
       Top: Search Bar + Sort + Grid/List Controls
       Bottom: Category Pills Bar (Semua, Roti, Pizza, Donat, Brownies)
       ========================================================================= -->
  <div class="luxury-container">
    <div class="control-panel {isSortDropdownOpen ? 'sort-open' : ''}">
      <!-- Tier 1: Search Input & Utility Controls Cluster (Top Row) -->
      <div class="search-sort-bar">
        <!-- Left: Search Box + Inline Reset Button -->
        <div class="search-and-meta-group">
          <div class="search-input-wrapper">
            <iconify-icon
              icon="lucide:search"
              class="search-icon"
              aria-hidden="true"
            ></iconify-icon>
            <input
              id="product-search"
              type="text"
              placeholder="Cari roti, donat, pizza, brownies..."
              bind:value={searchQuery}
              on:keydown={(e) => {
                if (e.key === "Escape") searchQuery = "";
              }}
              class="search-input"
              aria-label="Cari aneka kreasi roti dan kue"
            />
            {#if searchQuery}
              <button
                type="button"
                class="clear-btn"
                on:click={() => (searchQuery = "")}
                aria-label="Hapus kata kunci pencarian"
              >
                <iconify-icon icon="lucide:x-circle" aria-hidden="true"
                ></iconify-icon>
              </button>
            {/if}
          </div>

          {#if selectedCategory !== "Semua" || searchQuery || sortBy !== "default"}
            <button
              class="btn-clear-inline"
              on:click={resetFilters}
              aria-label="Kembalikan semua filter ke kondisi awal"
            >
              <iconify-icon icon="lucide:rotate-ccw" aria-hidden="true"
              ></iconify-icon>
              <span>Reset</span>
            </button>
          {/if}
        </div>

        <!-- Right: Custom Luxury Sort Dropdown + View Switcher -->
        <div class="controls-action-cluster">
          <!-- Custom Luxury Sort Dropdown -->
          <div
            class="custom-sort-container {isSortDropdownOpen ? 'is-open' : ''}"
          >
            <button
              type="button"
              class="custom-sort-btn {isSortDropdownOpen ? 'active' : ''}"
              on:click={toggleSortDropdown}
              aria-haspopup="listbox"
              aria-expanded={isSortDropdownOpen}
              aria-label="Urutkan menu: {currentSortOption.label}"
            >
              <iconify-icon
                icon="solar:sort-vertical-bold-duotone"
                class="sort-prefix-icon"
                aria-hidden="true"
              ></iconify-icon>
              <div class="sort-btn-text">
                <span class="sort-prefix-lbl">Urutkan:</span>
                <span class="sort-value-lbl">{currentSortOption.label}</span>
              </div>
              <iconify-icon
                icon="lucide:chevron-down"
                class="sort-chevron-icon {isSortDropdownOpen ? 'rotate' : ''}"
                aria-hidden="true"
              ></iconify-icon>
            </button>

            <!-- Floating Luxury Sort Popover -->
            {#if isSortDropdownOpen}
              <!-- svelte-ignore a11y_click_events_have_key_events -->
              <!-- svelte-ignore a11y_no_static_element_interactions -->
              <div
                class="sort-dropdown-popover"
                role="listbox"
                aria-label="Pilihan Urutan Menu"
                tabindex="-1"
                on:click|stopPropagation
              >
                <div class="sort-popover-title">
                  <iconify-icon
                    icon="solar:tuning-bold-duotone"
                    aria-hidden="true"
                  ></iconify-icon>
                  <span>Urutkan Berdasarkan</span>
                </div>
                {#each sortOptions as opt}
                  <button
                    type="button"
                    class="sort-option-item {sortBy === opt.value
                      ? 'selected'
                      : ''}"
                    role="option"
                    aria-selected={sortBy === opt.value}
                    on:click={() => selectSort(opt.value)}
                  >
                    <div class="opt-left">
                      <div class="opt-icon-circle">
                        <iconify-icon icon={opt.icon} aria-hidden="true"
                        ></iconify-icon>
                      </div>
                      <div class="opt-text-col">
                        <span class="opt-label">{opt.label}</span>
                        <span class="opt-desc">{opt.desc}</span>
                      </div>
                    </div>
                    {#if sortBy === opt.value}
                      <div class="opt-check-badge">
                        <iconify-icon icon="lucide:check" aria-hidden="true"
                        ></iconify-icon>
                      </div>
                    {/if}
                  </button>
                {/each}
              </div>
            {/if}
          </div>

          <!-- Compact Segmented View Switcher (Grid vs List) -->
          <div
            class="compact-view-toggle"
            role="group"
            aria-label="Pilih Mode Tampilan"
          >
            <button
              type="button"
              class="view-pill-btn {viewMode === 'grid' ? 'active' : ''}"
              on:click={() => (viewMode = "grid")}
              title="Tampilan Grid Modern"
              aria-label="Tampilan Grid Modern"
              aria-pressed={viewMode === "grid"}
            >
              <iconify-icon icon="lucide:layout-grid" aria-hidden="true"
              ></iconify-icon>
              <span class="view-pill-text">Grid</span>
            </button>
            <button
              type="button"
              class="view-pill-btn {viewMode === 'list' ? 'active' : ''}"
              on:click={() => (viewMode = "list")}
              title="Tampilan List Detail"
              aria-label="Tampilan List Detail"
              aria-pressed={viewMode === "list"}
            >
              <iconify-icon icon="lucide:rows-3" aria-hidden="true"
              ></iconify-icon>
              <span class="view-pill-text">List</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Tier 2: Category Filter Pills Bar (Bottom Row) -->
      <div
        class="category-pills-bar"
        role="tablist"
        aria-label="Filter kategori menu"
      >
        {#each categories as category}
          <button
            class="category-pill-btn {selectedCategory === category
              ? 'active'
              : ''}"
            on:click={() => selectCategory(category)}
            role="tab"
            aria-selected={selectedCategory === category}
          >
            {#if categoryIcons[category]}
              <iconify-icon
                icon={categoryIcons[category]}
                class="cat-icon"
                aria-hidden="true"
              ></iconify-icon>
            {/if}
            <span class="cat-name"
              >{categoryDisplayNames[category] || category}</span
            >
            <span class="cat-count">{getCategoryCount(category)}</span>
          </button>
        {/each}
      </div>

      <!-- Active Filter Indicator & Reset Button (Only shown when filter/search active) -->
      {#if selectedCategory !== "Semua" || searchQuery || sortBy !== "default"}
        <div class="mobile-results-meta">
          <div class="results-text">
            <span>Filter:</span>
            {#if selectedCategory !== "Semua"}
              <span class="badge-cat"
                >{categoryDisplayNames[selectedCategory] ||
                  selectedCategory}</span
              >
            {/if}
            {#if searchQuery}
              <span>&ldquo;<em>{searchQuery}</em>&rdquo;</span>
            {/if}
          </div>

          <button
            class="btn-clear-filters"
            on:click={resetFilters}
            aria-label="Kembalikan semua filter ke kondisi awal"
          >
            <iconify-icon icon="lucide:rotate-ccw" aria-hidden="true"
            ></iconify-icon>
            <span>Reset</span>
          </button>
        </div>
      {/if}
    </div>

    <!-- =========================================================================
         PRODUCT GRID (GRID 4/3/2 COLS OR LIST DETAIL 2/1 COLS)
         With Jaw-dropping Cascading Entrance Animation!
         ========================================================================= -->
    <div class="products-content-area">
      {#if paginatedProducts.length > 0}
        {#key `${selectedCategory}-${sortBy}-${currentPage}-${viewMode}`}
          <div
            class="products-grid {viewMode === 'list'
              ? 'mode-list'
              : 'mode-grid'}"
          >
            {#each paginatedProducts as product, index (product.id)}
              <div class="grid-item-wrap" style="--item-index: {index}">
                <ProductCard {product} {viewMode} on:select={openQuickView} />
              </div>
            {/each}
          </div>
        {/key}

        <!-- Pagination Controls Matching Mockup (< 1 2 3 ... >) -->
        {#if totalPages > 1}
          <nav class="pagination-bar" aria-label="Navigasi Halaman Produk">
            <button
              class="page-btn arrow-btn"
              disabled={currentPage === 1}
              on:click={() => goToPage(currentPage - 1)}
              aria-label="Halaman sebelumnya"
            >
              <iconify-icon icon="lucide:chevron-left" aria-hidden="true"
              ></iconify-icon>
            </button>

            {#each Array(totalPages) as _, i}
              <button
                class="page-btn {currentPage === i + 1 ? 'active' : ''}"
                on:click={() => goToPage(i + 1)}
                aria-label="Halaman {i + 1}"
                aria-current={currentPage === i + 1 ? "page" : undefined}
              >
                <span>{i + 1}</span>
              </button>
            {/each}

            <button
              class="page-btn arrow-btn"
              disabled={currentPage === totalPages}
              on:click={() => goToPage(currentPage + 1)}
              aria-label="Halaman selanjutnya"
            >
              <iconify-icon icon="lucide:chevron-right" aria-hidden="true"
              ></iconify-icon>
            </button>
          </nav>
        {/if}
      {:else}
        <div class="empty-results-card">
          <div class="empty-icon-wrap" aria-hidden="true">
            <iconify-icon icon="lucide:croissant"></iconify-icon>
          </div>
          <h3 class="empty-title">Menu yang Anda Cari Belum Ditemukan</h3>
          <p class="empty-desc">
            Coba gunakan kata kunci lain seperti <em>roti</em>, <em>donat</em>,
            <em>pizza</em>, atau reset filter untuk melihat seluruh 20 pilihan
            menu kami.
          </p>
          <button class="btn-empty-reset" on:click={resetFilters}>
            <iconify-icon icon="lucide:rotate-cw" aria-hidden="true"
            ></iconify-icon>
            <span>Tampilkan Semua Menu</span>
          </button>
        </div>
      {/if}
    </div>
  </div>

  <!-- =========================================================================
       QUICK-VIEW LUXURY MODAL / BOTTOM SHEET (SUPER WAWW TOUCH!)
       ========================================================================= -->
  {#if activeQuickViewProduct}
    <!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
      class="quick-view-backdrop"
      on:click={closeQuickView}
      role="presentation"
    >
      <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
      <div
        class="quick-view-sheet"
        on:click|stopPropagation
        role="dialog"
        aria-modal="true"
        aria-labelledby="qv-dish-title"
        tabindex="-1"
      >
        <button
          type="button"
          class="sheet-close-btn"
          on:click={closeQuickView}
          aria-label="Tutup pratinjau menu"
        >
          <iconify-icon icon="lucide:x" aria-hidden="true"></iconify-icon>
        </button>

        <div class="sheet-grid">
          <!-- Media Showcase -->
          <div class="sheet-media-box">
            <img
              src={activeQuickViewProduct.image}
              alt={activeQuickViewProduct.name}
              class="sheet-img"
              on:error={(e) => {
                e.currentTarget.src = "/img/roti1.jpg";
              }}
            />
            {#if activeQuickViewProduct.badge}
              <span class="sheet-badge">★ {activeQuickViewProduct.badge}</span>
            {/if}
            <div class="sheet-fresh-tag">
              <iconify-icon icon="lucide:flame" aria-hidden="true"
              ></iconify-icon>
              <span>Fresh Pagi Ini</span>
            </div>
          </div>

          <!-- Content Details -->
          <div class="sheet-details">
            <div class="sheet-cat-row">
              <span class="sheet-cat-chip"
                >{activeQuickViewProduct.category}</span
              >
              <span class="sheet-rating-tag">
                <iconify-icon
                  icon="solar:star-bold"
                  class="text-amber"
                  aria-hidden="true"
                ></iconify-icon>
                <span>4.9 (50+ Ulasan Puas)</span>
              </span>
            </div>

            <h2 id="qv-dish-title" class="sheet-title">
              {activeQuickViewProduct.name}
            </h2>

            <p class="sheet-description">
              {activeQuickViewProduct.description ||
                "Dibuat dari bahan-bahan bermutu tinggi dengan resep otentik keluarga sejak 2017. Dipanggang segar setiap hari tanpa bahan pengawet buatan untuk menjaga kelembutan tekstur dan rasa gurih yang istimewa."}
            </p>

            <div class="sheet-assurance-chips">
              <span class="sheet-chip">✓ 100% Halal</span>
              <span class="sheet-chip">✓ Tanpa Pengawet</span>
              <span class="sheet-chip">✓ Kemasan Rapi & Higienis</span>
            </div>

            <div class="sheet-footer-action">
              <div class="sheet-price-col">
                <span class="sheet-price-lbl">Harga Menu</span>
                <span class="sheet-price-val">
                  {typeof activeQuickViewProduct.price === "number"
                    ? "Rp " +
                      activeQuickViewProduct.price.toLocaleString("id-ID")
                    : activeQuickViewProduct.price}
                </span>
              </div>

              <button
                type="button"
                class="btn-sheet-order"
                on:click={() => {
                  cart.addItem(activeQuickViewProduct);
                  closeQuickView();
                }}
              >
                <iconify-icon icon="lucide:shopping-bag" aria-hidden="true"
                ></iconify-icon>
                <span>+ Pesan Menu Ini</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  {/if}
</div>

<style>
  .products-page {
    background: #fcfaf6;
    color: #24140c;
    padding-bottom: 2rem;
    min-height: 80vh;
    overflow-x: hidden;
  }

  .luxury-container {
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1.5rem;
    box-sizing: border-box;
  }

  /* ==========================================================================
     PAGE HEADER: ARTISANAL EDITORIAL COMPACT HEADER
     ========================================================================== */
  .products-compact-header {
    padding: 1.85rem 0 1.35rem;
    background: linear-gradient(180deg, #fffaf5 0%, #fdf5ea 70%, #fcfaf6 100%);
    border-bottom: 1px solid rgba(212, 163, 115, 0.22);
    margin-bottom: 1.5rem;
    position: relative;
    overflow: hidden;
    text-align: center;
  }

  .products-compact-header::before {
    content: "";
    position: absolute;
    top: -40%;
    right: 15%;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      rgba(234, 88, 12, 0.06) 0%,
      transparent 70%
    );
    pointer-events: none;
  }

  .header-compact-inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    z-index: 1;
  }

  .header-editorial-pill {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.32rem 0.9rem;
    border-radius: 9999px;
    background: rgba(200, 122, 62, 0.09);
    border: 1px solid rgba(212, 163, 115, 0.35);
    color: #ae6228;
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.07em;
    margin-bottom: 0.75rem;
  }

  .sparkle-gold {
    color: #ea580c;
    font-size: 0.85rem;
  }

  .compact-header-title {
    font-family: var(--font-serif, "Playfair Display", Georgia, serif);
    font-size: clamp(1.8rem, 2.7vw, 2.35rem);
    line-height: 1.2;
    color: #24140c;
    margin: 0 0 0.5rem 0;
    letter-spacing: -0.01em;
  }

  .compact-header-desc {
    font-size: 0.92rem;
    line-height: 1.58;
    color: #6e5c51;
    margin: 0 0 0.95rem 0;
    max-width: 580px;
  }

  .compact-trust-row {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 0.55rem;
  }

  .trust-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    background: #ffffff;
    border: 1px solid rgba(212, 163, 115, 0.25);
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    font-size: 0.74rem;
    font-weight: 600;
    color: #4b3629;
    box-shadow: 0 2px 6px rgba(42, 23, 14, 0.03);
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

  /* ==========================================================================
     CONTROL PANEL (STREAMLINED 2-TIER LUXURY BAR ON DESKTOP)
     100% Fluid Box Model & Clean Visual Balance
     ========================================================================== */
  .control-panel {
    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(16px);
    border: 1px solid rgba(212, 163, 115, 0.24);
    border-radius: 20px;
    padding: 1.15rem 1.6rem 1.15rem;
    margin-bottom: 2rem;
    box-shadow: 0 8px 30px rgba(42, 23, 14, 0.04);
    box-sizing: border-box;
    width: 100%;
    max-width: 100%;
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .control-panel.sort-open {
    position: relative;
    z-index: 20;
  }

  /* TIER 1: CATEGORY NAVIGATION BAR (CENTERED LUXURY TABS ON DESKTOP) */
  .category-pills-bar {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    padding-top: 1rem;
    margin-top: 0.25rem;
    border-top: 1px solid rgba(212, 163, 115, 0.18);
    width: 100%;
    box-sizing: border-box;
  }

  .category-pill-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.48rem 1.25rem;
    border-radius: 9999px;
    background: #faf6f0;
    border: 1.5px solid rgba(212, 163, 115, 0.22);
    color: #3d2518;
    font-size: 0.88rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    box-sizing: border-box;
  }

  .category-pill-btn:hover {
    background: #f2e9dc;
    border-color: #c87a3e;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(42, 23, 14, 0.07);
  }

  .category-pill-btn:active {
    transform: scale(0.96);
  }

  .category-pill-btn.active {
    background: linear-gradient(135deg, #c87a3e 0%, #ae6228 100%);
    border-color: #ae6228;
    color: #ffffff;
    box-shadow: 0 4px 14px rgba(200, 122, 62, 0.3);
    animation: popBounce 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .cat-icon {
    font-size: 1rem;
    transition: transform 0.2s ease;
  }

  .category-pill-btn:hover .cat-icon {
    transform: scale(1.1);
  }

  .cat-count {
    font-size: 0.72rem;
    font-weight: 800;
    padding: 0.12rem 0.48rem;
    border-radius: 9999px;
    background: rgba(42, 23, 14, 0.08);
    color: #6e5c51;
    margin-left: 0.1rem;
    transition: all 0.2s ease;
  }

  .category-pill-btn.active .cat-count {
    background: rgba(255, 255, 255, 0.28);
    color: #ffffff;
  }

  /* TIER 2: SEARCH INPUT & UTILITY CONTROLS BAR */
  .search-sort-bar {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1.25rem;
    width: 100%;
    max-width: 100%;
    min-width: 0;
    box-sizing: border-box;
  }

  .search-and-meta-group {
    display: flex;
    align-items: center;
    gap: 1.15rem;
    flex: 1;
    min-width: 0;
  }

  .search-input-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    flex: 1;
    width: 100%;
    max-width: 100%;
    min-width: 240px;
    box-sizing: border-box;
  }

  .search-icon {
    position: absolute;
    left: 1rem;
    color: #a49184;
    font-size: 1rem;
    pointer-events: none;
  }

  .search-input {
    width: 100%;
    max-width: 100%;
    min-width: 0;
    height: 44px;
    padding: 0 2.2rem 0 2.6rem;
    border-radius: 9999px;
    background: #faf6f0;
    border: 1.5px solid rgba(212, 163, 115, 0.22);
    color: #24140c;
    font-size: 0.88rem;
    font-family: var(--font-sans, "Plus Jakarta Sans", sans-serif);
    transition: all 0.25s ease;
    box-sizing: border-box;
  }

  .search-input:focus {
    outline: none;
    border-color: #c87a3e;
    background: #ffffff;
    box-shadow: 0 0 0 3px rgba(200, 122, 62, 0.16);
  }

  .clear-btn {
    position: absolute;
    right: 0.85rem;
    background: transparent;
    border: none;
    color: #a49184;
    cursor: pointer;
    font-size: 1.05rem;
    display: flex;
    align-items: center;
    transition: color 0.2s ease;
  }

  .clear-btn:hover {
    color: #24140c;
  }

  .btn-clear-inline {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    background: #fdf5ea;
    border: 1px solid rgba(200, 122, 62, 0.3);
    color: #c87a3e;
    font-size: 0.74rem;
    font-weight: 700;
    padding: 0.22rem 0.65rem;
    border-radius: 9999px;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .btn-clear-inline:hover {
    background: #c87a3e;
    color: #ffffff;
  }

  /* Controls Action Cluster (Custom Luxury Sort + Compact View Switcher) */
  .controls-action-cluster {
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    box-sizing: border-box;
    min-width: 0;
    flex-shrink: 0;
  }

  /* CUSTOM LUXURY SORT DROPDOWN CONTAINER */
  .custom-sort-container {
    position: relative;
    display: flex;
    flex-direction: column;
    width: 290px;
    min-width: 0;
    box-sizing: border-box;
  }

  .custom-sort-container.is-open {
    z-index: 101;
  }

  .custom-sort-btn {
    height: 44px;
    padding: 0 1.15rem;
    border-radius: 9999px;
    background: #faf6f0;
    border: 1.5px solid rgba(212, 163, 115, 0.25);
    color: #24140c;
    font-family: var(--font-sans, "Plus Jakarta Sans", sans-serif);
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    justify-content: space-between;
    width: 100%;
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: 0 2px 6px rgba(42, 23, 14, 0.03);
    white-space: nowrap;
    box-sizing: border-box;
    min-width: 0;
  }

  .custom-sort-btn:hover {
    background: #ffffff;
    border-color: #c87a3e;
    box-shadow: 0 4px 12px rgba(200, 122, 62, 0.12);
  }

  .custom-sort-btn.active {
    background: #ffffff;
    border-color: #c87a3e;
    box-shadow: 0 0 0 3px rgba(200, 122, 62, 0.16);
  }

  .sort-prefix-icon {
    font-size: 1.1rem;
    color: #c87a3e;
    flex-shrink: 0;
  }

  .sort-btn-text {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    font-size: 0.86rem;
    min-width: 0;
  }

  .sort-prefix-lbl {
    color: #7d6b60;
    font-weight: 600;
    white-space: nowrap;
  }

  .sort-value-lbl {
    color: #24140c;
    font-weight: 800;
    white-space: nowrap;
  }

  .sort-chevron-icon {
    font-size: 0.95rem;
    color: #8c7a6e;
    transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    flex-shrink: 0;
  }

  .sort-chevron-icon.rotate {
    transform: rotate(180deg);
    color: #c87a3e;
  }

  /* LUXURY SORT POPOVER */
  .sort-dropdown-popover {
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    width: 330px;
    max-width: calc(100vw - 2rem);
    background: rgba(255, 255, 255, 0.98);
    backdrop-filter: blur(16px);
    border: 1px solid rgba(212, 163, 115, 0.35);
    border-radius: 18px;
    box-shadow: 0 16px 40px rgba(42, 23, 14, 0.14);
    padding: 0.6rem;
    z-index: 100;
    animation: sortPopoverEnter 0.22s cubic-bezier(0.16, 1, 0.3, 1) both;
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
    box-sizing: border-box;
  }

  @keyframes sortPopoverEnter {
    0% {
      opacity: 0;
      transform: translateY(-8px) scale(0.96);
    }
    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .sort-popover-title {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.5rem 0.75rem 0.4rem;
    font-size: 0.72rem;
    font-weight: 800;
    color: #9b897d;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    border-bottom: 1px solid rgba(212, 163, 115, 0.18);
    margin-bottom: 0.2rem;
  }

  .sort-option-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 0.6rem 0.75rem;
    border-radius: 12px;
    background: transparent;
    border: none;
    cursor: pointer;
    text-align: left;
    transition: all 0.18s cubic-bezier(0.16, 1, 0.3, 1);
    box-sizing: border-box;
  }

  .sort-option-item:hover {
    background: #faf4ec;
  }

  .sort-option-item.selected {
    background: linear-gradient(135deg, #c87a3e 0%, #ae6228 100%);
    color: #ffffff;
    box-shadow: 0 4px 12px rgba(200, 122, 62, 0.25);
  }

  .opt-left {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    min-width: 0;
  }

  .opt-icon-circle {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: #f6f0e6;
    color: #c87a3e;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
    flex-shrink: 0;
    transition: all 0.18s ease;
  }

  .sort-option-item.selected .opt-icon-circle {
    background: rgba(255, 255, 255, 0.25);
    color: #ffffff;
  }

  .opt-text-col {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .opt-label {
    font-size: 0.88rem;
    font-weight: 700;
    color: #24140c;
  }

  .sort-option-item.selected .opt-label {
    color: #ffffff;
  }

  .opt-desc {
    font-size: 0.72rem;
    color: #8c7a6e;
    font-weight: 500;
  }

  .sort-option-item.selected .opt-desc {
    color: rgba(255, 255, 255, 0.85);
  }

  .opt-check-badge {
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #ffffff;
    color: #c87a3e;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8rem;
    flex-shrink: 0;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
  }

  /* COMPACT SEGMENTED VIEW TOGGLE (GRID VS LIST) */
  .compact-view-toggle {
    display: inline-flex;
    align-items: center;
    background: #faf6f0;
    border: 1.5px solid rgba(212, 163, 115, 0.3);
    border-radius: 12px;
    padding: 3px;
    gap: 2px;
    height: 48px;
    box-sizing: border-box;
    flex-shrink: 0;
  }

  .view-pill-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    height: 100%;
    padding: 0 0.85rem;
    border-radius: 9px;
    border: none;
    background: transparent;
    color: #7d6b60;
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .view-pill-btn:hover {
    color: #24140c;
  }

  .view-pill-btn.active {
    background: #ffffff;
    color: #c87a3e;
    box-shadow: 0 2px 8px rgba(42, 23, 14, 0.08);
  }

  .view-pill-text {
    display: inline-block;
  }

  /* Mobile-only results meta (hidden on desktop) */
  .mobile-results-meta {
    display: none;
  }

  /* ==========================================================================
     PRODUCTS GRID & PAGINATION WITH JAW-DROPPING CASCADING ANIMATIONS
     ========================================================================== */
  .products-grid {
    display: grid;
    gap: 1.4rem;
    margin-bottom: 1.5rem;
  }

  .products-grid.mode-grid {
    grid-template-columns: repeat(4, 1fr);
  }

  .products-grid.mode-list {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.15rem;
  }

  /* Staggered Cascade Entrance Wrapper */
  .grid-item-wrap {
    animation: cardCascadeIn 0.38s cubic-bezier(0.16, 1, 0.3, 1) both;
    animation-delay: calc(var(--item-index, 0) * 35ms);
    height: 100%;
    min-width: 0;
  }

  @keyframes cardCascadeIn {
    0% {
      opacity: 0;
      transform: translateY(22px) scale(0.96);
    }
    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  /* Quick-View Modal / Bottom Sheet */
  .quick-view-backdrop {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(24, 13, 8, 0.65);
    backdrop-filter: blur(8px);
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1.5rem;
    box-sizing: border-box;
    animation: fadeIn 0.25s ease;
  }

  .quick-view-sheet {
    position: relative;
    background: #ffffff;
    border-radius: 24px;
    max-width: 680px;
    width: 100%;
    padding: 1.75rem;
    box-shadow: 0 24px 64px rgba(24, 13, 8, 0.25);
    border: 1px solid rgba(212, 163, 115, 0.35);
    animation: sheetSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    box-sizing: border-box;
    max-height: 90vh;
    overflow-y: auto;
  }

  .sheet-close-btn {
    position: absolute;
    top: 1.2rem;
    right: 1.2rem;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: #f6f1e8;
    border: none;
    color: #24140c;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
    z-index: 5;
    transition: all 0.2s ease;
  }

  .sheet-close-btn:hover {
    background: #eedfd0;
    transform: rotate(90deg);
  }

  .sheet-grid {
    display: grid;
    grid-template-columns: 240px 1fr;
    gap: 1.5rem;
    align-items: start;
  }

  .sheet-media-box {
    position: relative;
    width: 100%;
    aspect-ratio: 1 / 1;
    border-radius: 18px;
    overflow: hidden;
    background: #faf6f0;
  }

  .sheet-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .sheet-badge {
    position: absolute;
    top: 10px;
    left: 10px;
    background: linear-gradient(135deg, #ea580c 0%, #c87a3e 100%);
    color: #ffffff;
    font-size: 0.72rem;
    font-weight: 800;
    padding: 0.22rem 0.65rem;
    border-radius: 8px;
    text-transform: uppercase;
  }

  .sheet-fresh-tag {
    position: absolute;
    bottom: 10px;
    left: 10px;
    background: rgba(36, 20, 12, 0.85);
    color: #fcfaf6;
    font-size: 0.7rem;
    font-weight: 700;
    padding: 0.2rem 0.55rem;
    border-radius: 6px;
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
  }

  .sheet-details {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
  }

  .sheet-cat-row {
    display: flex;
    align-items: center;
    gap: 0.65rem;
  }

  .sheet-cat-chip {
    font-size: 0.75rem;
    font-weight: 800;
    color: #c87a3e;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }

  .sheet-rating-tag {
    font-size: 0.78rem;
    font-weight: 700;
    color: #5c4a3e;
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }

  .sheet-title {
    font-family: var(--font-serif, "Playfair Display", Georgia, serif);
    font-size: 1.45rem;
    font-weight: 700;
    color: #24140c;
    margin: 0;
    line-height: 1.25;
  }

  .sheet-description {
    font-size: 0.88rem;
    line-height: 1.55;
    color: #6e5c51;
    margin: 0;
  }

  .sheet-assurance-chips {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin: 0.4rem 0;
  }

  .sheet-chip {
    font-size: 0.72rem;
    font-weight: 700;
    padding: 0.25rem 0.65rem;
    border-radius: 9999px;
    background: #f8f3ea;
    color: #8c603b;
    border: 1px solid rgba(212, 163, 115, 0.25);
  }

  .sheet-footer-action {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-top: 0.75rem;
    padding-top: 1rem;
    border-top: 1px solid rgba(232, 223, 209, 0.65);
  }

  .sheet-price-col {
    display: flex;
    flex-direction: column;
  }

  .sheet-price-lbl {
    font-size: 0.72rem;
    font-weight: 700;
    color: #9b897d;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .sheet-price-val {
    font-size: 1.35rem;
    font-weight: 800;
    color: #c87a3e;
    line-height: 1.1;
  }

  .btn-sheet-order {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.45rem;
    border-radius: 9999px;
    background: linear-gradient(135deg, #c87a3e 0%, #ae6228 100%);
    color: #ffffff;
    font-size: 0.92rem;
    font-weight: 700;
    border: none;
    cursor: pointer;
    box-shadow: 0 4px 14px rgba(200, 122, 62, 0.35);
    transition: all 0.2s ease;
  }

  .btn-sheet-order:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(174, 98, 40, 0.45);
  }

  @keyframes sheetSlideUp {
    0% {
      opacity: 0;
      transform: translateY(24px) scale(0.97);
    }
    100% {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .pagination-bar {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    margin-top: 2.5rem;
  }

  .page-btn {
    width: 40px;
    height: 40px;
    border-radius: 10px;
    background: #ffffff;
    border: 1px solid rgba(212, 163, 115, 0.3);
    color: #24140c;
    font-size: 0.92rem;
    font-weight: 700;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
    box-shadow: 0 2px 6px rgba(42, 23, 14, 0.04);
  }

  .page-btn:hover:not(:disabled) {
    background: #f6f1e8;
    border-color: #c87a3e;
    color: #c87a3e;
    transform: translateY(-1px);
  }

  .page-btn.active {
    background: linear-gradient(135deg, #c87a3e 0%, #ae6228 100%);
    border-color: #ae6228;
    color: #ffffff;
    box-shadow: 0 4px 12px rgba(200, 122, 62, 0.28);
  }

  .page-btn:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  /* Empty State */
  .empty-results-card {
    text-align: center;
    padding: 4.5rem 2rem;
    background: #ffffff;
    border: 1px solid rgba(212, 163, 115, 0.3);
    border-radius: 22px;
    max-width: 540px;
    margin: 2rem auto;
    box-shadow: 0 8px 24px rgba(42, 23, 14, 0.05);
  }

  .empty-icon-wrap {
    width: 68px;
    height: 68px;
    border-radius: 50%;
    background: #fdf5ea;
    border: 1px solid rgba(212, 163, 115, 0.35);
    color: #c87a3e;
    font-size: 1.85rem;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
  }

  .empty-title {
    font-family: var(--font-serif, "Playfair Display", Georgia, serif);
    font-size: 1.55rem;
    color: #24140c;
    margin: 0 0 0.75rem 0;
  }

  .empty-desc {
    font-size: 0.95rem;
    line-height: 1.65;
    color: #6e5c51;
    margin: 0 0 1.75rem 0;
  }

  .btn-empty-reset {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.8rem 1.6rem;
    background: linear-gradient(135deg, #c87a3e 0%, #ae6228 100%);
    color: #ffffff;
    border-radius: 9999px;
    border: none;
    font-size: 0.9rem;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 4px 14px rgba(200, 122, 62, 0.28);
    transition: all 0.2s ease;
  }

  .btn-empty-reset:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(174, 98, 40, 0.38);
  }

  /* ==========================================================================
     RESPONSIVE BREAKPOINTS (DESKTOP, TABLET, MOBILE)
     ========================================================================== */
  @media (max-width: 1100px) {
    .products-grid.mode-grid {
      grid-template-columns: repeat(3, 1fr);
      gap: 1.25rem;
    }
  }

  @media (max-width: 820px) {
    .control-panel {
      padding: 1.15rem;
    }

    .category-pills-bar {
      order: 2;
      justify-content: flex-start;
      flex-wrap: nowrap;
      overflow-x: auto;
      padding-bottom: 0.65rem;
      margin-bottom: 0.5rem;
      border-bottom: none;
      padding-right: 1.5rem;
      gap: 0.5rem;
      scrollbar-width: none;
      -webkit-overflow-scrolling: touch;
    }

    .category-pills-bar::-webkit-scrollbar {
      display: none;
    }

    .category-pill-btn {
      flex-shrink: 0;
    }

    .search-sort-bar {
      order: 1;
      flex-direction: column;
      align-items: stretch;
      gap: 0.75rem;
      width: 100%;
      margin-bottom: 0.75rem;
    }

    .search-and-meta-group {
      max-width: 100%;
      width: 100%;
    }

    .search-input-wrapper {
      width: 100%;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
    }

    .controls-action-cluster {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: start;
      width: 100%;
      max-width: 100%;
      gap: 0.6rem;
    }

    .custom-sort-container {
      flex: 1;
      width: auto;
      min-width: 0;
      display: flex;
      flex-direction: column;
    }

    .sort-dropdown-popover {
      position: static;
      width: 100%;
      max-width: 100%;
      margin-top: 0.4rem;
    }

    .custom-sort-btn {
      width: 100%;
      justify-content: space-between;
      padding: 0 0.85rem;
      font-size: 0.85rem;
    }

    .mobile-results-meta {
      order: 3;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 0.65rem;
      font-size: 0.82rem;
      color: #6e5c51;
      border-top: 1px solid rgba(232, 223, 209, 0.6);
      width: 100%;
      box-sizing: border-box;
    }

    .mobile-results-meta .results-text {
      color: #6e5c51;
      font-weight: 600;
    }

    .mobile-results-meta .badge-cat {
      font-weight: 800;
      color: #c87a3e;
    }

    .btn-clear-filters {
      background: transparent;
      border: none;
      color: #c87a3e;
      font-size: 0.82rem;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      transition: color 0.2s ease;
    }

    .btn-clear-filters:hover {
      color: #ae6228;
      text-decoration: underline;
    }

    .products-grid.mode-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
    }
  }

  @media (max-width: 640px) {
    .luxury-container {
      padding: 0 0.85rem;
    }

    .products-compact-header {
      padding: 1.5rem 0 1.15rem;
      margin-bottom: 1.15rem;
    }

    .header-editorial-pill {
      font-size: 0.65rem;
      padding: 0.28rem 0.75rem;
      margin-bottom: 0.5rem;
    }

    .compact-header-title {
      font-size: 1.55rem;
      margin-bottom: 0.45rem;
    }

    .compact-header-desc {
      font-size: 0.82rem;
      line-height: 1.5;
      margin-bottom: 0.85rem;
    }

    .compact-trust-row {
      display: none; /* Keep mobile view ultra clean and compact */
    }

    .control-panel {
      padding: 0.8rem;
      border-radius: 16px;
      margin-bottom: 1.25rem;
    }

    .search-sort-bar {
      gap: 0.55rem;
      margin-bottom: 0.65rem;
    }

    .search-input {
      height: 42px;
      font-size: 0.84rem;
      padding: 0 2.2rem 0 2.6rem;
    }

    .search-icon {
      left: 0.85rem;
      font-size: 0.95rem;
    }

    .controls-action-cluster {
      gap: 0.45rem;
      width: 100%;
    }

    .custom-sort-container {
      flex: 1;
      min-width: 0;
    }

    .custom-sort-btn {
      height: 40px;
      padding: 0 0.65rem;
      font-size: 0.78rem;
      gap: 0.35rem;
    }

    .sort-prefix-icon {
      font-size: 1rem;
    }

    .sort-prefix-lbl {
      display: none; /* Hide 'Urutkan:' on mobile to guarantee zero overflow */
    }

    .sort-value-lbl {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 0.8rem;
    }

    .compact-view-toggle {
      height: 40px;
      padding: 2px;
    }

    /* In mobile under 640px, show sleek intuitive icon-only buttons [ ⊞ ] [ ☰ ] */
    .view-pill-text {
      display: none;
    }

    .view-pill-btn {
      padding: 0 0.65rem;
      font-size: 0.85rem;
    }

    .sort-dropdown-popover {
      left: auto;
      right: auto;
      width: 100%;
      max-width: 100%;
    }

    .category-pills-bar {
      position: sticky;
      top: 60px;
      z-index: 10;
      background: rgba(252, 250, 246, 0.94);
      backdrop-filter: blur(12px);
      padding: 0.4rem 0.25rem 0.45rem;
      border-radius: 12px;
      margin-bottom: 0.35rem;
      border-bottom: none;
      gap: 0.4rem;
      padding-right: 1.5rem;
    }

    .category-pill-btn {
      padding: 0.4rem 0.8rem;
      font-size: 0.78rem;
    }

    .cat-icon {
      font-size: 0.85rem;
    }

    .cat-count {
      font-size: 0.66rem;
      padding: 0.08rem 0.36rem;
    }

    .mobile-results-meta {
      padding-top: 0.65rem;
      font-size: 0.78rem;
      flex-direction: column;
      align-items: flex-start;
      gap: 0.35rem;
    }

    /* Grid & List Modes on Mobile */
    .products-grid.mode-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.65rem;
      margin-bottom: 1.25rem;
    }

    .products-grid.mode-list {
      grid-template-columns: 1fr;
      gap: 0.75rem;
      margin-bottom: 1.25rem;
    }

    /* Quick-View Sheet as Native Mobile Bottom Sheet */
    .quick-view-backdrop {
      padding: 0;
      align-items: flex-end;
    }

    .quick-view-sheet {
      border-radius: 24px 24px 0 0;
      max-height: 85vh;
      padding: 1.35rem 1.15rem 1.25rem;
      animation: sheetSlideUpMobile 0.28s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .sheet-grid {
      grid-template-columns: 1fr;
      gap: 0.9rem;
    }

    .sheet-media-box {
      aspect-ratio: 16 / 10;
      max-height: 190px;
    }

    @keyframes sheetSlideUpMobile {
      0% {
        transform: translateY(100%);
      }
      100% {
        transform: translateY(0);
      }
    }
  }
</style>

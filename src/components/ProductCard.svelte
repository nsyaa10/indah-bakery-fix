<script>
  import { createEventDispatcher } from "svelte";
  import { cart } from "../stores/cart.js";
  import { favorites } from "../stores/favorites.js";

  export let product;
  export let viewMode = "grid";

  const dispatch = createEventDispatcher();

  let isAdded = false;
  let isJustSelected = false;
  let selectAnimTimer = null;
  $: isFavorite = $favorites.includes(product.id);
  $: cartItem = $cart.find((c) => c.id === product.id);
  $: cartQty = cartItem ? cartItem.quantity : 0;

  function triggerSelectAnimation() {
    if (typeof window !== "undefined") {
      isJustSelected = false;
      if (selectAnimTimer) clearTimeout(selectAnimTimer);
      requestAnimationFrame(() => {
        isJustSelected = true;
        selectAnimTimer = setTimeout(() => {
          isJustSelected = false;
        }, 650);
      });
    }
  }

  function handleAddToCart(e) {
    e.stopPropagation();
    cart.addItem(product);
    isAdded = true;
    triggerSelectAnimation();
    setTimeout(() => {
      isAdded = false;
    }, 1200);
  }

  function handleIncrease(e) {
    e.stopPropagation();
    cart.addItem(product);
    triggerSelectAnimation();
  }

  function handleDecrease(e) {
    e.stopPropagation();
    if (cartQty <= 1) {
      cart.removeItem(product.id);
    } else {
      cart.updateQuantity(product.id, cartQty - 1);
    }
  }

  function toggleFavorite(e) {
    e.stopPropagation();
    favorites.toggle(product.id);
  }

  function handleCardClick() {
    dispatch("select", product);
  }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<article
  class="luxury-product-card card-hover-lift {viewMode === 'list'
    ? 'mode-list'
    : ''} {cartQty > 0 ? 'is-selected' : ''} {isJustSelected
    ? 'anim-selecting'
    : ''}"
  data-category={product.category}
  on:click={handleCardClick}
>
  <!-- Card Media Inset Pod -->
  <div class="media-container">
    <img
      src={product.image}
      alt={product.name}
      class="product-img"
      loading="lazy"
      on:error={(e) => {
        e.currentTarget.src = "/img/roti1.jpg";
      }}
    />

    <!-- Ambient Vignette for Depth -->
    <div class="media-gradient-overlay" aria-hidden="true"></div>

    <!-- Favorite Heart Button (Top Right) -->
    <button
      type="button"
      class="btn-favorite {isFavorite ? 'favorited' : ''}"
      on:click={toggleFavorite}
      aria-pressed={isFavorite}
      aria-label="Simpan {product.name} ke favorit"
      title={isFavorite ? "Hapus dari favorit" : "Tambah ke favorit"}
    >
      <iconify-icon
        icon={isFavorite ? "solar:heart-bold" : "solar:heart-linear"}
        aria-hidden="true"
      ></iconify-icon>
    </button>

    <!-- Badges if applicable (Top Left) -->
    {#if product.badge}
      <span class="badge {product.badge.toLowerCase()}">
        ★ {product.badge}
      </span>
    {/if}

    <!-- Discreet Rating Tag (Bottom Left of Media) -->
    <div class="media-rating-tag" aria-label="Rating 4.9 dari 5 bintang">
      <iconify-icon icon="solar:star-bold" class="star-icon" aria-hidden="true"
      ></iconify-icon>
      <span>4.9</span>
    </div>

    <!-- Selected Active Badge (Bottom Right of Media) -->
    {#if cartQty > 0}
      <div class="media-selected-badge" aria-label="Menu ini sudah dipilih: {cartQty} item">
        <iconify-icon icon="solar:check-circle-bold" class="check-icon" aria-hidden="true"></iconify-icon>
        <span>{cartQty} Terpilih</span>
      </div>
    {/if}
  </div>

  <!-- Card Body -->
  <div class="card-body">
    <div class="card-info-group">
      <div class="category-meta-row">
        <span class="product-category-chip">{product.category}</span>
        <span class="fresh-dot" aria-hidden="true"></span>
        <span class="fresh-text">Fresh Oven</span>
      </div>

      <h3 class="product-name" title={product.name}>{product.name}</h3>

      <div class="card-pricing-row">
        <div class="price-container">
          <span class="price-currency">Rp</span>
          <span class="price-tag">
            {typeof product.price === "number"
              ? product.price.toLocaleString("id-ID")
              : product.price}
          </span>
        </div>

        <!-- Interactive Stepper or Add Button -->
        {#if cartQty > 0}
          <div
            class="interactive-stepper"
            role="group"
            aria-label="Jumlah pesanan"
            on:click|stopPropagation
          >
            <button
              type="button"
              class="stepper-action-btn minus"
              on:click={handleDecrease}
              aria-label="Kurangi 1"
            >
              <iconify-icon icon="lucide:minus" aria-hidden="true"
              ></iconify-icon>
            </button>
            <span class="stepper-count" aria-live="polite">{cartQty}</span>
            <button
              type="button"
              class="stepper-action-btn plus"
              on:click={handleIncrease}
              aria-label="Tambah 1"
            >
              <iconify-icon icon="lucide:plus" aria-hidden="true"
              ></iconify-icon>
            </button>
          </div>
        {:else}
          <button
            type="button"
            class="btn-circle-add {isAdded ? 'added' : ''}"
            on:click={handleAddToCart}
            aria-label="Tambahkan {product.name} ke keranjang"
            title={isAdded ? "Berhasil ditambahkan" : "Tambah ke keranjang"}
          >
            {#if isAdded}
              <iconify-icon icon="lucide:check" aria-hidden="true"
              ></iconify-icon>
            {:else}
              <iconify-icon icon="lucide:plus" aria-hidden="true"
              ></iconify-icon>
            {/if}
          </button>
        {/if}
      </div>
    </div>
  </div>
</article>

<style>
  /* ==========================================================================
     LUXURY MODERN BOUTIQUE PRODUCT CARD
     ========================================================================== */
  .luxury-product-card {
    background: #ffffff;
    border: 1px solid rgba(212, 163, 115, 0.25);
    border-radius: 20px;
    padding: 0.65rem;
    display: flex;
    flex-direction: column;
    height: 100%;
    cursor: pointer;
    box-sizing: border-box;
    transition:
      transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
      box-shadow 0.4s cubic-bezier(0.22, 1, 0.36, 1),
      border-color 0.3s ease,
      background 0.3s ease;
    box-shadow: 0 4px 18px rgba(42, 23, 14, 0.05);
    position: relative;
    will-change: transform, box-shadow;
  }

  .luxury-product-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 16px 36px rgba(42, 23, 14, 0.1);
    border-color: #d4a373;
  }

  /* ==========================================================================
     SELECTED / ACTIVE IN CART STATE ("tetap proporsional, rapi tanpa membesar")
     ========================================================================== */
  .luxury-product-card.is-selected {
    transform: none;
    border: 1.5px solid #c87a3e;
    background: linear-gradient(180deg, #ffffff 0%, #fffbf6 100%);
    box-shadow:
      0 6px 20px rgba(200, 122, 62, 0.15),
      0 2px 8px rgba(42, 23, 14, 0.06);
    z-index: 2;
  }

  .luxury-product-card.is-selected:hover {
    transform: translateY(-5px);
    box-shadow:
      0 16px 36px rgba(200, 122, 62, 0.2),
      0 4px 14px rgba(42, 23, 14, 0.08);
    border-color: #b45309;
  }

  .luxury-product-card.is-selected .product-img {
    transform: none;
  }

  .luxury-product-card.is-selected:hover .product-img {
    transform: scale(1.05);
  }

  .luxury-product-card.is-selected .price-tag,
  .luxury-product-card.is-selected .price-currency {
    color: #b45309;
  }

  /* Selection Micro-Animation (Halus, hangat & bercahaya lembut tanpa membesar) */
  .luxury-product-card.anim-selecting {
    animation: softArtisanSelection 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  }

  @keyframes softArtisanSelection {
    0% {
      box-shadow: 0 4px 18px rgba(42, 23, 14, 0.05);
      border-color: #eaddd0;
    }
    40% {
      box-shadow:
        0 8px 24px rgba(200, 122, 62, 0.28),
        0 0 16px rgba(212, 163, 115, 0.35);
      border-color: #b45309;
    }
    100% {
      box-shadow:
        0 6px 20px rgba(200, 122, 62, 0.15),
        0 2px 8px rgba(42, 23, 14, 0.06);
      border-color: #c87a3e;
    }
  }

  /* Media Frame with Inset Rounded Pod (Golden Boutique Portrait Frame) */
  .media-container {
    position: relative;
    width: 100%;
    aspect-ratio: 4 / 4.8;
    background: radial-gradient(circle at center, #ffffff 40%, #f7f1e6 100%);
    border-radius: 16px;
    overflow: hidden;
  }

  .media-gradient-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0) 65%,
      rgba(36, 20, 12, 0.22) 100%
    );
    pointer-events: none;
    z-index: 1;
  }

  .product-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center 38%;
    display: block;
    transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .luxury-product-card:hover .product-img {
    transform: scale(1.08);
  }

  /* Badges (Top Left) */
  .badge {
    position: absolute;
    top: 8px;
    left: 8px;
    padding: 0.22rem 0.6rem;
    border-radius: 8px;
    font-size: 0.66rem;
    font-weight: 800;
    letter-spacing: 0.03em;
    z-index: 2;
    box-shadow: 0 3px 8px rgba(0, 0, 0, 0.18);
    text-transform: uppercase;
    animation: goldBadgeGleam 4s ease-in-out infinite;
  }

  .badge.terlaris {
    background: linear-gradient(135deg, #ea580c 0%, #c87a3e 100%);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.45);
  }

  .badge.spesial {
    background: linear-gradient(135deg, #24140c 0%, #3d2214 100%);
    color: #f6f1e8;
    border: 1px solid rgba(212, 163, 115, 0.45);
  }

  .badge.baru {
    background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
    color: #ffffff;
    border: 1px solid rgba(255, 255, 255, 0.45);
  }

  /* Favorite Button (Top Right) */
  .btn-favorite {
    position: absolute;
    top: 8px;
    right: 8px;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.94);
    backdrop-filter: blur(8px);
    border: 1px solid rgba(212, 163, 115, 0.35);
    color: #8c7a6e;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.92rem;
    cursor: pointer;
    z-index: 2;
    transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: 0 3px 8px rgba(42, 23, 14, 0.12);
  }

  .btn-favorite:hover {
    background: #ffffff;
    color: #ef4444;
    transform: scale(1.14);
    box-shadow: 0 4px 12px rgba(239, 68, 68, 0.25);
  }

  .btn-favorite:active {
    transform: scale(0.9);
  }

  .btn-favorite.favorited {
    background: #fff1f2;
    border-color: rgba(239, 68, 68, 0.45);
    color: #ef4444;
    box-shadow: 0 4px 14px rgba(239, 68, 68, 0.28);
  }

  .btn-favorite.favorited iconify-icon {
    animation: heartBeat 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  /* Discreet Rating Tag on Media */
  .media-rating-tag {
    position: absolute;
    bottom: 8px;
    left: 8px;
    background: rgba(36, 20, 12, 0.82);
    backdrop-filter: blur(6px);
    color: #ffffff;
    padding: 0.18rem 0.5rem;
    border-radius: 6px;
    font-size: 0.66rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    z-index: 2;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
  }

  .star-icon {
    color: #f59e0b;
    font-size: 0.72rem;
  }

  /* Selected Active Badge on Media (Bottom Right) */
  .media-selected-badge {
    position: absolute;
    bottom: 8px;
    right: 8px;
    background: linear-gradient(
      135deg,
      rgba(200, 122, 62, 0.95) 0%,
      rgba(174, 98, 40, 0.95) 100%
    );
    backdrop-filter: blur(8px);
    color: #ffffff;
    padding: 0.18rem 0.5rem;
    border-radius: 6px;
    font-size: 0.65rem;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    z-index: 2;
    box-shadow: 0 3px 10px rgba(200, 122, 62, 0.35);
    animation: badgeSlideIn 0.38s cubic-bezier(0.22, 1, 0.36, 1);
    letter-spacing: 0.02em;
  }

  .media-selected-badge .check-icon {
    font-size: 0.76rem;
    color: #ffffff;
  }

  @keyframes badgeSlideIn {
    0% {
      transform: translateY(6px) scale(0.82);
      opacity: 0;
    }
    100% {
      transform: translateY(0) scale(1);
      opacity: 1;
    }
  }

  /* Card Body */
  .card-body {
    padding: 0.7rem 0.35rem 0.15rem;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    background: transparent;
  }

  .card-info-group {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    flex: 1;
    min-width: 0;
  }

  .category-meta-row {
    display: flex;
    align-items: center;
    gap: 0.35rem;
  }

  .product-category-chip {
    font-size: 0.65rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #c87a3e;
  }

  .fresh-dot {
    width: 3px;
    height: 3px;
    border-radius: 50%;
    background: #d4a373;
  }

  .fresh-text {
    font-size: 0.65rem;
    color: #9b897d;
    font-weight: 500;
  }

  /* 2-line Title (No awkward truncation with ...) */
  .product-name {
    font-family: var(--font-sans, "Plus Jakarta Sans", sans-serif);
    font-size: 0.95rem;
    font-weight: 700;
    color: #24140c;
    line-height: 1.3;
    margin: 0;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    min-height: 2.6em;
  }

  /* Pricing Row with Clean Layout */
  .card-pricing-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.4rem;
    margin-top: auto;
    padding-top: 0.5rem;
  }

  .price-container {
    display: inline-flex;
    align-items: baseline;
    gap: 0.15rem;
  }

  .price-currency {
    font-size: 0.78rem;
    font-weight: 700;
    color: #c87a3e;
  }

  .price-tag {
    font-size: 1.05rem;
    font-weight: 800;
    color: #c87a3e;
    line-height: 1;
    letter-spacing: -0.01em;
  }

  /* Circular Add Button with Micro-interactions */
  .btn-circle-add {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    background: linear-gradient(135deg, #c87a3e 0%, #ae6228 100%);
    color: #ffffff;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.95rem;
    flex-shrink: 0;
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: 0 3px 8px rgba(200, 122, 62, 0.25);
  }

  .btn-circle-add:hover {
    transform: scale(1.12);
    box-shadow: 0 6px 16px rgba(174, 98, 40, 0.4);
    background: linear-gradient(135deg, #ea580c 0%, #c87a3e 100%);
  }

  .btn-circle-add:active {
    transform: scale(0.92);
  }

  .btn-circle-add.added {
    background: #16a34a;
    box-shadow: 0 4px 16px rgba(22, 163, 74, 0.55);
    animation: popBounce 0.45s cubic-bezier(0.16, 1, 0.3, 1);
  }

  /* INTERACTIVE STEPPER PILL (SUPER WAWW UX!) */
  .interactive-stepper {
    display: inline-flex;
    align-items: center;
    background: linear-gradient(135deg, #c87a3e 0%, #ae6228 100%);
    border-radius: 9999px;
    padding: 2px 4px;
    gap: 0.25rem;
    box-shadow: 0 4px 12px rgba(200, 122, 62, 0.35);
    animation: softStepperPop 0.38s cubic-bezier(0.22, 1, 0.36, 1);
  }

  @keyframes softStepperPop {
    0% {
      transform: scale(0.78);
      opacity: 0;
    }
    65% {
      transform: scale(1.08);
      opacity: 1;
    }
    100% {
      transform: scale(1);
      opacity: 1;
    }
  }

  .stepper-action-btn {
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.25);
    color: #ffffff;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    transition:
      background 0.18s ease,
      transform 0.15s ease;
  }

  .stepper-action-btn:hover {
    background: rgba(255, 255, 255, 0.45);
    transform: scale(1.1);
  }

  .stepper-action-btn:active {
    transform: scale(0.9);
  }

  .stepper-count {
    color: #ffffff;
    font-size: 0.82rem;
    font-weight: 800;
    min-width: 16px;
    text-align: center;
    line-height: 1;
  }

  @keyframes popBounce {
    0% {
      transform: scale(0.85);
    }
    50% {
      transform: scale(1.22);
    }
    100% {
      transform: scale(1);
    }
  }

  /* List Mode Support for Boutique Horizontal Layout */
  .luxury-product-card.mode-list {
    flex-direction: row;
    align-items: center;
    gap: 1.15rem;
    padding: 0.85rem;
  }

  .luxury-product-card.mode-list .media-container {
    width: 130px;
    height: 156px;
    aspect-ratio: 4 / 4.8;
    flex-shrink: 0;
  }

  .luxury-product-card.mode-list .card-body {
    padding: 0.15rem 0.25rem;
  }

  .luxury-product-card.mode-list .product-name {
    font-size: 1.05rem;
    min-height: auto;
    margin-bottom: 0.35rem;
  }

  @media (max-width: 640px) {
    .luxury-product-card {
      border-radius: 16px;
      padding: 0.48rem;
    }

    .luxury-product-card.is-selected {
      transform: none;
      box-shadow:
        0 6px 16px rgba(200, 122, 62, 0.16),
        0 2px 6px rgba(42, 23, 14, 0.06);
    }

    .media-selected-badge {
      bottom: 5px;
      right: 5px;
      font-size: 0.58rem;
      padding: 0.1rem 0.4rem;
    }

    .media-container {
      border-radius: 12px;
    }

    .badge {
      top: 5px;
      left: 5px;
      padding: 0.14rem 0.45rem;
      font-size: 0.58rem;
      border-radius: 6px;
    }

    .btn-favorite {
      top: 5px;
      right: 5px;
      width: 26px;
      height: 26px;
      font-size: 0.75rem;
    }

    .media-rating-tag {
      bottom: 5px;
      left: 5px;
      font-size: 0.58rem;
      padding: 0.1rem 0.35rem;
    }

    .card-body {
      padding: 0.55rem 0.25rem 0.1rem;
    }

    .product-category-chip,
    .fresh-text {
      font-size: 0.6rem;
    }

    .product-name {
      font-size: 0.86rem;
      line-height: 1.25;
      min-height: 2.5em;
    }

    .price-currency {
      font-size: 0.7rem;
    }

    .price-tag {
      font-size: 0.95rem;
    }

    .btn-circle-add {
      width: 28px;
      height: 28px;
      font-size: 0.78rem;
    }

    .interactive-stepper {
      padding: 2px 3px;
      gap: 0.15rem;
    }

    .stepper-action-btn {
      width: 20px;
      height: 20px;
      font-size: 0.68rem;
    }

    .stepper-count {
      font-size: 0.75rem;
      min-width: 14px;
    }

    .luxury-product-card.mode-list {
      gap: 0.75rem;
      padding: 0.55rem;
    }

    .luxury-product-card.mode-list .media-container {
      width: 82px;
      height: 98px;
      aspect-ratio: 4 / 4.8;
      border-radius: 10px;
    }

    .luxury-product-card.mode-list .product-name {
      font-size: 0.88rem;
    }
  }

  @media (max-width: 380px) {
    .price-currency {
      font-size: 0.65rem;
    }

    .price-tag {
      font-size: 0.88rem;
    }

    .interactive-stepper {
      padding: 1px 2px;
      gap: 0.1rem;
    }

    .stepper-action-btn {
      width: 18px;
      height: 18px;
      font-size: 0.62rem;
    }

    .stepper-count {
      font-size: 0.7rem;
      min-width: 12px;
    }

    .product-name {
      font-size: 0.82rem;
    }
  }
</style>

<script>
  import { onMount } from "svelte";
  import { router } from "../stores/router.js";
  import { cartCount } from "../stores/cart.js";

  let isMobileMenuOpen = false;
  let isScrolled = false;

  function openMenu() {
    isMobileMenuOpen = true;
    const scrollbarWidth =
      window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
  }

  function closeMenu() {
    isMobileMenuOpen = false;
    document.body.style.overflow = "";
    document.body.style.paddingRight = "";
  }

  function toggleMenu() {
    if (isMobileMenuOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  }

  function goTo(route) {
    router.navigate(route);
    closeMenu();
  }

  onMount(() => {
    const handleScroll = () => {
      isScrolled = window.scrollY > 15;
    };

    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isMobileMenuOpen) {
        closeMenu();
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 900 && isMobileMenuOpen) {
        closeMenu();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  });
</script>

<header class="navbar-wrapper {isScrolled ? 'scrolled' : ''}">
  <nav class="navbar luxury-container">
    <!-- Brand Logo & Identity -->
    <div
      class="brand-container"
      on:click={() => goTo("home")}
      role="button"
      tabindex="0"
      on:keydown={(e) => e.key === "Enter" && goTo("home")}
      aria-label="Kembali ke Beranda Indah Bakery"
    >
      <div class="logo-ring">
        <img
          src="/img/logo-circle.png"
          alt="Logo Indah Bakery"
          class="navbar-logo"
          on:error={(e) => {
            e.currentTarget.src = "/img/roti1.jpg";
          }}
        />
      </div>
      <div class="brand-text">
        <span class="brand-name">Indah Bakery</span>
        <span class="brand-sub">ARTISAN PATISSERIE &bull; EST. 2017</span>
      </div>
    </div>

    <!-- Desktop Navigation Links -->
    <ul class="nav-links">
      <li>
        <button
          class="nav-link {$router === 'home' ? 'active' : ''}"
          on:click={() => goTo("home")}
        >
          <span>Beranda</span>
        </button>
      </li>
      <li>
        <button
          class="nav-link {$router === 'products' ? 'active' : ''}"
          on:click={() => goTo("products")}
        >
          <span>Menu Produk</span>
        </button>
      </li>
      <li>
        <button
          class="nav-link {$router === 'about' ? 'active' : ''}"
          on:click={() => goTo("about")}
        >
          <span>Tentang Kami</span>
        </button>
      </li>
    </ul>

    <!-- Action Buttons (Cart, CTA WhatsApp, Hamburger) -->
    <div class="nav-actions">
      <!-- Cart Button with Inline Badge Pill -->
      <button
        class="cart-btn {$router === 'cart' ? 'active' : ''}"
        on:click={() => goTo("cart")}
        aria-label="Lihat Keranjang Belanja ({$cartCount} item)"
      >
        <span class="cart-icon-wrapper" aria-hidden="true">
          <iconify-icon icon="lucide:shopping-bag"></iconify-icon>
        </span>
        <span class="cart-label">Pesanan</span>
        {#if $cartCount > 0}
          {#key $cartCount}
            <span
              class="cart-count-pill"
              aria-label="{$cartCount} item dalam keranjang"
            >
              {$cartCount}
            </span>
          {/key}
        {/if}
      </button>

      <!-- Desktop WhatsApp CTA -->
      <a
        href="https://wa.me/6283821927793?text=Halo%20Indah%20Bakery%2C%20saya%20ingin%20memesan%20roti."
        target="_blank"
        rel="noopener noreferrer"
        class="nav-cta-btn shimmer-action"
        aria-label="Pesan Cepat via WhatsApp Resmi"
      >
        <span>Pesan Cepat</span>
      </a>

      <!-- Mobile Hamburger Button -->
      <button
        class="hamburger-btn {isMobileMenuOpen ? 'open' : ''}"
        on:click={toggleMenu}
        aria-label={isMobileMenuOpen
          ? "Tutup Menu Navigasi"
          : "Buka Menu Navigasi"}
        aria-expanded={isMobileMenuOpen}
        aria-controls="mobile-navigation-drawer"
      >
        <span class="hamburger-bar"></span>
        <span class="hamburger-bar"></span>
        <span class="hamburger-bar"></span>
      </button>
    </div>
  </nav>
</header>

<!-- Mobile Navigation Backdrop Overlay -->
<div
  class="mobile-backdrop {isMobileMenuOpen ? 'open' : ''}"
  on:click={closeMenu}
  role="presentation"
  aria-hidden={!isMobileMenuOpen}
></div>

<!-- Mobile Navigation Drawer -->
<aside
  id="mobile-navigation-drawer"
  class="mobile-drawer {isMobileMenuOpen ? 'open' : ''}"
  aria-label="Menu Navigasi Mobile"
  aria-hidden={!isMobileMenuOpen}
>
  <div class="drawer-header">
    <div
      class="drawer-brand"
      on:click={() => goTo("home")}
      role="button"
      tabindex="0"
      on:keydown={(e) => e.key === "Enter" && goTo("home")}
      aria-label="Kembali ke Beranda Indah Bakery"
    >
      <img
        src="/img/logo-circle.png"
        alt="Logo Indah Bakery"
        class="drawer-logo"
        on:error={(e) => {
          e.currentTarget.src = "/img/roti1.jpg";
        }}
      />
      <div>
        <h4>Indah Bakery</h4>
        <p>ARTISAN PATISSERIE</p>
      </div>
    </div>
    <button
      class="drawer-close-btn"
      on:click={closeMenu}
      aria-label="Tutup menu navigasi"
    >
      <iconify-icon icon="lucide:x" aria-hidden="true"></iconify-icon>
    </button>
  </div>

  <nav class="drawer-menu">
    <button
      class="drawer-link {$router === 'home' ? 'active' : ''}"
      on:click={() => goTo('home')}
    >
      <span class="drawer-icon-cell" aria-hidden="true"
        ><iconify-icon icon="lucide:home"></iconify-icon></span
      >
      <span class="drawer-link-text">Beranda</span>
      <iconify-icon icon="lucide:chevron-right" class="chevron" aria-hidden="true"></iconify-icon>
    </button>

    <button
      class="drawer-link {$router === 'products' ? 'active' : ''}"
      on:click={() => goTo('products')}
    >
      <span class="drawer-icon-cell" aria-hidden="true"
        ><iconify-icon icon="lucide:croissant"></iconify-icon></span
      >
      <span class="drawer-link-text">Menu Produk</span>
      <iconify-icon icon="lucide:chevron-right" class="chevron" aria-hidden="true"></iconify-icon>
    </button>

    <button
      class="drawer-link {$router === 'about' ? 'active' : ''}"
      on:click={() => goTo('about')}
    >
      <span class="drawer-icon-cell" aria-hidden="true"
        ><iconify-icon icon="lucide:info"></iconify-icon></span
      >
      <span class="drawer-link-text">Tentang Kami</span>
      <iconify-icon icon="lucide:chevron-right" class="chevron" aria-hidden="true"></iconify-icon>
    </button>

    <button
      class="drawer-link {$router === 'cart' ? 'active' : ''}"
      on:click={() => goTo('cart')}
    >
      <span class="drawer-icon-cell" aria-hidden="true"
        ><iconify-icon icon="lucide:shopping-bag"></iconify-icon></span
      >
      <span class="drawer-link-text">Keranjang Belanja</span>
      {#if $cartCount > 0}
        <span class="drawer-cart-count">{$cartCount} item</span>
      {:else}
        <iconify-icon icon="lucide:chevron-right" class="chevron" aria-hidden="true"></iconify-icon>
      {/if}
    </button>
  </nav>

  <div class="drawer-footer">
    <div class="drawer-contact-info">
      <p>
        <iconify-icon icon="lucide:map-pin" aria-hidden="true"></iconify-icon> Jl. Kongsi No.2,
        Jayasampurna, Cikarang
      </p>
      <p>
        <iconify-icon icon="lucide:clock" aria-hidden="true"></iconify-icon> Buka Setiap Hari: 06.00 –
        21.00 WIB
      </p>
    </div>

    <a
      href="https://wa.me/6283821927793?text=Halo%20Indah%20Bakery%2C%20saya%20ingin%20memesan%20roti."
      target="_blank"
      rel="noopener noreferrer"
      class="drawer-cta-btn"
      on:click={closeMenu}
      aria-label="Pesan via WhatsApp Resmi"
    >
      <iconify-icon icon="fa6-brands:whatsapp" aria-hidden="true"></iconify-icon>
      <span>Pesan via WhatsApp</span>
    </a>
  </div>
</aside>

<style>
  .navbar-wrapper {
    position: sticky;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    background: rgba(252, 250, 246, 0.96);
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    border-bottom: 1px solid var(--color-border);
    transition:
      background-color 0.25s ease,
      box-shadow 0.25s ease,
      border-color 0.25s ease;
  }

  .navbar-wrapper.scrolled {
    background: rgba(252, 250, 246, 0.98);
    box-shadow: 0 4px 16px rgba(42, 23, 14, 0.05);
    border-bottom-color: rgba(200, 122, 62, 0.2);
  }

  .navbar-wrapper .luxury-container {
    max-width: 1280px;
  }

  .navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 76px;
    transition: height 0.25s ease;
  }

  .navbar-wrapper.scrolled .navbar {
    height: 68px;
  }

  /* Brand */
  .brand-container {
    display: inline-flex;
    align-items: center;
    gap: 0.8rem;
    cursor: pointer;
    user-select: none;
    text-decoration: none;
    flex-shrink: 0;
  }

  .logo-ring {
    position: relative;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    padding: 2px;
    background: linear-gradient(135deg, #c87a3e, #d4a373);
    box-shadow: 0 2px 6px rgba(200, 122, 62, 0.2);
    flex-shrink: 0;
  }

  .navbar-logo {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    background: white;
    display: block;
  }

  .brand-text {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .brand-name {
    font-family: var(--font-serif);
    font-size: 1.35rem;
    font-weight: 700;
    color: var(--color-primary-dark);
    letter-spacing: -0.01em;
    line-height: 1.15;
    white-space: nowrap;
  }

  .brand-sub {
    font-size: 0.62rem;
    letter-spacing: 0.16em;
    font-weight: 700;
    color: #ae6228;
    margin-top: 1px;
    white-space: nowrap;
  }

  /* Desktop Navigation Links */
  .nav-links {
    display: flex;
    list-style: none;
    align-items: center;
    gap: 2rem;
    margin: 0;
    padding: 0;
  }

  .nav-link {
    position: relative;
    padding: 0.5rem 0.25rem;
    font-size: 0.95rem;
    font-weight: 500;
    color: var(--color-text-muted);
    transition: color 0.22s cubic-bezier(0.16, 1, 0.3, 1);
    background: transparent;
    border: none;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-family: inherit;
  }

  .nav-link::after {
    content: "";
    position: absolute;
    bottom: -2px;
    left: 50%;
    transform: translateX(-50%);
    width: 0%;
    height: 2px;
    background: #c87a3e;
    border-radius: 2px;
    transition: width 0.28s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .nav-link:hover {
    color: var(--color-primary-dark);
  }

  .nav-link:hover::after {
    width: 60%;
  }

  .nav-link.active {
    color: var(--color-primary-dark);
    font-weight: 700;
  }

  .nav-link.active::after {
    width: 100%;
  }

  /* Actions */
  .nav-actions {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-shrink: 0;
  }

  .cart-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 0.95rem;
    border-radius: 8px;
    background: white;
    border: 1px solid var(--color-border);
    color: var(--color-primary-dark);
    font-weight: 600;
    font-size: 0.88rem;
    transition: all var(--transition-fast);
    cursor: pointer;
    box-shadow: 0 1px 3px rgba(42, 23, 14, 0.04);
  }

  .cart-btn:hover {
    background: var(--color-bg-secondary);
    border-color: #c87a3e;
    transform: translateY(-1px);
  }

  .cart-btn.active {
    background: var(--color-primary-dark);
    color: white;
    border-color: var(--color-primary-dark);
  }

  .cart-icon-wrapper {
    display: inline-flex;
    align-items: center;
    font-size: 0.95rem;
    color: #c87a3e;
  }

  .cart-btn.active .cart-icon-wrapper {
    color: var(--color-accent-gold);
  }

  .cart-label {
    font-weight: 600;
    font-size: 0.85rem;
  }

  .cart-count-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #C87A3E 0%, #AE6228 100%);
    color: white;
    font-size: 0.72rem;
    font-weight: 800;
    padding: 0.1rem 0.45rem;
    border-radius: 6px;
    min-width: 19px;
    height: 19px;
    line-height: 1;
    box-shadow: 0 2px 6px rgba(200, 122, 62, 0.35);
    animation: countPop 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

  .cart-btn.active .cart-count-pill {
    background: white;
    color: var(--color-primary-dark);
  }

  .nav-cta-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.55rem 1.25rem;
    border-radius: 9999px;
    background: linear-gradient(135deg, #24140C 0%, #351C11 100%);
    color: white;
    font-weight: 600;
    font-size: 0.88rem;
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: 0 2px 8px rgba(42, 23, 14, 0.15);
    text-decoration: none;
    border: 1px solid rgba(212, 163, 115, 0.35);
  }

  .nav-cta-btn:hover {
    background: linear-gradient(135deg, #15803D 0%, #166534 100%);
    border-color: #4ADE80;
    transform: translateY(-2px);
    box-shadow: 0 4px 14px rgba(21, 128, 61, 0.35);
  }

  /* Hamburger */
  .hamburger-btn {
    display: none;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 5px;
    width: 42px;
    height: 42px;
    border-radius: 8px;
    background: white;
    border: 1px solid var(--color-border);
    padding: 0;
    cursor: pointer;
    box-shadow: 0 1px 4px rgba(42, 23, 14, 0.04);
  }

  .hamburger-bar {
    width: 20px;
    height: 2px;
    background: var(--color-primary-dark);
    border-radius: 2px;
    transition: all 0.25s ease;
  }

  .hamburger-btn.open .hamburger-bar:nth-child(1) {
    transform: translateY(7px) rotate(45deg);
  }

  .hamburger-btn.open .hamburger-bar:nth-child(2) {
    opacity: 0;
  }

  .hamburger-btn.open .hamburger-bar:nth-child(3) {
    transform: translateY(-7px) rotate(-45deg);
  }

  /* Mobile Drawer */
  .mobile-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(42, 23, 14, 0.4);
    backdrop-filter: blur(4px);
    z-index: 1000;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s ease;
  }

  .mobile-backdrop.open {
    opacity: 1;
    pointer-events: auto;
  }

  .mobile-drawer {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    width: 310px;
    max-width: 85vw;
    background: #fcfaf6;
    z-index: 1050;
    transform: translateX(100%);
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    display: flex;
    flex-direction: column;
    box-shadow: -8px 0 32px rgba(42, 23, 14, 0.15);
  }

  .mobile-drawer.open {
    transform: translateX(0);
  }

  .drawer-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid var(--color-border);
  }

  .drawer-brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    cursor: pointer;
  }

  .drawer-logo {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    object-fit: cover;
  }

  .drawer-brand h4 {
    font-family: var(--font-serif);
    font-size: 1.15rem;
    margin: 0;
    color: var(--color-primary-dark);
  }

  .drawer-brand p {
    font-size: 0.62rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    color: #ae6228;
    margin: 0;
  }

  .drawer-close-btn {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    background: transparent;
    border: 1px solid var(--color-border);
    color: var(--color-primary-dark);
    cursor: pointer;
    font-size: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .drawer-menu {
    flex: 1;
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    overflow-y: auto;
  }

  .drawer-link {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    padding: 0.85rem 1rem;
    border-radius: 8px;
    background: transparent;
    border: none;
    color: var(--color-primary-dark);
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
    text-align: left;
    transition: background-color 0.2s ease;
    width: 100%;
  }

  .drawer-link:hover,
  .drawer-link.active {
    background: var(--color-bg-secondary);
    color: #c87a3e;
  }

  .drawer-icon-cell {
    width: 24px;
    text-align: center;
    color: #c87a3e;
  }

  .drawer-link-text {
    flex: 1;
  }

  .chevron {
    font-size: 0.75rem;
    color: #b2a296;
  }

  .drawer-cart-count {
    font-size: 0.75rem;
    font-weight: 700;
    background: #c87a3e;
    color: white;
    padding: 0.15rem 0.5rem;
    border-radius: 4px;
  }

  .drawer-footer {
    padding: 1.5rem;
    border-top: 1px solid var(--color-border);
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .drawer-contact-info p {
    font-size: 0.78rem;
    color: var(--color-text-muted);
    margin-bottom: 0.35rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .drawer-cta-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.75rem;
    background: #16a34a;
    color: white;
    border-radius: 8px;
    font-size: 0.9rem;
    font-weight: 600;
    text-decoration: none;
  }

  @media (max-width: 900px) {
    .nav-links {
      display: none;
    }
    .hamburger-btn {
      display: flex;
    }
    .nav-cta-btn {
      display: none;
    }
  }

  @media (max-width: 680px) {
    .brand-sub {
      display: none;
    }
    .cart-label {
      display: none;
    }
    .brand-name {
      font-size: 1.25rem;
    }
    .nav-actions {
      gap: 0.5rem;
    }
    .cart-btn {
      padding: 0.5rem 0.65rem;
    }
  }
</style>

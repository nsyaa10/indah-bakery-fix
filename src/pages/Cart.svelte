<script>
  import {
    cart,
    cartCount,
    cartSubtotal,
    cartTotal,
    formatRupiah,
  } from "../stores/cart.js";
  import { router } from "../stores/router.js";
  import { products } from "../data/products.js";

  // Curated Bestsellers for empty cart recommendations
  const quickPicks = [
    products.find((p) => p.id === "mini-floss-roll-abon"),
    products.find((p) => p.id === "donat-coklat-kacang"),
    products.find((p) => p.id === "pizza-double-topping"),
    products.find((p) => p.id === "brownis"),
  ].filter(Boolean);

  // Recommendations for active cart upsell (items not in cart)
  $: upsellPicks = products
    .filter((p) => !$cart.some((c) => c.id === p.id))
    .slice(0, 4);

  let customerName = "";
  let customerPhone = "";
  let customerAddress = "";
  let customerNote = "";
  let deliveryMethod = "delivery"; // 'delivery' or 'pickup'
  let orderSuccess = false;
  let formError = "";
  let invalidField = null;
  let justAddedId = null;

  $: if (deliveryMethod === "pickup" && invalidField === "address") {
    invalidField = null;
    formError = "";
  }

  // Standar batasan panjang karakter formulir pemesanan
  const MAX_NAME = 50;
  const MAX_PHONE = 16;
  const MAX_ADDRESS = 250;
  const MAX_NOTE = 120;

  function scrollToAndFocus(fieldId, fieldName) {
    invalidField = fieldName;
    setTimeout(() => {
      const el = document.getElementById(fieldId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.focus();
      }
    }, 60);
  }

  function handlePhoneKeyDown(e) {
    // Izinkan navigasi, tombol kontrol, dan shortcut keyboard (Ctrl+A, Ctrl+C, dll.)
    if (
      e.key === "Backspace" ||
      e.key === "Delete" ||
      e.key === "Tab" ||
      e.key === "Escape" ||
      e.key === "Enter" ||
      e.key === "ArrowLeft" ||
      e.key === "ArrowRight" ||
      e.key === "ArrowUp" ||
      e.key === "ArrowDown" ||
      e.key === "Home" ||
      e.key === "End" ||
      e.ctrlKey ||
      e.metaKey
    ) {
      return;
    }
    // Cegah tombol selain digit 0-9
    if (!/^[0-9]$/.test(e.key)) {
      e.preventDefault();
    }
  }

  function handlePhoneBeforeInput(e) {
    // Cegah input teks non-angka sebelum dimasukkan ke DOM
    if (e.data && !/^[0-9]+$/.test(e.data)) {
      e.preventDefault();
    }
  }

  function handlePhonePaste(e) {
    e.preventDefault();
    const pasted =
      (e.clipboardData || window.clipboardData)?.getData("text") || "";
    const digitsOnly = pasted.replace(/\D/g, "");
    const target = e.target;
    const start = target.selectionStart || 0;
    const end = target.selectionEnd || 0;
    const nextVal = (
      customerPhone.slice(0, start) +
      digitsOnly +
      customerPhone.slice(end)
    ).slice(0, MAX_PHONE);
    customerPhone = nextVal;
    target.value = nextVal;
    if (invalidField === "phone") {
      invalidField = null;
      formError = "";
    }
  }

  function handlePhoneInput(e) {
    // Sanitasi total: hanya boleh berisi digit angka saja
    const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, MAX_PHONE);
    customerPhone = digitsOnly;
    e.target.value = digitsOnly;
    if (invalidField === "phone") {
      invalidField = null;
      formError = "";
    }
  }

  function handleQuantityChange(id, value) {
    const qty = parseInt(value, 10);
    if (!isNaN(qty) && qty >= 1) {
      cart.updateQuantity(id, qty);
    }
  }

  function handleAddUpsell(product) {
    cart.addItem(product);
    justAddedId = product.id;
    setTimeout(() => {
      justAddedId = null;
    }, 1200);
  }

  function handleCheckoutWhatsApp() {
    formError = "";
    invalidField = null;

    if ($cart.length === 0) {
      formError = "Keranjang belanja Anda saat ini masih kosong.";
      return;
    }

    if (!customerName.trim()) {
      formError = "Mohon lengkapi Nama Pemesan Anda terlebih dahulu.";
      scrollToAndFocus("f-name", "name");
      return;
    }

    if (!customerPhone.trim()) {
      formError = "Mohon lengkapi Nomor WhatsApp aktif Anda.";
      scrollToAndFocus("f-phone", "phone");
      return;
    }

    if (deliveryMethod === "delivery" && !customerAddress.trim()) {
      formError =
        "Mohon lengkapi Alamat Lengkap Pengiriman untuk pengantaran kurir.";
      scrollToAndFocus("f-address", "address");
      return;
    }

    const totalPcs = $cartCount;
    const totalItem = $cart.length;

    // Format rincian pesanan terstruktur untuk WhatsApp
    // Gunakan penomoran rapi (1., 2., dst.) dan format (jumlah pcs) = subtotal tanpa huruf X
    const orderItems = $cart.map((item, index) => {
      const itemSubtotal =
        typeof item.priceNum === "number"
          ? formatRupiah(item.priceNum * item.quantity)
          : item.price;
      const prefix = $cart.length > 1 ? `${index + 1}. ` : "• ";
      return `${prefix}${item.name} (${item.quantity} pcs) = ${itemSubtotal}`;
    });

    let message = `HALO INDAH BAKERY, SAYA INGIN MEMESAN:\n\n`;
    message += `• *Daftar Pesanan* (${totalItem} item):\n`;
    message += `${orderItems.join("\n")}\n\n`;
    message += `Total Keseluruhan Pesanan: ${totalPcs} pcs\n\n`;

    message += `• *Rincian Pembayaran*:\n`;
    message += `Subtotal: ${formatRupiah($cartSubtotal)}\n`;
    message += `Total Pembayaran: ${formatRupiah($cartTotal)}\n\n`;

    if (deliveryMethod === "delivery") {
      message += `• *Metode Pengambilan*: Antar ke Alamat (Delivery Kurir)\n\n`;
      message += `• *Data Pemesan*:\n`;
      message += `Nama: ${customerName.trim()}\n`;
      message += `No. WhatsApp: ${customerPhone.trim()}\n`;
      message += `Alamat Pengiriman: ${customerAddress.trim()}\n`;
      if (customerNote.trim()) {
        message += `Catatan Khusus: ${customerNote.trim()}\n`;
      }
      message += `\nMohon konfirmasi ketersediaan pesanan dan total ongkir (jika ada). Terima kasih!`;
    } else {
      message += `• *Metode Pengambilan*: Ambil di Gerai (Pick-up Gerai Toko)\n\n`;
      message += `• *Data Pemesan*:\n`;
      message += `Nama: ${customerName.trim()}\n`;
      message += `No. WhatsApp: ${customerPhone.trim()}\n`;
      message += `Lokasi Toko: Gerai Jayasampurna, Serang Baru, Cikarang\n`;
      if (customerNote.trim()) {
        message += `Catatan Khusus: ${customerNote.trim()}\n`;
      }
      message += `\nMohon konfirmasi ketersediaan pesanan dan estimasi waktu siap diambil. Terima kasih!`;
    }

    const encoded = encodeURIComponent(message);
    const whatsappNumber = "6283821927793";
    window.open(
      `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encoded}`,
      "_blank",
    );

    orderSuccess = true;
    cart.clearCart();
  }
</script>

<div class="cart-page fade-in">
  <!-- =========================================================================
       HERO PAGE HEADER WITH ANIMATED LUXURY STEPPER
       ========================================================================= -->
  <header class="cart-header">
    <div class="cart-ambient-glow" aria-hidden="true"></div>
    <div class="luxury-container header-container">
      <div class="header-inner">
        <!-- Top Navigation Bar -->
        <div class="header-top-bar">
          <button
            class="btn-back-catalog"
            on:click={() => router.navigate("products")}
            aria-label="Kembali ke Katalog Produk"
          >
            <span class="back-icon-pill" aria-hidden="true">
              <iconify-icon icon="lucide:arrow-left"></iconify-icon>
            </span>
            <span class="back-btn-text">Kembali ke Menu</span>
          </button>
        </div>

        <!-- Headline & Editorial Tagline -->
        <div class="header-title-block">
          <h1 class="header-title">Keranjang Belanja</h1>
          <p class="header-desc">
            Periksa pesanan pilihan Anda, lengkapi alamat pengiriman, dan
            nikmati kemudahan konfirmasi cepat langsung via WhatsApp resmi.
          </p>
        </div>

        <!-- Luxury Interactive Progress Stepper -->
        <div
          class="checkout-stepper-wrap"
          role="progressbar"
          aria-label="Tahapan Pemesanan"
        >
          <div class="stepper-step completed">
            <div class="step-circle">
              <iconify-icon icon="lucide:check" aria-hidden="true"
              ></iconify-icon>
            </div>
            <div class="step-label">
              <span class="step-num">Langkah 1</span>
              <strong class="step-name">Pilih Menu</strong>
            </div>
          </div>

          <div class="stepper-connector active"></div>

          <div class="stepper-step active">
            <div class="step-circle">
              <span class="step-active-pulse" aria-hidden="true"></span>
              <span>2</span>
            </div>
            <div class="step-label">
              <span class="step-num">Langkah 2</span>
              <strong class="step-name">Rincian &amp; Pengiriman</strong>
            </div>
          </div>

          <div class="stepper-connector"></div>

          <div class="stepper-step">
            <div class="step-circle">
              <iconify-icon icon="fa6-brands:whatsapp" aria-hidden="true"
              ></iconify-icon>
            </div>
            <div class="step-label">
              <span class="step-num">Langkah 3</span>
              <strong class="step-name">Kirim ke WhatsApp</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>

  <!-- =========================================================================
       MAIN CONTENT CONTAINER
       ========================================================================= -->
  <main class="luxury-container cart-content-wrapper">
    <!-- State 1: Order Succeeded / WhatsApp Opened -->
    {#if orderSuccess}
      <div
        class="state-card success-card animate-card-enter"
        role="status"
        aria-live="polite"
      >
        <div class="success-ribbon-glow" aria-hidden="true"></div>
        <div class="state-icon-wrap success-icon" aria-hidden="true">
          <iconify-icon icon="lucide:check" aria-hidden="true"></iconify-icon>
        </div>
        <span class="state-badge">WHATSAPP RESMI TERBUKA</span>
        <h2 class="state-title">Pesanan Berhasil Disusun!</h2>
        <p class="state-desc">
          Rincian pesanan Anda telah siap dikirim ke WhatsApp resmi <strong
            >Indah Bakery</strong
          > (+62 838-2192-7793). Tim baker kami segera memeriksa ketersediaan panggangan
          hangat dan ongkos kirim ke lokasi Anda.
        </p>
        <div class="state-action-btns">
          <button
            class="btn-state-primary"
            on:click={() => {
              orderSuccess = false;
              router.navigate("products");
            }}
            aria-label="Kembali memilih menu roti"
          >
            <iconify-icon icon="lucide:croissant" aria-hidden="true"
            ></iconify-icon>
            <span>Pesan Menu Lainnya</span>
          </button>
          <button
            class="btn-state-secondary"
            on:click={() => {
              orderSuccess = false;
              router.navigate("home");
            }}
            aria-label="Kembali ke Beranda Utama"
          >
            <iconify-icon icon="lucide:home" aria-hidden="true"></iconify-icon>
            <span>Ke Beranda Utama</span>
          </button>
        </div>
      </div>

      <!-- State 2: Cart is Empty (Luxury Empty Showcase with Recommendations) -->
    {:else if $cart.length === 0}
      <div class="empty-cart-showcase animate-card-enter">
        <div class="empty-hero-card">
          <div class="empty-hero-glow" aria-hidden="true"></div>
          <div class="empty-icon-wrap" aria-hidden="true">
            <iconify-icon icon="lucide:croissant" aria-hidden="true"
            ></iconify-icon>
          </div>
          <span class="state-badge">✦ KERANJANG BELANJA MASIH KOSONG ✦</span>
          <h2 class="empty-title">Aroma Roti Hangat Menanti Pilihan Anda</h2>
          <p class="empty-desc">
            Belum ada roti atau kue yang dipilih. Yuk, mulai hari istimewa Anda
            dengan pilihan terlaris Indah Bakery di bawah ini atau jelajahi
            katalog lengkap kami!
          </p>
          <div class="empty-action-btns">
            <button
              class="btn-state-primary btn-glow"
              on:click={() => router.navigate("products")}
              aria-label="Jelajahi Seluruh Menu Produk"
            >
              <span>Jelajahi Katalog Lengkap</span>
              <iconify-icon icon="lucide:arrow-right" aria-hidden="true"
              ></iconify-icon>
            </button>
          </div>
        </div>

        <!-- Quick Bestsellers Recommendations -->
        <div class="quick-recommendations-section">
          <div class="quick-rec-header text-center">
            <span class="eyebrow-tag"
              >&mdash; REKOMENDASI FAVORIT HARI INI &mdash;</span
            >
            <h3 class="quick-rec-title">Langsung Tambahkan Menu Terpopuler</h3>
          </div>

          <div class="quick-rec-grid">
            {#each quickPicks as item}
              <div class="quick-rec-card card-lift-glow">
                <div class="quick-rec-media">
                  <img src={item.image} alt={item.name} loading="lazy" />
                  {#if item.badge}
                    <span class="quick-rec-badge">★ {item.badge}</span>
                  {/if}
                </div>
                <div class="quick-rec-info">
                  <span class="quick-rec-cat">{item.category}</span>
                  <h4 class="quick-rec-name">{item.name}</h4>
                  <span class="quick-rec-price"
                    >{item.priceStr || formatRupiah(item.price)}</span
                  >
                </div>
                <button
                  class="btn-quick-add"
                  on:click={() => cart.addItem(item)}
                  title="Tambah ke Keranjang"
                  aria-label="Tambah {item.name} ke Keranjang"
                >
                  <iconify-icon icon="lucide:plus" aria-hidden="true"
                  ></iconify-icon>
                  <span>Tambah</span>
                </button>
              </div>
            {/each}
          </div>
        </div>
      </div>

      <!-- State 3: Active Cart View (2 Columns) -->
    {:else}
      <div class="checkout-layout">
        <!-- LEFT COLUMN: Cart Items List, Upsell Carousel & Customer Form -->
        <div class="checkout-left">
          <!-- PANEL A: Cart Items List -->
          <section
            class="card-panel luxury-panel animate-card-enter"
            aria-labelledby="heading-cart-items"
          >
            <div class="panel-header cart-items-header">
              <div class="panel-title-group">
                <div class="title-with-pill">
                  <h2 id="heading-cart-items" class="panel-title">
                    Daftar Roti Pilihan
                  </h2>
                  <span class="item-count-badge">{$cartCount} item</span>
                </div>
                <p class="panel-tagline">
                  Dipanggang segar setiap hari &bull; 100% Halal tanpa pengawet
                </p>
              </div>

              <button
                class="btn-clear-all"
                on:click={() => cart.clearCart()}
                aria-label="Kosongkan seluruh isi keranjang"
                title="Hapus semua produk dari keranjang"
              >
                <iconify-icon icon="lucide:trash-2" aria-hidden="true"
                ></iconify-icon>
                <span>Kosongkan</span>
              </button>
            </div>

            <!-- Items List -->
            <div class="items-list">
              {#each $cart as item, index (item.id)}
                <article
                  class="cart-item-row"
                  style="animation-delay: {index * 60}ms"
                  aria-label="Item {item.name}"
                >
                  <div class="item-img-frame">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      on:error={(e) => {
                        e.currentTarget.src = "/img/roti1.jpg";
                      }}
                    />
                  </div>

                  <div class="item-info">
                    <div class="item-title-row">
                      <div class="item-meta">
                        {#if item.category}
                          <span class="item-cat-tag">{item.category}</span>
                        {/if}
                        <h3 class="item-name">{item.name}</h3>
                      </div>

                      <button
                        class="btn-delete-item"
                        on:click={() => cart.removeItem(item.id)}
                        aria-label="Hapus {item.name} dari keranjang"
                        title="Hapus produk"
                      >
                        <iconify-icon icon="lucide:x" aria-hidden="true"
                        ></iconify-icon>
                      </button>
                    </div>

                    <div class="item-unit-price">
                      {typeof item.priceNum === "number"
                        ? formatRupiah(item.priceNum)
                        : item.price}
                    </div>

                    <div class="item-bottom-controls">
                      <!-- Stepper with tactile micro-interactions -->
                      <div
                        class="stepper"
                        role="group"
                        aria-label="Jumlah pesanan"
                      >
                        <button
                          class="step-btn minus"
                          on:click={() =>
                            handleQuantityChange(item.id, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          aria-label="Kurangi kuantitas {item.name}"
                        >
                          &minus;
                        </button>
                        <input
                          type="number"
                          class="step-input"
                          value={item.quantity}
                          min="1"
                          on:input={(e) =>
                            handleQuantityChange(item.id, e.target.value)}
                          aria-label="Kuantitas {item.name}"
                        />
                        <button
                          class="step-btn plus"
                          on:click={() =>
                            handleQuantityChange(item.id, item.quantity + 1)}
                          aria-label="Tambah kuantitas {item.name}"
                        >
                          &#43;
                        </button>
                      </div>

                      <div class="item-subtotal-val">
                        <span class="subtotal-label">Subtotal</span>
                        <strong class="subtotal-number">
                          {formatRupiah((item.priceNum || 0) * item.quantity)}
                        </strong>
                      </div>
                    </div>
                  </div>
                </article>
              {/each}
            </div>

            <!-- Artisan Snack Upsell Strip (Items not yet in cart) -->
            {#if upsellPicks.length > 0}
              <div class="cart-upsell-strip">
                <div class="upsell-strip-header">
                  <iconify-icon
                    icon="lucide:sparkles"
                    class="text-accent"
                    aria-hidden="true"
                  ></iconify-icon>
                  <span>Lengkapi Pesanan Anda dengan Camilan Favorit:</span>
                </div>
                <div class="upsell-mini-grid">
                  {#each upsellPicks as up}
                    <div class="upsell-mini-card">
                      <img src={up.image} alt={up.name} class="upsell-thumb" />
                      <div class="upsell-details">
                        <h4 class="upsell-name">{up.name}</h4>
                        <span class="upsell-price"
                          >{up.priceStr || formatRupiah(up.price)}</span
                        >
                      </div>
                      <button
                        class="btn-mini-add {justAddedId === up.id
                          ? 'added'
                          : ''}"
                        on:click={() => handleAddUpsell(up)}
                        aria-label="Tambah {up.name} ke keranjang"
                      >
                        {#if justAddedId === up.id}
                          <iconify-icon icon="lucide:check" aria-hidden="true"
                          ></iconify-icon>
                        {:else}
                          <iconify-icon icon="lucide:plus" aria-hidden="true"
                          ></iconify-icon>
                        {/if}
                      </button>
                    </div>
                  {/each}
                </div>
              </div>
            {/if}
          </section>

          <!-- PANEL B: Customer & Delivery Information Form -->
          <section
            class="card-panel luxury-panel mt-panel animate-card-enter"
            aria-labelledby="heading-customer-info"
          >
            <div class="panel-header">
              <div class="panel-title-group">
                <h2 id="heading-customer-info" class="panel-title">
                  <iconify-icon
                    icon="lucide:map-pinned"
                    class="text-accent"
                    aria-hidden="true"
                  ></iconify-icon>
                  <span>Data Pemesan &amp; Pengiriman</span>
                </h2>
              </div>
            </div>

            {#if formError}
              <div class="form-error-alert animate-pop" role="alert">
                <iconify-icon icon="lucide:alert-circle" aria-hidden="true"
                ></iconify-icon>
                <span>{formError}</span>
              </div>
            {/if}

            <form
              on:submit|preventDefault={handleCheckoutWhatsApp}
              class="order-form"
            >
              <!-- Delivery Method Segmented Cards -->
              <fieldset class="method-fieldset">
                <legend class="method-legend">PILIH METODE PENERIMAAN</legend>
                <div class="method-selector">
                  <label
                    class="method-option {deliveryMethod === 'delivery'
                      ? 'selected'
                      : ''}"
                  >
                    <input
                      type="radio"
                      name="delivery"
                      value="delivery"
                      bind:group={deliveryMethod}
                    />
                    <div class="method-card">
                      <div class="method-icon-bubble">
                        <iconify-icon icon="lucide:bike" aria-hidden="true"
                        ></iconify-icon>
                      </div>
                      <div class="method-text">
                        <div class="method-top-line">
                          <strong>Kirim ke Alamat</strong>
                          <span class="delivery-time-chip"
                            >30&ndash;45 Menit</span
                          >
                        </div>
                        <small>Kurir Toko / Ojek Online ke Lokasi Anda</small>
                      </div>
                      <span class="method-radio-indicator" aria-hidden="true"
                      ></span>
                    </div>
                  </label>

                  <label
                    class="method-option {deliveryMethod === 'pickup'
                      ? 'selected'
                      : ''}"
                  >
                    <input
                      type="radio"
                      name="delivery"
                      value="pickup"
                      bind:group={deliveryMethod}
                    />
                    <div class="method-card">
                      <div class="method-icon-bubble">
                        <iconify-icon icon="lucide:store" aria-hidden="true"
                        ></iconify-icon>
                      </div>
                      <div class="method-text">
                        <div class="method-top-line">
                          <strong>Ambil di Gerai</strong>
                          <span class="pickup-time-chip">Siap 15 Menit</span>
                        </div>
                        <small>Gerai Jayasampurna, Serang Baru, Cikarang</small>
                      </div>
                      <span class="method-radio-indicator" aria-hidden="true"
                      ></span>
                    </div>
                  </label>
                </div>
              </fieldset>

              <!-- Form Inputs -->
              <div class="form-row-2">
                <div class="input-field">
                  <div class="field-label-row">
                    <label for="f-name"
                      >Nama Pemesan <span class="req" aria-hidden="true">*</span
                      ></label
                    >
                    <span
                      class="char-counter"
                      class:near-limit={customerName.length >= MAX_NAME - 5}
                    >
                      {customerName.length}/{Math.max(
                        0,
                        MAX_NAME - customerName.length,
                      )}
                    </span>
                  </div>
                  <div
                    class="input-wrap"
                    class:has-error={invalidField === "name"}
                  >
                    <iconify-icon icon="lucide:user" aria-hidden="true"
                    ></iconify-icon>
                    <input
                      id="f-name"
                      type="text"
                      placeholder="Contoh: Ibu Rina / Pak Budi"
                      bind:value={customerName}
                      on:input={() => {
                        if (invalidField === "name") {
                          invalidField = null;
                          formError = "";
                        }
                      }}
                      maxlength={MAX_NAME}
                      required
                    />
                  </div>
                </div>

                <div class="input-field">
                  <div class="field-label-row">
                    <label for="f-phone"
                      >Nomor WhatsApp Aktif <span class="req" aria-hidden="true"
                        >*</span
                      ></label
                    >
                    <span
                      class="char-counter"
                      class:near-limit={customerPhone.length >= MAX_PHONE - 2}
                    >
                      {customerPhone.length}/{Math.max(
                        0,
                        MAX_PHONE - customerPhone.length,
                      )}
                    </span>
                  </div>
                  <div
                    class="input-wrap"
                    class:has-error={invalidField === "phone"}
                  >
                    <iconify-icon
                      icon="fa6-brands:whatsapp"
                      class="wa-input-icon"
                      aria-hidden="true"
                    ></iconify-icon>
                    <input
                      id="f-phone"
                      type="tel"
                      inputmode="numeric"
                      pattern="[0-9]*"
                      placeholder="Contoh: 081234567890"
                      value={customerPhone}
                      on:keydown={handlePhoneKeyDown}
                      on:beforeinput={handlePhoneBeforeInput}
                      on:paste={handlePhonePaste}
                      on:input={handlePhoneInput}
                      maxlength={MAX_PHONE}
                      required
                    />
                  </div>
                </div>
              </div>

              {#if deliveryMethod === "delivery"}
                <div class="input-field animate-fade-in">
                  <div class="field-label-row">
                    <label for="f-address"
                      >Alamat Lengkap Pengiriman <span
                        class="req"
                        aria-hidden="true">*</span
                      ></label
                    >
                    <span
                      class="char-counter"
                      class:near-limit={customerAddress.length >=
                        MAX_ADDRESS - 20}
                    >
                      {customerAddress.length}/{Math.max(
                        0,
                        MAX_ADDRESS - customerAddress.length,
                      )}
                    </span>
                  </div>
                  <div
                    class="input-wrap textarea-wrap"
                    class:has-error={invalidField === "address"}
                  >
                    <iconify-icon icon="lucide:map-pin" aria-hidden="true"
                    ></iconify-icon>
                    <textarea
                      id="f-address"
                      rows="3"
                      placeholder="Tuliskan nama jalan, nomor rumah, RT/RW, dan patokan lokasi..."
                      bind:value={customerAddress}
                      on:input={() => {
                        if (invalidField === "address") {
                          invalidField = null;
                          formError = "";
                        }
                      }}
                      maxlength={MAX_ADDRESS}
                      required></textarea>
                  </div>
                </div>
              {:else}
                <div
                  class="pickup-info-box animate-fade-in"
                  role="region"
                  aria-label="Informasi Pengambilan di Gerai"
                >
                  <div class="pickup-info-icon">
                    <iconify-icon icon="lucide:store" aria-hidden="true"
                    ></iconify-icon>
                  </div>
                  <div class="pickup-info-content">
                    <strong>Lokasi Pengambilan Gerai Indah Bakery:</strong>
                    <p>
                      Jl. Kongsi No.2, Jayasampurna, Serang Baru, Cikarang, Jawa
                      Barat 17530.
                    </p>
                    <div class="pickup-timing-badge">
                      <iconify-icon icon="lucide:clock" aria-hidden="true"
                      ></iconify-icon>
                      <span
                        >Buka Setiap Hari: <strong
                          >06.00 &ndash; 21.00 WIB</strong
                        ></span
                      >
                    </div>
                  </div>
                </div>
              {/if}

              <div class="input-field">
                <div class="field-label-row">
                  <label for="f-note"
                    >Catatan Khusus untuk Toko (Opsional)</label
                  >
                  <span
                    class="char-counter"
                    class:near-limit={customerNote.length >= MAX_NOTE - 15}
                  >
                    {customerNote.length}/{Math.max(
                      0,
                      MAX_NOTE - customerNote.length,
                    )}
                  </span>
                </div>
                <div class="input-wrap">
                  <iconify-icon icon="lucide:pencil" aria-hidden="true"
                  ></iconify-icon>
                  <input
                    id="f-note"
                    type="text"
                    placeholder="Contoh: Tolong pisahkan donat cokelat, kirim sebelum jam 10 pagi..."
                    bind:value={customerNote}
                    maxlength={MAX_NOTE}
                  />
                </div>
              </div>
            </form>
          </section>
        </div>

        <!-- RIGHT COLUMN: Sticky Order Summary Card -->
        <aside class="checkout-right" aria-label="Ringkasan Pesanan">
          <div class="summary-card luxury-summary-card animate-card-enter">
            <div class="summary-top-glow" aria-hidden="true"></div>

            <div class="summary-header">
              <span class="summary-kicker">RINCIAN PEMBAYARAN</span>
              <h3 class="summary-head">Ringkasan Pesanan</h3>
            </div>

            <div class="summary-breakdown">
              <div class="breakdown-row">
                <span class="b-label">Subtotal ({$cartCount} item)</span>
                <span class="b-val">{formatRupiah($cartSubtotal)}</span>
              </div>

              <div class="summary-divider" aria-hidden="true"></div>

              <div class="total-section">
                <div class="total-main-row">
                  <span class="total-label">Total Pembayaran</span>
                  <span class="total-val">{formatRupiah($cartTotal)}</span>
                </div>
                <div class="total-subnote-wrap">
                  <iconify-icon
                    icon="lucide:info"
                    class="subnote-info-icon"
                    aria-hidden="true"
                  ></iconify-icon>
                  <small class="total-subnote"
                    >Belum termasuk ongkir kurir (jika ada)</small
                  >
                </div>
              </div>
            </div>

            <!-- WhatsApp Checkout CTA Button with Animated Light Sweep -->
            <button
              class="btn-checkout-wa pulse-shine-btn"
              on:click={handleCheckoutWhatsApp}
              aria-label="Pesan sekarang melalui WhatsApp resmi"
            >
              <div class="btn-shine-effect" aria-hidden="true"></div>
              <iconify-icon
                icon="fa6-brands:whatsapp"
                class="wa-btn-icon"
                aria-hidden="true"
              ></iconify-icon>
              <span class="btn-text-block">
                <span class="btn-main-title">Pesan Sekarang via WhatsApp</span>
              </span>
              <iconify-icon
                icon="lucide:arrow-right"
                class="wa-btn-arrow"
                aria-hidden="true"
              ></iconify-icon>
            </button>

            <!-- Continue Shopping Link -->
            <button
              class="btn-continue-shopping"
              on:click={() => router.navigate("products")}
              aria-label="Lanjut Belanja Menu Lainnya"
            >
              <iconify-icon icon="lucide:plus-circle" aria-hidden="true"
              ></iconify-icon>
              <span>Tambah Roti &amp; Donat Lainnya</span>
            </button>

            <!-- Trust Badges with Gold & Warm Accent -->
            <div class="checkout-guarantees">
              <div class="guarantee-item">
                <div class="guarantee-icon-box">
                  <iconify-icon
                    icon="lucide:shield-check"
                    class="text-accent"
                    aria-hidden="true"
                  ></iconify-icon>
                </div>
                <div>
                  <strong>Jaminan Resmi &bull; Resep Asli 2017</strong>
                  <p>Pesanan langsung diterima oleh tim gerai resmi</p>
                </div>
              </div>
              <div class="guarantee-item">
                <div class="guarantee-icon-box">
                  <iconify-icon
                    icon="lucide:croissant"
                    class="text-accent"
                    aria-hidden="true"
                  ></iconify-icon>
                </div>
                <div>
                  <strong>100% Halal &amp; Tanpa Bahan Pengawet</strong>
                  <p>Dipanggang hangat dari bahan bermutu tinggi</p>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    {/if}
  </main>
</div>

<style>
  /* =========================================================================
     CART PAGE — WORLD-CLASS ARTISANAL LUXURY & RESPONSIVE DESIGN SYSTEM
     ========================================================================= */

  .cart-page {
    background: #fcfaf6;
    min-height: 100vh;
    padding-bottom: 5rem;
    position: relative;
    overflow-x: hidden;
  }

  .luxury-container {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 1.5rem;
  }

  /* =========================================================================
     1. HERO HEADER WITH AMBIENT GLOW & SLEEK STEPPER
     ========================================================================= */

  .cart-header {
    position: relative;
    padding: 3rem 0 3.5rem;
    background: radial-gradient(
      ellipse at 50% -10%,
      #ffeedd 0%,
      #fff8f0 55%,
      #fcfaf6 100%
    );
    border-bottom: 1px solid rgba(232, 223, 209, 0.6);
    overflow: hidden;
  }

  .cart-ambient-glow {
    position: absolute;
    top: -80px;
    left: 50%;
    transform: translateX(-50%);
    width: 650px;
    height: 300px;
    background: radial-gradient(
      circle,
      rgba(234, 88, 12, 0.15) 0%,
      rgba(217, 119, 6, 0.05) 60%,
      transparent 80%
    );
    filter: blur(48px);
    pointer-events: none;
    z-index: 0;
  }

  .header-container {
    position: relative;
    z-index: 1;
  }

  .header-inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 1.75rem;
  }

  .header-top-bar {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .btn-back-catalog {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.22rem 0.75rem 0.22rem 0.3rem;
    border-radius: 9999px;
    background: #ffffff;
    border: 1px solid rgba(212, 163, 115, 0.4);
    color: #24140c;
    font-size: 0.76rem;
    font-weight: 600;
    cursor: pointer;
    box-shadow: 0 2px 6px rgba(42, 23, 14, 0.04);
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .back-icon-pill {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #fdf5ea;
    color: #c87a3e;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 0.75rem;
    transition: all 0.25s ease;
  }

  .btn-back-catalog:hover {
    background: #fffaf5;
    color: #c87a3e;
    border-color: #c87a3e;
    transform: translateX(-3px);
    box-shadow: 0 4px 14px rgba(200, 122, 62, 0.14);
  }

  .btn-back-catalog:hover .back-icon-pill {
    background: #c87a3e;
    color: #ffffff;
    transform: translateX(-2px);
  }

  .header-title-block {
    max-width: 640px;
    margin: 0 auto;
  }

  .header-title {
    font-family: "Playfair Display", Georgia, serif;
    font-size: 2.75rem;
    font-weight: 700;
    color: #24140c;
    line-height: 1.15;
    letter-spacing: -0.02em;
    margin-bottom: 0.75rem;
  }

  .header-desc {
    font-size: 1.02rem;
    color: #6e5c51;
    line-height: 1.6;
    margin: 0;
  }

  /* Stepper Capsule */
  .checkout-stepper-wrap {
    display: inline-flex;
    align-items: center;
    background: rgba(255, 255, 255, 0.96);
    backdrop-filter: blur(12px);
    border-radius: 9999px;
    padding: 0.65rem 1.6rem;
    border: 1px solid rgba(232, 223, 209, 0.9);
    box-shadow: 0 8px 24px rgba(42, 23, 14, 0.05);
    gap: 1.25rem;
  }

  .stepper-step {
    display: flex;
    align-items: center;
    gap: 0.65rem;
  }

  .step-circle {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.85rem;
    font-weight: 800;
    background: #f3ebdd;
    color: #7d6b60;
    position: relative;
    transition: all 0.3s ease;
  }

  .stepper-step.completed .step-circle {
    background: #16a34a;
    color: #ffffff;
  }

  .stepper-step.active .step-circle {
    background: #ea580c;
    color: #ffffff;
    box-shadow: 0 4px 12px rgba(234, 88, 12, 0.35);
  }

  .step-active-pulse {
    position: absolute;
    inset: -3px;
    border-radius: 50%;
    border: 2px solid #ea580c;
    opacity: 0.4;
    animation: pulseGlow 2s infinite;
  }

  .step-label {
    display: flex;
    flex-direction: column;
    text-align: left;
    line-height: 1.2;
  }

  .step-num {
    font-size: 0.65rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #9a6a4e;
  }

  .step-name {
    font-size: 0.86rem;
    font-weight: 700;
    color: #24140c;
  }

  .stepper-connector {
    width: 36px;
    height: 2px;
    background: #e8dfd1;
    border-radius: 9999px;
  }

  .stepper-connector.active {
    background: linear-gradient(90deg, #16a34a, #ea580c);
  }

  /* =========================================================================
     2. MAIN CHECKOUT LAYOUT
     ========================================================================= */

  .cart-content-wrapper {
    margin-top: 2.5rem;
  }

  .checkout-layout {
    display: grid;
    grid-template-columns: 1fr 410px;
    gap: 2.5rem;
    align-items: start;
  }

  .checkout-left {
    display: flex;
    flex-direction: column;
    gap: 2rem;
    min-width: 0;
  }

  .card-panel {
    background: #ffffff;
    border-radius: 28px;
    padding: 2.25rem;
    border: 1px solid rgba(232, 223, 209, 0.85);
    box-shadow: 0 16px 40px rgba(42, 23, 14, 0.04);
    position: relative;
    overflow: hidden;
  }

  .card-panel::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, #ea580c 0%, #d97706 50%, #f59e0b 100%);
  }

  .panel-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 1rem;
    padding-bottom: 1.5rem;
    margin-bottom: 1.5rem;
    border-bottom: 1px solid #f3ebdd;
    flex-wrap: wrap;
  }

  .panel-title-group {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .title-with-pill {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex-wrap: wrap;
  }

  .panel-title {
    font-family: "Playfair Display", Georgia, serif;
    font-size: 1.65rem;
    font-weight: 700;
    color: #24140c;
    margin: 0;
    display: inline-flex;
    align-items: center;
    gap: 0.65rem;
    flex-wrap: nowrap;
    white-space: nowrap;
  }

  .panel-title iconify-icon {
    flex-shrink: 0;
  }

  .panel-title span {
    white-space: nowrap;
  }

  .item-count-badge {
    padding: 0.25rem 0.75rem;
    border-radius: 9999px;
    background: #fff7ed;
    border: 1px solid rgba(234, 88, 12, 0.2);
    color: #ea580c;
    font-size: 0.76rem;
    font-weight: 800;
  }

  .panel-tagline {
    font-size: 0.86rem;
    color: #7d6b60;
    margin: 0;
  }

  .btn-clear-all {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.5rem 1rem;
    border-radius: 9999px;
    background: #fff5f5;
    border: 1px solid rgba(220, 38, 38, 0.2);
    color: #dc2626;
    font-size: 0.8rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .btn-clear-all:hover {
    background: #dc2626;
    color: #ffffff;
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(220, 38, 38, 0.2);
  }

  /* Cart Items List */
  .items-list {
    display: flex;
    flex-direction: column;
    gap: 1.1rem;
  }

  .cart-item-row {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    padding: 1.15rem;
    background: #fffdf9;
    border: 1px solid rgba(232, 223, 209, 0.75);
    border-radius: 20px;
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .cart-item-row:hover {
    background: #ffffff;
    border-color: #d4a373;
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(42, 23, 14, 0.06);
  }

  .item-img-frame {
    width: 86px;
    height: 86px;
    border-radius: 16px;
    overflow: hidden;
    background: #f6f1e8;
    flex-shrink: 0;
    border: 2px solid #ffffff;
    box-shadow: 0 4px 12px rgba(42, 23, 14, 0.08);
  }

  .item-img-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.4s ease;
  }

  .cart-item-row:hover .item-img-frame img {
    transform: scale(1.08);
  }

  .item-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    min-width: 0;
  }

  .item-title-row {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 0.75rem;
  }

  .item-meta {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
    min-width: 0;
  }

  .item-cat-tag {
    font-size: 0.68rem;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #ea580c;
  }

  .item-name {
    font-size: 1.05rem;
    font-weight: 700;
    color: #24140c;
    margin: 0;
    line-height: 1.25;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .btn-delete-item {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: #f8f5f0;
    border: 1px solid rgba(232, 223, 209, 0.6);
    color: #8c7a6e;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.85rem;
    cursor: pointer;
    flex-shrink: 0;
    transition: all 0.2s ease;
  }

  .btn-delete-item:hover {
    background: #fee2e2;
    color: #dc2626;
    border-color: rgba(220, 38, 38, 0.3);
    transform: scale(1.08);
  }

  .item-unit-price {
    font-size: 0.84rem;
    font-weight: 600;
    color: #7d6b60;
  }

  .item-bottom-controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
    margin-top: 0.25rem;
  }

  /* Stepper */
  .stepper {
    display: inline-flex;
    align-items: center;
    background: #ffffff;
    border: 1.5px solid #e8dfd1;
    border-radius: 9999px;
    overflow: hidden;
    box-shadow: 0 2px 6px rgba(42, 23, 14, 0.04);
  }

  .step-btn {
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #fdfbf7;
    color: #24140c;
    font-size: 1.1rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.2s ease;
    border: none;
  }

  .step-btn:hover:not(:disabled) {
    background: #ea580c;
    color: #ffffff;
  }

  .step-btn:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }

  .step-input {
    width: 44px;
    text-align: center;
    font-size: 0.92rem;
    font-weight: 800;
    color: #24140c;
    border: none;
    background: transparent;
    -moz-appearance: textfield;
    appearance: textfield;
  }

  .step-input::-webkit-outer-spin-button,
  .step-input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  .item-subtotal-val {
    display: flex;
    align-items: baseline;
    gap: 0.5rem;
  }

  .subtotal-label {
    font-size: 0.74rem;
    color: #8c7a6e;
    text-transform: uppercase;
    font-weight: 600;
  }

  .subtotal-number {
    font-size: 1.08rem;
    font-weight: 800;
    color: #ea580c;
  }

  /* Upsell Strip */
  .cart-upsell-strip {
    margin-top: 1.75rem;
    padding-top: 1.5rem;
    border-top: 1px dashed #e8dfd1;
  }

  .upsell-strip-header {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.88rem;
    font-weight: 700;
    color: #24140c;
    margin-bottom: 1rem;
  }

  .upsell-mini-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 0.85rem;
  }

  .upsell-mini-card {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.65rem 0.85rem;
    border-radius: 16px;
    background: #fffdf9;
    border: 1px solid #e8dfd1;
    transition: all 0.25s ease;
  }

  .upsell-mini-card:hover {
    background: #ffffff;
    border-color: #ea580c;
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(42, 23, 14, 0.06);
  }

  .upsell-thumb {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    object-fit: cover;
    flex-shrink: 0;
  }

  .upsell-details {
    flex: 1;
    min-width: 0;
  }

  .upsell-name {
    font-size: 0.82rem;
    font-weight: 700;
    color: #24140c;
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .upsell-price {
    font-size: 0.78rem;
    font-weight: 800;
    color: #ea580c;
  }

  .btn-mini-add {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    background: #ffedd5;
    color: #ea580c;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.82rem;
    cursor: pointer;
    flex-shrink: 0;
    transition: all 0.2s ease;
    border: none;
  }

  .btn-mini-add:hover {
    background: #ea580c;
    color: #ffffff;
    transform: scale(1.1);
  }

  .btn-mini-add.added {
    background: #16a34a;
    color: #ffffff;
  }

  /* =========================================================================
     3. FORM PANEL & DELIVERY TOGGLES
     ========================================================================= */

  .method-fieldset {
    border: none;
    padding: 0;
    margin: 0 0 1.5rem 0;
    width: 100%;
    min-width: 0;
    box-sizing: border-box;
  }

  .method-legend {
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: #9a6a4e;
    margin-bottom: 0.85rem;
    display: block;
  }

  .method-selector {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 0.85rem;
    align-items: stretch;
  }

  .method-option {
    cursor: pointer;
    position: relative;
    display: flex;
    height: 100%;
  }

  .method-option input {
    position: absolute;
    opacity: 0;
    pointer-events: none;
  }

  .method-card {
    display: flex;
    align-items: center;
    gap: 0.85rem;
    padding: 0.95rem 1.05rem;
    border-radius: 20px;
    background: #fffdf9;
    border: 2px solid #e8dfd1;
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    position: relative;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-width: 0;
  }

  .method-option:hover .method-card {
    border-color: #d4a373;
    background: #ffffff;
  }

  .method-option.selected .method-card {
    border-color: #ea580c;
    background: #fff7ed;
    box-shadow: 0 8px 24px rgba(234, 88, 12, 0.1);
  }

  .method-icon-bubble {
    width: 42px;
    height: 42px;
    border-radius: 13px;
    background: #ffffff;
    color: #7d6b60;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    flex-shrink: 0;
    box-shadow: 0 2px 6px rgba(42, 23, 14, 0.04);
    transition: all 0.25s ease;
  }

  .method-option.selected .method-icon-bubble {
    background: #ea580c;
    color: #ffffff;
  }

  .method-text {
    flex: 1;
    min-width: 0;
  }

  .method-top-line {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.45rem;
    margin-bottom: 0.25rem;
    width: 100%;
    min-width: 0;
  }

  .method-top-line strong {
    font-size: 0.9rem;
    color: #24140c;
    white-space: nowrap;
    letter-spacing: -0.01em;
  }

  .delivery-time-chip,
  .pickup-time-chip {
    font-size: 0.65rem;
    font-weight: 800;
    padding: 0.18rem 0.55rem;
    border-radius: 9999px;
    background: #ffedd5;
    color: #c2410c;
    border: 1px solid rgba(234, 88, 12, 0.18);
    white-space: nowrap;
    flex-shrink: 0;
    box-shadow: 0 1px 3px rgba(234, 88, 12, 0.08);
  }

  .method-text small {
    display: block;
    font-size: 0.76rem;
    color: #7d6b60;
    line-height: 1.3;
  }

  .method-radio-indicator {
    width: 20px;
    height: 20px;
    border-radius: 50%;
    border: 2px solid #d4a373;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: all 0.2s ease;
  }

  .method-option.selected .method-radio-indicator {
    border-color: #ea580c;
    background: #ea580c;
    box-shadow: inset 0 0 0 3px #ffffff;
  }

  /* Form Inputs */
  .order-form {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
  }

  .form-row-2 {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
  }

  .input-field {
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
  }

  .field-label-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }

  .input-field label {
    font-size: 0.84rem;
    font-weight: 700;
    color: #24140c;
    margin: 0;
  }

  .input-field label .req {
    color: #dc2626;
  }

  .char-counter {
    font-size: 0.72rem;
    font-weight: 600;
    color: #9a8a7e;
    letter-spacing: 0.02em;
    font-variant-numeric: tabular-nums;
    transition: color 0.2s ease;
  }

  .char-counter.near-limit {
    color: #ea580c;
    font-weight: 700;
  }

  .input-wrap {
    position: relative;
    display: flex;
    align-items: center;
  }

  .input-wrap iconify-icon {
    position: absolute;
    left: 1.1rem;
    color: #9a6a4e;
    font-size: 1.1rem;
    pointer-events: none;
    transition: color 0.25s ease;
  }

  .input-wrap .wa-input-icon {
    color: #16a34a;
  }

  .input-wrap input,
  .input-wrap textarea {
    width: 100%;
    box-sizing: border-box;
    padding: 0.85rem 1rem 0.85rem 2.85rem;
    border-radius: 16px;
    border: 1.5px solid #e8dfd1;
    background: #fffdf9;
    font-family: inherit;
    font-size: 0.94rem;
    color: #24140c;
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .input-wrap input:focus,
  .input-wrap textarea:focus {
    outline: none;
    border-color: #ea580c;
    background: #ffffff;
    box-shadow: 0 0 0 4px rgba(234, 88, 12, 0.12);
  }

  .input-wrap textarea {
    padding-top: 0.9rem;
    resize: vertical;
    min-height: 80px;
  }

  .input-wrap.textarea-wrap iconify-icon {
    top: 1rem;
  }

  /* Form Field Validation Error Highlight & Gentle Shake */
  .input-wrap.has-error input,
  .input-wrap.has-error textarea {
    border-color: #dc2626 !important;
    background: #fff8f8 !important;
    box-shadow: 0 0 0 4px rgba(220, 38, 38, 0.16) !important;
    animation: field-shake 0.4s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
  }

  .input-wrap.has-error iconify-icon {
    color: #dc2626 !important;
  }

  @keyframes field-shake {
    10%,
    90% {
      transform: translate3d(-1px, 0, 0);
    }
    20%,
    80% {
      transform: translate3d(2px, 0, 0);
    }
    30%,
    50%,
    70% {
      transform: translate3d(-3px, 0, 0);
    }
    40%,
    60% {
      transform: translate3d(3px, 0, 0);
    }
  }

  .pickup-info-box {
    display: flex;
    gap: 0.9rem;
    padding: 1rem 1.15rem;
    border-radius: 16px;
    background: #fff7ed;
    border: 1.5px solid rgba(234, 88, 12, 0.22);
    align-items: flex-start;
  }

  .pickup-info-icon {
    width: 38px;
    height: 38px;
    border-radius: 11px;
    background: #ea580c;
    color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.15rem;
    flex-shrink: 0;
  }

  .pickup-info-content strong {
    display: block;
    font-size: 0.9rem;
    color: #24140c;
    margin-bottom: 0.2rem;
  }

  .pickup-info-content p {
    font-size: 0.82rem;
    color: #6e5c51;
    line-height: 1.45;
    margin: 0 0 0.45rem;
  }

  .pickup-timing-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.76rem;
    color: #c2410c;
    background: #ffedd5;
    padding: 0.22rem 0.65rem;
    border-radius: 9999px;
  }

  .form-error-alert {
    display: flex;
    align-items: center;
    gap: 0.65rem;
    padding: 0.9rem 1.25rem;
    border-radius: 16px;
    background: #fef2f2;
    border: 1.5px solid #f87171;
    color: #b91c1c;
    font-size: 0.88rem;
    font-weight: 700;
    margin-bottom: 1.25rem;
  }

  /* =========================================================================
     4. RIGHT COLUMN: STICKY ORDER SUMMARY CARD
     ========================================================================= */

  .checkout-right {
    position: sticky;
    top: 90px;
  }

  .luxury-summary-card {
    background: linear-gradient(180deg, #ffffff 0%, #fffdf9 100%);
    border-radius: 28px;
    padding: 2.25rem;
    border: 1px solid rgba(232, 223, 209, 0.85);
    box-shadow: 0 20px 48px rgba(42, 23, 14, 0.08);
    position: relative;
    overflow: hidden;
  }

  .summary-top-glow {
    position: absolute;
    top: -50px;
    right: -50px;
    width: 180px;
    height: 180px;
    background: radial-gradient(
      circle,
      rgba(234, 88, 12, 0.18) 0%,
      transparent 70%
    );
    filter: blur(28px);
    pointer-events: none;
  }

  .summary-header {
    margin-bottom: 1.5rem;
    padding-bottom: 1.25rem;
    border-bottom: 1px solid #f3ebdd;
  }

  .summary-kicker {
    font-size: 0.68rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: #ea580c;
    display: block;
    margin-bottom: 0.25rem;
  }

  .summary-head {
    font-family: "Playfair Display", Georgia, serif;
    font-size: 1.75rem;
    font-weight: 700;
    color: #24140c;
    margin: 0;
  }

  .summary-breakdown {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-bottom: 1.75rem;
  }

  .breakdown-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .b-label {
    font-size: 0.92rem;
    color: #6e5c51;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .b-val {
    font-size: 0.96rem;
    font-weight: 700;
    color: #24140c;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .summary-divider {
    height: 1px;
    background: #e8dfd1;
    margin: 0.5rem 0;
  }

  .total-section {
    padding-top: 0.85rem;
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  .total-main-row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 0.75rem;
  }

  .total-label {
    font-size: 1.15rem;
    font-weight: 800;
    color: #24140c;
    letter-spacing: -0.01em;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .total-subnote-wrap {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    color: #8c7a6e;
    line-height: 1.35;
  }

  .subnote-info-icon {
    font-size: 0.82rem;
    color: #b59f90;
    flex-shrink: 0;
  }

  .total-subnote {
    font-size: 0.76rem;
    color: #8c7a6e;
    line-height: 1.35;
  }

  .total-val {
    font-family: "Playfair Display", Georgia, serif;
    font-size: 1.85rem;
    font-weight: 700;
    color: #ea580c;
    line-height: 1;
    white-space: nowrap;
    flex-shrink: 0;
    text-align: right;
  }

  /* WhatsApp Hero CTA Button with Sweeping Shine */
  .btn-checkout-wa {
    width: 100%;
    padding: 1.1rem 1.5rem;
    border-radius: 20px;
    background: linear-gradient(135deg, #25d366 0%, #128c7e 100%);
    color: #ffffff;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 1rem;
    position: relative;
    overflow: hidden;
    box-shadow: 0 10px 28px rgba(37, 211, 102, 0.35);
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    animation: pulseAura 3s ease-in-out infinite;
  }

  .btn-checkout-wa:hover {
    transform: translateY(-3px);
    box-shadow: 0 14px 36px rgba(37, 211, 102, 0.45);
  }

  .btn-checkout-wa:active {
    transform: translateY(-1px);
  }

  .btn-shine-effect {
    position: absolute;
    top: 0;
    left: -120%;
    width: 60%;
    height: 100%;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.4),
      transparent
    );
    transform: skewX(-20deg);
    animation: shineSweep 3.5s infinite;
  }

  @keyframes shineSweep {
    0% {
      left: -120%;
    }
    40% {
      left: 160%;
    }
    100% {
      left: 160%;
    }
  }

  .wa-btn-icon {
    font-size: 1.85rem;
    flex-shrink: 0;
  }

  .btn-text-block {
    flex: 1;
    display: flex;
    flex-direction: column;
    text-align: left;
    line-height: 1.25;
  }

  .btn-main-title {
    font-size: 1.05rem;
    font-weight: 800;
  }

  .wa-btn-arrow {
    font-size: 1.25rem;
    flex-shrink: 0;
    transition: transform 0.25s ease;
  }

  .btn-checkout-wa:hover .wa-btn-arrow {
    transform: translateX(4px);
  }

  .btn-continue-shopping {
    width: 100%;
    margin-top: 0.9rem;
    padding: 0.85rem 1rem;
    border-radius: 16px;
    background: transparent;
    border: 1.5px solid #e8dfd1;
    color: #5c4a3e;
    font-size: 0.88rem;
    font-weight: 700;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    transition: all 0.25s ease;
  }

  .btn-continue-shopping:hover {
    border-color: #ea580c;
    color: #ea580c;
    background: #fff7ed;
  }

  /* Guarantees */
  .checkout-guarantees {
    margin-top: 1.75rem;
    padding-top: 1.5rem;
    border-top: 1px dashed #e8dfd1;
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
  }

  .guarantee-item {
    display: flex;
    align-items: flex-start;
    gap: 0.85rem;
  }

  .guarantee-icon-box {
    width: 32px;
    height: 32px;
    border-radius: 10px;
    background: #fff7ed;
    border: 1px solid rgba(234, 88, 12, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1rem;
    flex-shrink: 0;
  }

  .guarantee-item strong {
    display: block;
    font-size: 0.82rem;
    color: #24140c;
    margin-bottom: 0.15rem;
  }

  .guarantee-item p {
    font-size: 0.74rem;
    color: #7d6b60;
    margin: 0;
    line-height: 1.3;
  }

  /* =========================================================================
     5. EMPTY STATE & SUCCESS STATE
     ========================================================================= */

  .empty-cart-showcase {
    display: flex;
    flex-direction: column;
    gap: 3.5rem;
  }

  .empty-hero-card {
    background: #ffffff;
    border-radius: 32px;
    padding: 3.5rem 2rem;
    border: 1px solid rgba(232, 223, 209, 0.85);
    box-shadow: 0 20px 48px rgba(42, 23, 14, 0.05);
    text-align: center;
    max-width: 680px;
    margin: 0 auto;
    position: relative;
    overflow: hidden;
  }

  .empty-hero-glow {
    position: absolute;
    top: -60px;
    left: 50%;
    transform: translateX(-50%);
    width: 350px;
    height: 200px;
    background: radial-gradient(
      circle,
      rgba(234, 88, 12, 0.15) 0%,
      transparent 70%
    );
    filter: blur(36px);
  }

  .empty-icon-wrap {
    width: 76px;
    height: 76px;
    border-radius: 24px;
    background: #fff7ed;
    border: 2px solid rgba(234, 88, 12, 0.2);
    color: #ea580c;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2.25rem;
    margin: 0 auto 1.25rem;
  }

  .state-badge {
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.1em;
    color: #ea580c;
    text-transform: uppercase;
    display: block;
    margin-bottom: 0.5rem;
  }

  .empty-title {
    font-family: "Playfair Display", Georgia, serif;
    font-size: 2.25rem;
    color: #24140c;
    margin-bottom: 0.85rem;
  }

  .empty-desc {
    font-size: 0.98rem;
    color: #6e5c51;
    max-width: 480px;
    margin: 0 auto 2rem;
    line-height: 1.6;
  }

  .btn-state-primary {
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    padding: 1rem 2.25rem;
    border-radius: 9999px;
    background: linear-gradient(135deg, #ea580c 0%, #d97706 100%);
    color: #ffffff;
    font-size: 0.98rem;
    font-weight: 800;
    cursor: pointer;
    box-shadow: 0 10px 24px rgba(234, 88, 12, 0.3);
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .btn-state-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 32px rgba(234, 88, 12, 0.4);
  }

  .btn-state-secondary {
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    padding: 0.9rem 1.85rem;
    border-radius: 9999px;
    background: #ffffff;
    border: 1.5px solid #e8dfd1;
    color: #3d2214;
    font-size: 0.95rem;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.25s ease;
  }

  .btn-state-secondary:hover {
    border-color: #ea580c;
    color: #ea580c;
  }

  .quick-rec-header {
    margin-bottom: 1.75rem;
  }

  .eyebrow-tag {
    font-size: 0.72rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    color: #ea580c;
    display: block;
    margin-bottom: 0.35rem;
  }

  .quick-rec-title {
    font-family: "Playfair Display", Georgia, serif;
    font-size: 1.85rem;
    color: #24140c;
    margin: 0;
  }

  .quick-rec-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 1.25rem;
  }

  .quick-rec-card {
    background: #ffffff;
    border-radius: 20px;
    border: 1px solid #e8dfd1;
    overflow: hidden;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .quick-rec-card:hover {
    transform: translateY(-4px);
    border-color: #ea580c;
    box-shadow: 0 12px 28px rgba(42, 23, 14, 0.08);
  }

  .quick-rec-media {
    position: relative;
    width: 100%;
    aspect-ratio: 4 / 3;
    border-radius: 14px;
    overflow: hidden;
    background: #f6f1e8;
  }

  .quick-rec-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .quick-rec-badge {
    position: absolute;
    top: 8px;
    left: 8px;
    font-size: 0.65rem;
    font-weight: 800;
    padding: 0.2rem 0.5rem;
    border-radius: 6px;
    background: #ea580c;
    color: #ffffff;
  }

  .quick-rec-cat {
    font-size: 0.68rem;
    font-weight: 800;
    color: #ea580c;
    text-transform: uppercase;
  }

  .quick-rec-name {
    font-size: 1rem;
    font-weight: 700;
    color: #24140c;
    margin: 0.15rem 0 0.35rem;
  }

  .quick-rec-price {
    font-size: 0.94rem;
    font-weight: 800;
    color: #c2410c;
    display: block;
  }

  .btn-quick-add {
    width: 100%;
    padding: 0.75rem 1rem;
    border-radius: 12px;
    background: #fff7ed;
    border: 1px solid rgba(234, 88, 12, 0.25);
    color: #ea580c;
    font-weight: 800;
    font-size: 0.88rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    transition: all 0.2s ease;
  }

  .btn-quick-add:hover {
    background: #ea580c;
    color: #ffffff;
    transform: translateY(-1px);
  }

  /* Success State Card */
  .state-card.success-card {
    background: #ffffff;
    border-radius: 32px;
    padding: 4rem 2rem;
    border: 1.5px solid #86efac;
    box-shadow: 0 20px 48px rgba(34, 197, 94, 0.1);
    text-align: center;
    max-width: 640px;
    margin: 0 auto;
    position: relative;
    overflow: hidden;
  }

  .state-icon-wrap.success-icon {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: #dcfce7;
    border: 3px solid #86efac;
    color: #16a34a;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2.5rem;
    margin: 0 auto 1.5rem;
  }

  .state-title {
    font-family: "Playfair Display", Georgia, serif;
    font-size: 2.2rem;
    color: #24140c;
    margin-bottom: 0.85rem;
  }

  .state-desc {
    font-size: 1rem;
    color: #6e5c51;
    line-height: 1.6;
    margin-bottom: 2rem;
  }

  .state-action-btns {
    display: flex;
    justify-content: center;
    gap: 1rem;
    flex-wrap: wrap;
  }

  /* =========================================================================
     6. FLAWLESS RESPONSIVE MEDIA QUERIES (DESKTOP, TABLET & MOBILE)
     ========================================================================= */

  @media (max-width: 1024px) {
    .checkout-layout {
      grid-template-columns: 1fr;
      gap: 2rem;
    }

    .checkout-right {
      position: static;
      width: 100%;
    }

    .luxury-summary-card {
      max-width: 100%;
      margin: 0;
      width: 100%;
      box-sizing: border-box;
    }
  }

  @media (max-width: 768px) {
    .cart-header {
      padding: 2.25rem 0 2.5rem;
    }

    .header-top-bar {
      flex-direction: row;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
      width: 100%;
    }

    .header-title {
      font-size: clamp(1.4rem, 5.5vw, 2rem);
      word-break: break-word;
      line-height: 1.25;
    }

    .header-desc {
      font-size: 0.88rem;
    }

    /* Horizontal Compact Stepper on Mobile/Tablet */
    .checkout-stepper-wrap {
      padding: 0.45rem 0.8rem;
      gap: 0.45rem;
      width: auto;
      max-width: 100%;
      justify-content: center;
    }

    .stepper-connector {
      width: 20px;
      flex: 0 0 20px;
    }

    .step-label {
      display: none;
    }

    .empty-hero-card {
      padding: 1.75rem 1.15rem;
      border-radius: 20px;
    }

    .empty-icon-wrap {
      width: 52px;
      height: 52px;
      border-radius: 16px;
      font-size: 1.5rem;
      margin-bottom: 0.85rem;
    }

    .empty-title {
      font-size: clamp(1.2rem, 4.5vw, 1.45rem);
      line-height: 1.25;
      max-width: 290px;
      margin: 0 auto 0.55rem;
      word-break: break-word;
    }

    .empty-desc {
      font-size: 0.84rem;
      margin-bottom: 1.2rem;
    }

    .btn-state-primary {
      width: 100%;
      justify-content: center;
      padding: 0.8rem 1.15rem;
      font-size: 0.88rem;
    }

    .quick-rec-title {
      font-size: clamp(1.2rem, 4.5vw, 1.4rem);
      word-break: break-word;
    }

    .quick-rec-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0.65rem;
      width: 100%;
      box-sizing: border-box;
    }

    .quick-rec-card {
      padding: 0.6rem;
      border-radius: 13px;
      gap: 0.45rem;
    }

    .quick-rec-name {
      font-size: 0.82rem;
      line-height: 1.22;
      margin: 0.1rem 0 0.15rem;
    }

    .quick-rec-price {
      font-size: 0.8rem;
    }

    .btn-quick-add {
      padding: 0.48rem 0.6rem;
      font-size: 0.75rem;
      border-radius: 9px;
    }

    .luxury-container {
      padding: 0 1rem;
    }

    .card-panel {
      padding: 1.25rem 1rem;
      border-radius: 20px;
      box-sizing: border-box;
      width: 100%;
      min-width: 0;
    }

    .method-selector {
      grid-template-columns: 1fr;
      min-width: 0;
      width: 100%;
    }

    .method-card {
      padding: 0.95rem 1.05rem;
      gap: 0.85rem;
    }

    .pickup-info-box {
      padding: 0.85rem 1rem;
      gap: 0.75rem;
      border-radius: 14px;
      align-items: flex-start;
    }

    .pickup-info-icon {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      font-size: 1.05rem;
    }

    .pickup-info-content strong {
      font-size: 0.86rem;
      line-height: 1.3;
      margin-bottom: 0.2rem;
    }

    .pickup-info-content p {
      font-size: 0.78rem;
      line-height: 1.4;
      margin: 0 0 0.4rem;
    }

    .pickup-timing-badge {
      font-size: 0.72rem;
      padding: 0.2rem 0.6rem;
      gap: 0.35rem;
      border-radius: 9999px;
    }

    .form-row-2 {
      grid-template-columns: 1fr;
      min-width: 0;
      width: 100%;
    }
  }

  @media (max-width: 480px) {
    .luxury-container {
      padding: 0 0.75rem;
    }

    .card-panel {
      padding: 1.15rem 0.85rem;
      border-radius: 18px;
      box-sizing: border-box;
      width: 100%;
      min-width: 0;
    }

    .panel-header {
      padding-bottom: 1rem;
      margin-bottom: 1.15rem;
    }

    .panel-title {
      font-size: clamp(1.05rem, 4.4vw, 1.25rem);
      flex-wrap: nowrap;
      white-space: nowrap;
      gap: 0.45rem;
      align-items: center;
    }

    .panel-title iconify-icon {
      font-size: 1.15rem;
      flex-shrink: 0;
    }

    .panel-title span {
      white-space: nowrap;
    }

    .method-card {
      padding: 0.8rem 0.85rem;
      gap: 0.7rem;
      border-radius: 13px;
      box-sizing: border-box;
      width: 100%;
      min-width: 0;
    }

    .method-icon-bubble {
      width: 34px;
      height: 34px;
      font-size: 1rem;
      border-radius: 10px;
    }

    .pickup-info-box {
      padding: 0.75rem 0.85rem;
      gap: 0.65rem;
      border-radius: 13px;
      align-items: flex-start;
    }

    .pickup-info-icon {
      width: 30px;
      height: 30px;
      border-radius: 8px;
      font-size: 0.95rem;
    }

    .pickup-info-content strong {
      font-size: 0.82rem;
      line-height: 1.25;
      margin-bottom: 0.15rem;
    }

    .pickup-info-content p {
      font-size: 0.75rem;
      line-height: 1.35;
      margin: 0 0 0.35rem;
    }

    .pickup-timing-badge {
      font-size: 0.68rem;
      padding: 0.16rem 0.5rem;
      gap: 0.3rem;
      border-radius: 9999px;
    }

    .method-top-line {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.4rem;
      margin-bottom: 0.2rem;
      width: 100%;
      min-width: 0;
    }

    .method-top-line strong {
      font-size: 0.88rem;
      white-space: nowrap;
    }

    .delivery-time-chip,
    .pickup-time-chip {
      font-size: 0.64rem;
      padding: 0.15rem 0.5rem;
    }

    .input-wrap input,
    .input-wrap textarea {
      padding: 0.75rem 0.75rem 0.75rem 2.5rem;
      font-size: 0.88rem;
      border-radius: 14px;
      box-sizing: border-box;
      width: 100%;
      min-width: 0;
    }

    .input-wrap iconify-icon {
      left: 0.85rem;
      font-size: 1.05rem;
    }

    .cart-page {
      padding-bottom: 4rem;
    }

    .cart-header {
      padding: 1.75rem 0 2rem;
    }

    .header-title {
      font-size: 1.85rem;
    }

    /* Keep Cart Item Rows Compact Horizontal on Mobile (Not tall blocks!) */
    .cart-item-row {
      padding: 0.85rem;
      gap: 0.85rem;
    }

    .item-img-frame {
      width: 72px;
      height: 72px;
      border-radius: 12px;
    }

    .item-name {
      font-size: 0.96rem;
    }

    .item-unit-price {
      font-size: 0.78rem;
    }

    .item-bottom-controls {
      margin-top: 0.15rem;
      gap: 0.5rem;
    }

    .step-btn {
      width: 28px;
      height: 28px;
      font-size: 0.95rem;
    }

    .step-input {
      width: 36px;
      font-size: 0.86rem;
    }

    .subtotal-number {
      font-size: 0.96rem;
    }

    .luxury-summary-card {
      padding: 1.6rem 1.25rem;
      border-radius: 22px;
    }

    .total-section {
      padding-top: 0.7rem;
      gap: 0.3rem;
    }

    .total-label {
      font-size: 1.05rem;
    }

    .total-val {
      font-size: clamp(1.4rem, 5.5vw, 1.65rem);
      white-space: nowrap;
      flex-shrink: 0;
    }

    .total-subnote-wrap {
      gap: 0.35rem;
    }

    .total-subnote {
      font-size: 0.73rem;
    }

    .btn-checkout-wa {
      padding: 1rem 1.25rem;
    }

    .btn-main-title {
      font-size: 0.95rem;
    }
  }
</style>

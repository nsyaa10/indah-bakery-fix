<script>
  import Navbar from "./components/Navbar.svelte";
  import Footer from "./components/Footer.svelte";
  import Home from "./pages/Home.svelte";
  import Products from "./pages/Products.svelte";
  import Cart from "./pages/Cart.svelte";
  import About from "./pages/About.svelte";
  import { router } from "./stores/router.js";
  import { fade } from "svelte/transition";
</script>

<div class="app-layout">
  <Navbar />

  <main class="main-content">
    {#key $router}
      <div in:fade={{ duration: 220, delay: 20 }} class="page-transition-wrap">
        {#if $router === "home"}
          <Home />
        {:else if $router === "products"}
          <Products />
        {:else if $router === "cart"}
          <Cart />
        {:else if $router === "about"}
          <About />
        {:else}
          <Home />
        {/if}
      </div>
    {/key}
  </main>

  <Footer />
</div>

<style>
  .app-layout {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
    overflow-x: hidden;
  }

  .main-content {
    flex-grow: 1;
    position: relative;
  }

  .page-transition-wrap {
    width: 100%;
    min-height: 100%;
  }
</style>

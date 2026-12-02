import { writable } from 'svelte/store';

const STORAGE_KEY = 'indah_bakery_favorites';

function getInitialFavorites() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function createFavoritesStore() {
  const { subscribe, set, update } = writable(getInitialFavorites());

  subscribe((ids) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
    } catch (e) {
      console.error('Gagal menyimpan favorit ke localStorage', e);
    }
  });

  return {
    subscribe,
    toggle: (productId) => {
      if (!productId) return;
      update((ids) =>
        ids.includes(productId)
          ? ids.filter((id) => id !== productId)
          : [...ids, productId]
      );
    },
    clear: () => set([])
  };
}

export const favorites = createFavoritesStore();

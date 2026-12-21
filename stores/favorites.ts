import { defineStore } from 'pinia';
import type { Product } from '../types';

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({
    items: [] as Product[],
  }),
  getters: {
    count: (state): number => state.items.length,
    isFavorite: (state) => {
      return (productId: string): boolean => state.items.some((item) => item.id === productId);
    },
  },
  actions: {
    toggleFavorite(product: Product) {
      const index = this.items.findIndex((item) => item.id === product.id);
      if (index > -1) {
        this.items.splice(index, 1);
      } else {
        this.items.push(product);
      }
    },
    removeFavorite(productId: string) {
      this.items = this.items.filter((item) => item.id !== productId);
    },
    clearFavorites() {
      this.items = [];
    },
  },
});
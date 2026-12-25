import { defineStore } from 'pinia';
import type { CartItem } from '../types';

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[],
  }),
  getters: {
    totalItems: (state): number =>
      state.items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: (state): number =>
      state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    totalPrice: (state): number =>
      state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    isEmpty: (state): boolean => state.items.length === 0,
  },
  actions: {
    addItem(newItem: Omit<CartItem, 'quantity'>, quantity = 1) {
      const existing = this.items.find(
        (i) => i.productId === newItem.productId && i.size === newItem.size && i.color === newItem.color
      );
      if (existing) {
        existing.quantity += quantity;
      } else {
        this.items.push({ ...newItem, quantity });
      }
    },
    updateQuantity(productId: string, size: string | number, color: string, quantity: number) {
      const item = this.items.find(
        (i) => i.productId === productId && i.size === size && i.color === color
      );
      if (!item) return;
      if (quantity <= 0) {
        this.removeItem(productId, size, color);
      } else {
        item.quantity = quantity;
      }
    },
    removeItem(productId: string, size: string | number, color: string) {
      this.items = this.items.filter(
        (i) => !(i.productId === productId && i.size === size && i.color === color)
      );
    },
    clearCart() {
      this.items = [];
    },
  },
});
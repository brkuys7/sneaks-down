import { defineStore } from 'pinia';
import type { Address, UserProfile } from '../types';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as UserProfile | null,
    addresses: [] as Address[],
    loading: false,
    authReady: false,
  }),
  getters: {
    isAuthenticated: (state): boolean => Boolean(state.user),
    defaultAddress: (state): Address | null =>
      state.addresses.find((a) => a.isDefault) || state.addresses[0] || null,
  },
  actions: {
    setUser(user: UserProfile | null) {
      this.user = user;
      this.authReady = true;
    },
    setAddresses(addresses: Address[]) {
      this.addresses = addresses;
    },
    addAddress(address: Address) {
      if (address.isDefault) {
        this.addresses = this.addresses.map((a) => ({ ...a, isDefault: false }));
      }
      this.addresses.push(address);
    },
    removeAddress(addressId: string) {
      this.addresses = this.addresses.filter((a) => a.id !== addressId);
    },
    logout() {
      this.user = null;
      this.addresses = [];
    },
  },
});
import { defineStore } from 'pinia';
import type { Address, UserProfile } from '../types';

interface LoginPayload {
  email: string;
  name?: string;
}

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
    login(payload: LoginPayload) {
      this.loading = true;
      try {
       const profile = {
          uid: `demo-${Date.now()}`,
          email: payload.email.trim(),
          displayName: payload.name?.trim() || payload.email.split('@')[0] || 'Kullanıcı',
          name: payload.name?.trim() || payload.email.split('@')[0] || 'Kullanıcı',
          createdAt: new Date().toISOString(),
        } as UserProfile;

        this.user = profile;
        this.authReady = true;

        if (import.meta.client) {
          localStorage.setItem('sneaks_user', JSON.stringify(profile));
        }
        return profile;
      } finally {
        this.loading = false;
      }
    },
    register(payload: LoginPayload) {
      return this.login(payload);
    },
    restoreSession() {
      if (!import.meta.client) return;
      const saved = localStorage.getItem('sneaks_user');
      if (saved) {
        try {
          this.user = JSON.parse(saved) as UserProfile;
        } catch {
          localStorage.removeItem('sneaks_user');
        }
      }
      this.authReady = true;
    },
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
      if (import.meta.client) {
        localStorage.removeItem('sneaks_user');
      }
    },
  },
});
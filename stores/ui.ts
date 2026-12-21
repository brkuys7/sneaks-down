import { defineStore } from 'pinia';

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

export const useUiStore = defineStore('ui', {
  state: () => ({
    isMiniCartOpen: false,
    isMobileMenuOpen: false,
    isFilterDrawerOpen: false,
    isLoginModalOpen: false,
    isAddressModalOpen: false,
    quickViewProductSlug: null as string | null,
    toasts: [] as ToastMessage[],
  }),
  actions: {
    toggleMiniCart(open?: boolean) {
      this.isMiniCartOpen = open !== undefined ? open : !this.isMiniCartOpen;
    },
    toggleMobileMenu(open?: boolean) {
      this.isMobileMenuOpen = open !== undefined ? open : !this.isMobileMenuOpen;
    },
    toggleFilterDrawer(open?: boolean) {
      this.isFilterDrawerOpen = open !== undefined ? open : !this.isFilterDrawerOpen;
    },
    toggleLoginModal(open?: boolean) {
      this.isLoginModalOpen = open !== undefined ? open : !this.isLoginModalOpen;
    },
    toggleAddressModal(open?: boolean) {
      this.isAddressModalOpen = open !== undefined ? open : !this.isAddressModalOpen;
    },
    openQuickView(slug: string) {
      this.quickViewProductSlug = slug;
    },
    closeQuickView() {
      this.quickViewProductSlug = null;
    },
    showToast(message: string, type: ToastMessage['type'] = 'info') {
      const id = Date.now();
      this.toasts.push({ id, message, type });
      setTimeout(() => {
        this.removeToast(id);
      }, 3000);
    },
    removeToast(id: number) {
      this.toasts = this.toasts.filter((t) => t.id !== id);
    },
  },
});
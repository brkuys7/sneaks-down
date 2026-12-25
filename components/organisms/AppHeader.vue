<script setup lang="ts">
import { useAuthStore } from '../../stores/auth';
import { useCartStore } from '../../stores/cart';
import { useFavoritesStore } from '../../stores/favorites';
import { useUiStore } from '../../stores/ui';
import SearchBar from '../molecules/SearchBar.vue';

const authStore = useAuthStore();
const cartStore = useCartStore();
const favoritesStore = useFavoritesStore();
const uiStore = useUiStore();

const handleLogout = async () => {
  authStore.logout();
  await navigateTo('/');
};
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur">
    <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3">
      <NuxtLink to="/" class="text-xl font-black tracking-tight text-black whitespace-nowrap">
        SNEAKS DOWN
      </NuxtLink>

      <div class="hidden flex-1 justify-center md:flex">
        <SearchBar />
      </div>

      <nav class="flex items-center gap-3 text-sm font-medium">
        <NuxtLink to="/kampanyalar" class="hidden text-red-600 hover:underline sm:inline">
          Kampanyalar
        </NuxtLink>

        <NuxtLink
          to="/hesabim/favoriler"
          class="relative flex items-center gap-1 rounded-md px-2 py-1.5 text-neutral-700 hover:bg-neutral-100"
          aria-label="Favoriler"
        >
          <span>🤍</span>
          <span
            v-if="favoritesStore.count > 0"
            class="absolute -right-1 -top-1 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-black px-1 text-[10px] font-bold text-white"
          >
            {{ favoritesStore.count }}
          </span>
        </NuxtLink>

        <button
          type="button"
          class="relative flex items-center gap-1 rounded-md px-2 py-1.5 text-neutral-700 hover:bg-neutral-100"
          aria-label="Sepet"
          @click="uiStore.toggleMiniCart(true)"
        >
          <span>🛒</span>
          <span
            v-if="cartStore.totalItems > 0"
            class="absolute -right-1 -top-1 flex h-4 min-w-[1rem] items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white"
          >
            {{ cartStore.totalItems }}
          </span>
        </button>

        <template v-if="authStore.isAuthenticated">
          <NuxtLink
            to="/hesabim"
            class="rounded-md bg-black px-3 py-1.5 text-xs font-semibold text-white hover:bg-neutral-800"
          >
            Hesabım
          </NuxtLink>
          <button
            type="button"
            class="rounded-md border border-neutral-300 px-3 py-1.5 text-xs font-semibold text-neutral-700 hover:border-black hover:text-black"
            @click="handleLogout"
          >
            Çıkış
          </button>
        </template>
        <NuxtLink
          v-else
          to="/giris"
          class="rounded-md border border-neutral-300 px-3 py-1.5 text-xs font-semibold text-neutral-800 hover:border-black hover:text-black"
        >
          Giriş
        </NuxtLink>
      </nav>
    </div>

    <div class="border-t border-neutral-100 bg-neutral-50 px-4 py-2 md:hidden">
      <SearchBar />
    </div>
  </header>
</template>
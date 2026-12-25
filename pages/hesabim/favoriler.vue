<script setup lang="ts">
import { useFavoritesStore } from '../../stores/favorites';
import BaseButton from '../../components/atoms/BaseButton.vue';

interface ProductItem {
  id: string;
  slug: string;
  name: string;
  brandName: string;
  price: number;
  images: string[];
}

interface ApiProductsResponse {
  success: boolean;
  data: ProductItem[];
}

const favoritesStore = useFavoritesStore();

const { data: apiResponse } = await useFetch<ApiProductsResponse>(
  'http://localhost:3001/api/products?limit=100'
);

const favoriteProducts = computed(() => {
  const all = apiResponse.value?.data ?? [];
  return all.filter((p) => favoritesStore.isFavorite(p.id));
});
</script>

<template>
  <div class="space-y-6">
    <h1 class="text-2xl font-black tracking-tight text-neutral-900">Favorilerim</h1>

    <div
      v-if="favoriteProducts.length === 0"
      class="rounded-xl border border-neutral-200 bg-white p-12 text-center"
    >
      <p class="text-sm text-neutral-600">Henüz favorilere eklediğiniz bir ürün yok.</p>
      <NuxtLink to="/" class="mt-4 inline-block">
        <BaseButton variant="primary">Alışverişe Başla</BaseButton>
      </NuxtLink>
    </div>

    <div v-else class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
      <div
        v-for="product in favoriteProducts"
        :key="product.id"
        class="flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white"
      >
        <NuxtLink :to="`/urun/${product.slug}`" class="block aspect-square overflow-hidden bg-neutral-100">
          <img
            :src="product.images[0]"
            :alt="product.name"
            class="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </NuxtLink>
        <div class="flex flex-1 flex-col p-3">
          <p class="text-[11px] font-semibold uppercase text-neutral-500">{{ product.brandName }}</p>
          <NuxtLink :to="`/urun/${product.slug}`" class="mt-0.5 line-clamp-2 text-sm font-semibold text-neutral-900">
            {{ product.name }}
          </NuxtLink>
          <div class="mt-auto flex items-center justify-between pt-3">
            <span class="text-sm font-bold text-neutral-900">
              {{ product.price.toLocaleString('tr-TR') }} ₺
            </span>
            <button
              type="button"
              class="text-xs font-medium text-red-600 hover:underline"
              @click="favoritesStore.removeFavorite(product.id)"
            >
              Kaldır
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
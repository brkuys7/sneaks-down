<script setup lang="ts">
import { useCatalogStore } from '../stores/catalog';
import ProductCard from '../components/molecules/ProductCard.vue';

const route = useRoute();
const catalogStore = useCatalogStore();

const query = computed(() => String(route.query.q ?? '').trim());

await useAsyncData(
  () => `search-${query.value}`,
  async () => {
    if (query.value) {
      await catalogStore.searchProducts(query.value);
    } else {
      await catalogStore.fetchFeaturedProducts();
    }
    return true;
  },
  { watch: [query] }
);

const results = computed(() =>
  query.value ? catalogStore.searchResults : catalogStore.featuredProducts
);
</script>

<template>
  <div class="space-y-6">
    <div class="border-b border-neutral-200 pb-4">
      <h1 class="text-2xl font-black tracking-tight text-neutral-900">
        {{ query ? `"${query}" için arama sonuçları` : 'Tüm Ürünler' }}
      </h1>
      <p class="mt-1 text-sm text-neutral-500">
        {{ results.length }} ürün bulundu
      </p>
    </div>

    <div
      v-if="results.length > 0"
      class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
    >
      <ProductCard
        v-for="product in results"
        :key="product.id"
        :product="product"
      />
    </div>

    <div
      v-else
      class="rounded-xl border border-dashed border-neutral-300 bg-white py-16 text-center"
    >
      <p class="text-sm font-medium text-neutral-600">
        "{{ query }}" ile eşleşen ürün bulunamadı.
      </p>
      <NuxtLink to="/" class="mt-3 inline-block text-sm font-semibold text-black underline">
        Ana sayfaya dön
      </NuxtLink>
    </div>
  </div>
</template>
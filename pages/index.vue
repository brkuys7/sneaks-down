<script setup lang="ts">
import { useCatalogStore } from '../stores/catalog';
import ProductCard from '../components/molecules/ProductCard.vue';
import BaseButton from '../components/atoms/BaseButton.vue';

const catalogStore = useCatalogStore();

await useAsyncData('home-data', async () => {
  await Promise.all([
    catalogStore.fetchFeaturedProducts(),
    catalogStore.fetchCategories(),
    catalogStore.fetchBanners(),
  ]);
  return true;
});
</script>

<template>
  <div class="space-y-12">
    <!-- Hero Banner -->
    <section
      v-if="catalogStore.banners.length > 0"
      class="relative overflow-hidden rounded-2xl bg-neutral-900 text-white"
    >
      <img
        :src="catalogStore.banners[0].image"
        :alt="catalogStore.banners[0].title"
        class="h-72 w-full object-cover opacity-60 sm:h-96"
      />
      <div class="absolute inset-0 flex flex-col items-start justify-center p-8 sm:p-12">
        <h1 class="max-w-xl text-3xl font-black tracking-tight sm:text-5xl">
          {{ catalogStore.banners[0].title }}
        </h1>
        <p class="mt-3 max-w-md text-sm text-neutral-200 sm:text-base">
          {{ catalogStore.banners[0].subtitle }}
        </p>
        <NuxtLink to="/kampanyalar" class="mt-6">
          <BaseButton variant="secondary" size="lg">
            Koleksiyonu Keşfet
          </BaseButton>
        </NuxtLink>
      </div>
    </section>

    <!-- Kategoriler -->
    <section v-if="catalogStore.categories.length > 0">
      <div class="mb-5 flex items-center justify-between">
        <h2 class="text-xl font-bold tracking-tight">Kategoriler</h2>
      </div>
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        <NuxtLink
          v-for="cat in catalogStore.categories.slice(0, 5)"
          :key="cat.id"
          :to="`/kategori/${cat.slug}`"
          class="group overflow-hidden rounded-lg border border-neutral-200 bg-white p-4 text-center transition-colors hover:border-black"
        >
          <p class="text-sm font-semibold text-neutral-900 group-hover:text-black">
            {{ cat.name }}
          </p>
        </NuxtLink>
      </div>
    </section>

    <!-- Öne Çıkan Ürünler -->
    <section>
      <div class="mb-5 flex items-center justify-between">
        <h2 class="text-xl font-bold tracking-tight">Öne Çıkan Ürünler</h2>
        <NuxtLink to="/arama" class="text-sm font-semibold text-neutral-600 hover:text-black">
          Tümünü Gör →
        </NuxtLink>
      </div>

      <div
        v-if="catalogStore.featuredProducts.length > 0"
        class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
      >
        <ProductCard
          v-for="product in catalogStore.featuredProducts"
          :key="product.id"
          :product="product"
        />
      </div>
      <p v-else class="py-10 text-center text-sm text-neutral-500">
        Ürünler yüklenirken bir sorun oluştu. Express API'nin (`npm run api`) çalıştığından emin ol.
      </p>
    </section>
  </div>
</template>
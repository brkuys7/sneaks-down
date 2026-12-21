<script setup lang="ts">
import { useCatalogStore } from '../stores/catalog';
import ProductCard from '../components/molecules/ProductCard.vue';

const catalogStore = useCatalogStore();

await useAsyncData('campaigns-products', async () => {
  await catalogStore.fetchFeaturedProducts();
  return true;
});

const discountedProducts = computed(() =>
  catalogStore.featuredProducts.filter(
    (p) => (p.discountPercentage && p.discountPercentage > 0) || (p.originalPrice && p.originalPrice > p.price)
  )
);
</script>

<template>
  <div class="space-y-8">
    <div class="rounded-2xl bg-neutral-900 p-8 text-white">
      <p class="text-xs font-bold uppercase tracking-widest text-neutral-400">
        Özel Fırsatlar
      </p>
      <h1 class="mt-2 text-3xl font-black tracking-tight">Kampanyalar</h1>
      <p class="mt-2 max-w-xl text-sm text-neutral-300">
        Seçili sneaker ve streetwear ürünlerinde indirimleri keşfet. 2.000 TL ve üzeri siparişlerde kargo ücretsiz!
      </p>
    </div>

    <div
      v-if="discountedProducts.length > 0"
      class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
    >
      <ProductCard
        v-for="product in discountedProducts"
        :key="product.id"
        :product="product"
      />
    </div>

    <div
      v-else
      class="rounded-xl border border-dashed border-neutral-300 bg-white py-16 text-center"
    >
      <p class="text-sm font-medium text-neutral-600">
        Şu an aktif indirimli ürün bulunmuyor.
      </p>
      <NuxtLink to="/" class="mt-3 inline-block text-sm font-semibold text-black underline">
        Tüm ürünlere dön
      </NuxtLink>
    </div>
  </div>
</template>
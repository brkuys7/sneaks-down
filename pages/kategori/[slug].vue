<script setup lang="ts">
import { useCatalogStore } from '../../stores/catalog';
import ProductCard from '../../components/molecules/ProductCard.vue';

const route = useRoute();
const catalogStore = useCatalogStore();

const slug = computed(() => String(route.params.slug ?? ''));
const sortBy = ref<'default' | 'price-asc' | 'price-desc'>('default');

await useAsyncData(
  () => `category-${slug.value}`,
  async () => {
    await Promise.all([
      catalogStore.fetchCategories(),
      catalogStore.fetchProducts({ category: slug.value }),
    ]);
    return true;
  },
  { watch: [slug] }
);

const currentCategory = computed(() =>
  catalogStore.categories.find((c) => c.slug === slug.value)
);

const sortedProducts = computed(() => {
  const list = [...catalogStore.products];
  if (sortBy.value === 'price-asc') {
    return list.sort((a, b) => a.price - b.price);
  }
  if (sortBy.value === 'price-desc') {
    return list.sort((a, b) => b.price - a.price);
  }
  return list;
});
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
      <div>
        <nav class="mb-1 text-xs text-neutral-500">
          <NuxtLink to="/" class="hover:text-black">Ana Sayfa</NuxtLink>
          <span class="mx-1">/</span>
          <span class="text-neutral-900">{{ currentCategory?.name ?? slug }}</span>
        </nav>
        <h1 class="text-2xl font-black tracking-tight text-neutral-900">
          {{ currentCategory?.name ?? 'Kategori' }}
        </h1>
        <p class="text-sm text-neutral-500">
          {{ sortedProducts.length }} ürün listeleniyor
        </p>
      </div>

      <select
        v-model="sortBy"
        class="rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-800 focus:border-black focus:outline-none"
      >
        <option value="default">Önerilen Sıralama</option>
        <option value="price-asc">Fiyata Göre: Artan</option>
        <option value="price-desc">Fiyata Göre: Azalan</option>
      </select>
    </div>

    <div
      v-if="sortedProducts.length > 0"
      class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
    >
      <ProductCard
        v-for="product in sortedProducts"
        :key="product.id"
        :product="product"
      />
    </div>

    <div
      v-else
      class="rounded-xl border border-dashed border-neutral-300 bg-white py-16 text-center"
    >
      <p class="text-sm font-medium text-neutral-600">
        Bu kategoride şu an ürün bulunmuyor.
      </p>
      <NuxtLink to="/" class="mt-3 inline-block text-sm font-semibold text-black underline">
        Ana sayfaya dön
      </NuxtLink>
    </div>
  </div>
</template>
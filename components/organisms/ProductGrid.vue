<script setup lang="ts">
import type { Product } from '~/types';

withDefaults(
  defineProps<{
    products: Product[];
    loading?: boolean;
    emptyText?: string;
  }>(),
  { loading: false, emptyText: 'Ürün bulunamadı.' }
);
</script>

<template>
  <div>
    <div v-if="loading" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <div v-for="n in 8" :key="n" class="space-y-2">
        <BaseSkeleton height="h-56" rounded="rounded-xl" />
        <BaseSkeleton height="h-4" width="w-1/2" />
        <BaseSkeleton height="h-4" width="w-3/4" />
      </div>
    </div>
    <div
      v-else-if="products.length === 0"
      class="py-12 text-center text-sm text-neutral-500 border border-dashed border-neutral-200 rounded-xl"
    >
      {{ emptyText }}
    </div>
    <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <slot v-for="product in products" :key="product.id" :product="product" />
    </div>
  </div>
</template>
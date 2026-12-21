<script setup lang="ts">
import { computed } from 'vue';
import type { Product } from '../../types';
import { useFavoritesStore } from '../../stores/favorites';
import BaseBadge from '../atoms/BaseBadge.vue';
import BasePrice from '../atoms/BasePrice.vue';

interface Props {
  product: Product;
}

const props = defineProps<Props>();
const favoritesStore = useFavoritesStore();

const isFav = computed(() => favoritesStore.isFavorite(props.product.id));

const handleToggleFavorite = (event: MouseEvent) => {
  event.preventDefault();
  event.stopPropagation();
  favoritesStore.toggleFavorite(props.product);
};
</script>

<template>
  <NuxtLink
    :to="`/urun/${props.product.slug}`"
    class="group flex flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white transition-shadow hover:shadow-md"
  >
    <div class="relative aspect-square overflow-hidden bg-neutral-100">
      <img
        :src="props.product.images[0]"
        :alt="props.product.name"
        class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
      />

      <div class="absolute left-2 top-2 flex flex-col gap-1">
        <BaseBadge v-if="props.product.discountRate" variant="sale">
          -%{{ props.product.discountRate }}
        </BaseBadge>
        <BaseBadge v-if="props.product.isNew" variant="new">
          YENİ
        </BaseBadge>
      </div>

      <button
        type="button"
        class="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-sm shadow transition-transform hover:scale-110"
        :aria-label="isFav ? 'Favorilerden çıkar' : 'Favorilere ekle'"
        @click="handleToggleFavorite"
      >
        {{ isFav ? '❤️' : '🤍' }}
      </button>
    </div>

    <div class="flex flex-1 flex-col gap-1 p-3">
      <span class="text-[11px] font-bold uppercase tracking-wide text-neutral-500">
        {{ props.product.brandName }}
      </span>
      <h3 class="line-clamp-2 text-sm font-medium text-neutral-900">
        {{ props.product.name }}
      </h3>
      <div class="mt-auto pt-2">
        <BasePrice
          :price="props.product.price"
          :original-price="props.product.originalPrice"
          size="sm"
        />
      </div>
    </div>
  </NuxtLink>
</template>
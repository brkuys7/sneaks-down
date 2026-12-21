<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  price: number;
  originalPrice?: number;
  size?: 'sm' | 'md' | 'lg';
}

const props = withDefaults(defineProps<Props>(), {
  originalPrice: undefined,
  size: 'md',
});

const formatTRY = (value: number): string =>
  new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    maximumFractionDigits: 0,
  }).format(value);

const formattedPrice = computed(() => formatTRY(props.price));
const formattedOriginal = computed(() =>
  props.originalPrice && props.originalPrice > props.price ? formatTRY(props.originalPrice) : null
);

const sizeClass = computed(() => {
  if (props.size === 'sm') return 'text-sm';
  if (props.size === 'lg') return 'text-2xl';
  return 'text-base';
});
</script>

<template>
  <div class="inline-flex items-baseline gap-2">
    <span class="font-bold text-neutral-900" :class="sizeClass">
      {{ formattedPrice }}
    </span>
    <span v-if="formattedOriginal" class="text-xs text-neutral-400 line-through">
      {{ formattedOriginal }}
    </span>
  </div>
</template>
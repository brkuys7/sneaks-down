<script setup lang="ts">
import { formatPriceTRY } from '../../utils/format';
defineProps<{ price: number; oldPrice?: number }>()
</script>
<template>
  <div class="flex items-center gap-2">
    <span class="text-sm font-bold text-neutral-900">{{ formatPriceTRY(price) }}</span>
    <span v-if="oldPrice && oldPrice > price" class="text-xs text-neutral-400 line-through">{{ formatPriceTRY(oldPrice) }}</span>
  </div>
</template>

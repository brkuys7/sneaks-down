<script setup lang="ts">
withDefaults(
  defineProps<{
    value: number;
    max?: number;
  }>(),
  { max: 5 }
);
</script>

<template>
  <div class="inline-flex items-center gap-0.5 text-sm" :aria-label="`${value} / ${max}`">
    <span
      v-for="n in max"
      :key="n"
      :class="n <= Math.round(value) ? 'text-amber-500' : 'text-neutral-300'"
    >
      ★
    </span>
    <span class="ml-1 text-xs font-medium text-neutral-600">{{ value.toFixed(1) }}</span>
  </div>
</template>
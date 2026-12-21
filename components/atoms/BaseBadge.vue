<script setup lang="ts">
defineProps<{ label: string; variant?: 'default' | 'sale' | 'new' }>()
</script>
<template>
  <span class="inline-flex items-center rounded px-2 py-0.5 text-[11px] font-bold uppercase" :class="variant === 'sale' ? 'bg-red-600 text-white' : variant === 'new' ? 'bg-emerald-600 text-white' : 'bg-neutral-900 text-white'">{{ label }}</span>
</template>

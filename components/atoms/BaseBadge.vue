<script setup lang="ts">
withDefaults(
  defineProps<{
    label?: string;
    variant?: 'dark' | 'light' | 'danger' | 'success' | 'sale' | 'new';
  }>(),
  { label: '', variant: 'dark' }
);
</script>

<template>
  <span
    class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold"
    :class="{
      'bg-black text-white': variant === 'dark' || variant === 'new',
      'bg-neutral-100 text-neutral-800': variant === 'light',
      'bg-red-600 text-white': variant === 'danger' || variant === 'sale',
      'bg-emerald-600 text-white': variant === 'success',
    }"
  >
    <slot>{{ label }}</slot>
  </span>
</template>
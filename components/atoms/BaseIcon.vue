<script setup lang="ts">
withDefaults(
  defineProps<{
    name: string;
    size?: 'sm' | 'md' | 'lg';
  }>(),
  { size: 'md' }
);
</script>

<template>
  <span
    class="inline-flex items-center justify-center leading-none select-none"
    :class="{
      'text-sm': size === 'sm',
      'text-base': size === 'md',
      'text-xl': size === 'lg',
    }"
    aria-hidden="true"
  >
    {{ name }}
  </span>
</template>
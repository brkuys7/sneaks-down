<script setup lang="ts">
withDefaults(
  defineProps<{
    src: string;
    alt: string;
    rounded?: string;
  }>(),
  { rounded: 'rounded-lg' }
);
</script>

<template>
  <img
    :src="src"
    :alt="alt"
    loading="lazy"
    :class="['w-full h-full object-cover', rounded]"
  />
</template>
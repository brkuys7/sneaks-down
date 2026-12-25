<script setup lang="ts">
withDefaults(
  defineProps<{
    level?: 1 | 2 | 3 | 4;
    text: string;
  }>(),
  { level: 2 }
);
</script>

<template>
  <component
    :is="`h${level}`"
    class="font-bold tracking-tight text-neutral-900"
    :class="{
      'text-3xl md:text-4xl': level === 1,
      'text-2xl': level === 2,
      'text-xl': level === 3,
      'text-lg': level === 4,
    }"
  >
    {{ text }}
  </component>
</template>
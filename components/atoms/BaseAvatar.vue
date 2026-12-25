<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    name: string;
    src?: string;
    size?: 'sm' | 'md' | 'lg';
  }>(),
  { size: 'md' }
);

const initials = computed(() =>
  props.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? '')
    .join('')
);
</script>

<template>
  <div
    class="rounded-full bg-neutral-900 text-white font-semibold flex items-center justify-center overflow-hidden shrink-0"
    :class="{
      'w-8 h-8 text-xs': size === 'sm',
      'w-10 h-10 text-sm': size === 'md',
      'w-14 h-14 text-lg': size === 'lg',
    }"
  >
    <img v-if="src" :src="src" :alt="name" class="w-full h-full object-cover" />
    <span v-else>{{ initials }}</span>
  </div>
</template>
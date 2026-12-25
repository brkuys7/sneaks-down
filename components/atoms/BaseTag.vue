<script setup lang="ts">
withDefaults(
  defineProps<{
    text: string;
    active?: boolean;
  }>(),
  { active: false }
);
</script>

<template>
  <span
    class="inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium border transition"
    :class="
      active
        ? 'bg-black text-white border-black'
        : 'bg-white text-neutral-700 border-neutral-200'
    "
  >
    {{ text }}
  </span>
</template>
<script setup lang="ts">
withDefaults(
  defineProps<{
    message: string;
    type?: 'info' | 'success' | 'warning' | 'error';
  }>(),
  { type: 'info' }
);
</script>

<template>
  <div
    class="px-4 py-3 rounded-xl border text-sm font-medium"
    :class="{
      'bg-neutral-50 border-neutral-200 text-neutral-800': type === 'info',
      'bg-emerald-50 border-emerald-200 text-emerald-800': type === 'success',
      'bg-amber-50 border-amber-200 text-amber-800': type === 'warning',
      'bg-red-50 border-red-200 text-red-800': type === 'error',
    }"
    role="alert"
  >
    {{ message }}
  </div>
</template>
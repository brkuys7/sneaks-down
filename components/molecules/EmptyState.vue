<script setup lang="ts">
defineProps<{
  title: string;
  description?: string;
  actionLabel?: string;
  actionTo?: string;
}>();
</script>

<template>
  <div class="rounded-xl border border-neutral-200 bg-white p-10 text-center">
    <h2 class="text-base font-bold text-neutral-900">{{ title }}</h2>
    <p v-if="description" class="mt-1 text-sm text-neutral-500">{{ description }}</p>
    <NuxtLink
      v-if="actionLabel && actionTo"
      :to="actionTo"
      class="mt-4 inline-block rounded-md bg-black px-5 py-2 text-xs font-semibold text-white hover:bg-neutral-800"
    >
      {{ actionLabel }}
    </NuxtLink>
  </div>
</template>
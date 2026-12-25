<script setup lang="ts">
defineProps<{
  name: string;
  slug: string;
  image?: string;
}>();
</script>

<template>
  <NuxtLink
    :to="`/kategori/${slug}`"
    class="group block bg-white border border-neutral-200 rounded-xl overflow-hidden hover:border-black transition"
  >
    <div class="aspect-square bg-neutral-100 overflow-hidden">
      <BaseImage v-if="image" :src="image" :alt="name" rounded="rounded-none" />
      <div v-else class="w-full h-full flex items-center justify-center text-neutral-400 text-xs">
        {{ name }}
      </div>
    </div>
    <div class="p-3 text-center">
      <span class="text-sm font-semibold text-neutral-900 group-hover:underline">{{ name }}</span>
    </div>
  </NuxtLink>
</template>
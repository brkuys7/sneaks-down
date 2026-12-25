<script setup lang="ts">
export interface BreadcrumbItem {
  label: string;
  to?: string;
}

defineProps<{
  items: BreadcrumbItem[];
}>();
</script>

<template>
  <nav aria-label="Breadcrumb" class="flex items-center flex-wrap gap-1.5 text-xs text-neutral-500">
    <template v-for="(item, index) in items" :key="item.label">
      <NuxtLink
        v-if="item.to && index < items.length - 1"
        :to="item.to"
        class="hover:text-black transition"
      >
        {{ item.label }}
      </NuxtLink>
      <span v-else class="text-neutral-900 font-medium">{{ item.label }}</span>
      <span v-if="index < items.length - 1" class="text-neutral-300">/</span>
    </template>
  </nav>
</template>
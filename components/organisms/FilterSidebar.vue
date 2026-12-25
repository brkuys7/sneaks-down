<script setup lang="ts">
defineProps<{
  categories: { slug: string; name: string }[];
  selectedCategory?: string;
}>();

const emit = defineEmits<{
  'select-category': [slug: string];
  reset: [];
}>();
</script>

<template>
  <aside class="bg-white border border-neutral-200 rounded-xl p-4 space-y-4 h-fit">
    <div class="flex items-center justify-between">
      <h3 class="text-sm font-bold text-neutral-900">Filtreler</h3>
      <button type="button" class="text-xs text-neutral-500 hover:text-black" @click="emit('reset')">
        Temizle
      </button>
    </div>
    <div class="space-y-1">
      <p class="text-xs font-semibold text-neutral-400 uppercase mb-2">Kategoriler</p>
      <button
        v-for="cat in categories"
        :key="cat.slug"
        type="button"
        class="w-full text-left px-3 py-1.5 rounded-lg text-sm transition"
        :class="
          selectedCategory === cat.slug
            ? 'bg-black text-white font-medium'
            : 'text-neutral-700 hover:bg-neutral-100'
        "
        @click="emit('select-category', cat.slug)"
      >
        {{ cat.name }}
      </button>
    </div>
  </aside>
</template>
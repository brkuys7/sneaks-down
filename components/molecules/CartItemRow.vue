<script setup lang="ts">
defineProps<{
  name: string;
  image: string;
  price: number;
  quantity: number;
  size?: string;
}>();

const emit = defineEmits<{
  remove: [];
  'update:quantity': [qty: number];
}>();
</script>

<template>
  <div class="flex items-center gap-4 p-3 bg-white border border-neutral-200 rounded-xl">
    <div class="w-20 h-20 shrink-0 rounded-lg overflow-hidden bg-neutral-100">
      <BaseImage :src="image" :alt="name" />
    </div>
    <div class="flex-1 min-w-0">
      <h4 class="text-sm font-semibold text-neutral-900 truncate">{{ name }}</h4>
      <p v-if="size" class="text-xs text-neutral-500">Beden: {{ size }}</p>
      <div class="mt-2 flex items-center gap-3">
        <BasePrice :price="price" />
        <BaseTag :text="`Adet: ${quantity}`" />
      </div>
    </div>
    <button
      type="button"
      class="text-xs text-red-600 hover:underline shrink-0"
      @click="emit('remove')"
    >
      Kaldır
    </button>
  </div>
</template>
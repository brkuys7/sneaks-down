<script setup lang="ts">
const { toasts, remove } = useToast();
</script>

<template>
  <div class="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
    <div
      v-for="toast in toasts"
      :key="toast.id"
      class="pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white"
      :class="{
        'bg-emerald-600': toast.type === 'success',
        'bg-red-600': toast.type === 'error',
        'bg-neutral-900': toast.type === 'info',
      }"
    >
      <span>{{ toast.message }}</span>
      <button type="button" class="text-white/80 hover:text-white" @click="remove(toast.id)">
        ✕
      </button>
    </div>
  </div>
</template>
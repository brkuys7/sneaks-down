<script setup lang="ts">
const route = useRoute();
const isPayment = computed(() => route.path.startsWith('/odeme'));
</script>

<template>
  <div class="min-h-screen bg-neutral-50 flex flex-col">
    <header class="bg-white border-b border-neutral-200">
      <div class="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <NuxtLink to="/" class="text-xl font-black tracking-tight text-black">
          SNEAKS DOWN
        </NuxtLink>
        <div class="flex items-center gap-3 text-sm font-medium">
          <span :class="!isPayment ? 'text-black' : 'text-neutral-400'">1. Sepet</span>
          <span class="text-neutral-300">→</span>
          <span :class="isPayment ? 'text-black' : 'text-neutral-400'">2. Ödeme</span>
        </div>
      </div>
    </header>
    <main class="flex-1 max-w-5xl w-full mx-auto px-4 py-8">
      <slot />
    </main>
  </div>
</template>
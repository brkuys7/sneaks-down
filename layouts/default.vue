<script setup lang="ts">
import AppHeader from '../components/organisms/AppHeader.vue';
import AppFooter from '../components/organisms/AppFooter.vue';
import MiniCartDrawer from '../components/organisms/MiniCartDrawer.vue';
</script>

<template>
  <div class="flex min-h-screen flex-col bg-neutral-50 text-neutral-900">
    <AppHeader />
    <main class="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
      <slot />
    </main>
    <AppFooter />
    <MiniCartDrawer />
  </div>
</template>
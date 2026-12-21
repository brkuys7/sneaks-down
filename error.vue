<script setup lang="ts">
import type { NuxtError } from '#app'
defineProps<{ error: NuxtError }>()
const handleClear = () => clearError({ redirect: '/' })
</script>
<template>
  <div class="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
    <p class="text-6xl font-black text-neutral-900">{{ error.statusCode }}</p>
    <h1 class="mt-3 text-xl font-bold text-neutral-800">{{ error.statusCode === 404 ? 'Aradiginiz sayfa bulunamadi.' : 'Bir hata olustu.' }}</h1>
    <button type="button" class="mt-6 rounded-md bg-black px-6 py-2.5 text-sm font-semibold text-white" @click="handleClear">Ana Sayfaya Don</button>
  </div>
</template>

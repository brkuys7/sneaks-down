<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const query = ref('');
const router = useRouter();

const onSubmit = () => {
  const trimmed = query.value.trim();
  if (!trimmed) return;
  router.push({ path: '/arama', query: { q: trimmed } });
};
</script>

<template>
  <form class="relative w-full max-w-md" @submit.prevent="onSubmit">
    <input
      v-model="query"
      type="search"
      placeholder="Ürün, marka veya kategori ara..."
      class="w-full rounded-full border border-neutral-300 bg-neutral-100 py-2 pl-4 pr-10 text-sm text-neutral-900 placeholder:text-neutral-500 focus:border-black focus:bg-white focus:outline-none"
    />
    <button
      type="submit"
      class="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-600 hover:text-black"
      aria-label="Ara"
    >
      🔍
    </button>
  </form>
</template>
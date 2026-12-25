<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string;
    subtitle?: string;
    ctaLabel?: string;
    ctaTo?: string;
    imageSrc?: string;
  }>(),
  { subtitle: '', ctaLabel: 'Alışverişe Başla', ctaTo: '/arama', imageSrc: '' }
);
</script>

<template>
  <section class="relative overflow-hidden rounded-2xl bg-neutral-900 text-white p-8 md:p-14">
    <div class="relative z-10 max-w-xl space-y-4">
      <h1 class="text-3xl md:text-5xl font-black tracking-tight leading-tight">{{ title }}</h1>
      <p v-if="subtitle" class="text-sm md:text-base text-neutral-300">{{ subtitle }}</p>
      <NuxtLink
        :to="ctaTo"
        class="inline-block px-6 py-3 bg-white text-black text-sm font-semibold rounded-xl hover:bg-neutral-200 transition"
      >
        {{ ctaLabel }}
      </NuxtLink>
    </div>
    <img
      v-if="imageSrc"
      :src="imageSrc"
      :alt="title"
      class="absolute inset-0 w-full h-full object-cover opacity-30"
    />
  </section>
</template>
<script setup lang="ts">
defineProps<{
  rating: number;
  reviewCount: number;
}>();
</script>

<template>
  <div class="inline-flex items-center gap-2">
    <BaseRating :value="rating" />
    <span class="text-xs text-neutral-500">({{ reviewCount }} değerlendirme)</span>
  </div>
</template>
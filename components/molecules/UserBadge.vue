<script setup lang="ts">
defineProps<{
  name: string;
  email: string;
  avatarUrl?: string;
}>();
</script>

<template>
  <div class="flex items-center gap-3">
    <BaseAvatar :name="name" :src="avatarUrl" />
    <div class="min-w-0">
      <p class="text-sm font-semibold text-neutral-900 truncate">{{ name }}</p>
      <p class="text-xs text-neutral-500 truncate">{{ email }}</p>
    </div>
  </div>
</template>
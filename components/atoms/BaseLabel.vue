<script setup lang="ts">
defineProps<{
  text: string;
  forId?: string;
  required?: boolean;
}>();
</script>

<template>
  <label :for="forId" class="block text-sm font-medium text-neutral-800 mb-1">
    {{ text }}
    <span v-if="required" class="text-red-600 ml-0.5">*</span>
  </label>
</template>
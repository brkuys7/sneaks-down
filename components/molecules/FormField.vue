<script setup lang="ts">
withDefaults(
  defineProps<{
    label: string;
    modelValue: string;
    type?: string;
    placeholder?: string;
    error?: string;
    required?: boolean;
    id?: string;
  }>(),
  { type: 'text', placeholder: '', error: '', required: false, id: '' }
);

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();
</script>

<template>
  <div class="space-y-1">
    <BaseLabel :text="label" :for-id="id" :required="required" />
    <BaseInput
      :model-value="modelValue"
      :type="type"
      :placeholder="placeholder"
      @update:model-value="emit('update:modelValue', $event)"
    />
    <p v-if="error" class="text-xs text-red-600">{{ error }}</p>
  </div>
</template>
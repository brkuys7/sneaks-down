<script setup lang="ts">
interface Props {
  modelValue: number;
  min?: number;
  max?: number;
}

const props = withDefaults(defineProps<Props>(), {
  min: 1,
  max: 99,
});

const emit = defineEmits<{
  'update:modelValue': [value: number];
}>();

const decrease = () => {
  if (props.modelValue > props.min) {
    emit('update:modelValue', props.modelValue - 1);
  }
};

const increase = () => {
  if (props.modelValue < props.max) {
    emit('update:modelValue', props.modelValue + 1);
  }
};
</script>

<template>
  <div class="inline-flex items-center rounded-md border border-neutral-300 bg-white">
    <button
      type="button"
      class="px-3 py-1.5 text-sm font-bold text-neutral-700 hover:bg-neutral-100 disabled:opacity-40"
      :disabled="props.modelValue <= props.min"
      aria-label="Adet azalt"
      @click="decrease"
    >
      -
    </button>
    <span class="min-w-[2.25rem] text-center text-sm font-semibold text-neutral-900">
      {{ props.modelValue }}
    </span>
    <button
      type="button"
      class="px-3 py-1.5 text-sm font-bold text-neutral-700 hover:bg-neutral-100 disabled:opacity-40"
      :disabled="props.modelValue >= props.max"
      aria-label="Adet artır"
      @click="increase"
    >
      +
    </button>
  </div>
</template>
<script setup lang="ts">
interface Props {
  variant?: 'default' | 'sale' | 'new' | 'dark' | 'success';
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
});

const variantClasses: Record<NonNullable<Props['variant']>, string> = {
  default: 'bg-neutral-100 text-neutral-800',
  sale: 'bg-red-600 text-white',
  new: 'bg-black text-white',
  dark: 'bg-neutral-900 text-white',
  success: 'bg-emerald-600 text-white',
};
</script>

<template>
  <span
    class="inline-flex items-center rounded px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide"
    :class="variantClasses[props.variant]"
  >
    <slot />
  </span>
</template>
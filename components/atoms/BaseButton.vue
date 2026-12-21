<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false,
  fullWidth: false,
});

const variantClasses: Record<NonNullable<Props['variant']>, string> = {
  primary: 'bg-black text-white hover:bg-neutral-800 border border-black',
  secondary: 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200 border border-neutral-200',
  outline: 'bg-transparent text-black border border-black hover:bg-black hover:text-white',
  ghost: 'bg-transparent text-neutral-800 hover:bg-neutral-100 border border-transparent',
  danger: 'bg-red-600 text-white hover:bg-red-700 border border-red-600',
};

const sizeClasses: Record<NonNullable<Props['size']>, string> = {
  sm: 'px-3 py-1.5 text-xs font-medium',
  md: 'px-4 py-2.5 text-sm font-semibold',
  lg: 'px-6 py-3.5 text-base font-semibold',
};
</script>

<template>
  <button
    :type="props.type"
    :disabled="props.disabled || props.loading"
    class="inline-flex items-center justify-center gap-2 rounded-md transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
    :class="[variantClasses[props.variant], sizeClasses[props.size], props.fullWidth ? 'w-full' : '']"
  >
    <span
      v-if="props.loading"
      class="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
    />
    <slot />
  </button>
</template>
<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    subtotal: number;
    shipping?: number;
    discount?: number;
  }>(),
  { shipping: 0, discount: 0 }
);

const { formatPrice } = useFormatPrice();
const total = computed(() => Math.max(0, props.subtotal + props.shipping - props.discount));
</script>

<template>
  <div class="bg-white border border-neutral-200 rounded-xl p-5 space-y-3 h-fit">
    <h3 class="text-base font-bold text-neutral-900">Sipariş Özeti</h3>
    <div class="space-y-2 text-sm text-neutral-600">
      <div class="flex justify-between">
        <span>Ara Toplam</span>
        <span class="font-medium text-neutral-900">{{ formatPrice(subtotal) }}</span>
      </div>
      <div class="flex justify-between">
        <span>Kargo</span>
        <span class="font-medium text-neutral-900">
          {{ shipping === 0 ? 'Ücretsiz' : formatPrice(shipping) }}
        </span>
      </div>
      <div v-if="discount > 0" class="flex justify-between text-emerald-600">
        <span>İndirim</span>
        <span>-{{ formatPrice(discount) }}</span>
      </div>
    </div>
    <BaseDivider />
    <div class="flex justify-between text-base font-bold text-neutral-900">
      <span>Toplam</span>
      <span>{{ formatPrice(total) }}</span>
    </div>
    <slot name="action" />
  </div>
</template>
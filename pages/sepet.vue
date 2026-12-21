<script setup lang="ts">
import { useCartStore } from '../stores/cart';
import BaseButton from '../components/atoms/BaseButton.vue';
import BasePrice from '../components/atoms/BasePrice.vue';

const cartStore = useCartStore();

const shippingFee = computed(() => (cartStore.totalPrice >= 2000 || cartStore.items.length === 0 ? 0 : 79.9));
const grandTotal = computed(() => cartStore.totalPrice + shippingFee.value);

function decreaseQty(productId: string, size: string, color: string, currentQty: number): void {
  if (currentQty <= 1) {
    cartStore.removeItem(productId, size, color);
    return;
  }
  cartStore.updateQuantity(productId, size, color, currentQty - 1);
}

function increaseQty(productId: string, size: string, color: string, currentQty: number): void {
  cartStore.updateQuantity(productId, size, color, currentQty + 1);
}
</script>

<template>
  <div class="space-y-6">
    <div class="border-b border-neutral-200 pb-4">
      <h1 class="text-2xl font-black tracking-tight text-neutral-900">Sepetim</h1>
      <p class="mt-1 text-sm text-neutral-500">
        {{ cartStore.totalItems }} ürün
      </p>
    </div>

    <div
      v-if="cartStore.items.length > 0"
      class="grid grid-cols-1 gap-8 lg:grid-cols-3"
    >
      <!-- Ürün Listesi -->
      <div class="space-y-4 lg:col-span-2">
        <div
          v-for="item in cartStore.items"
          :key="`${item.productId}-${item.size}-${item.color}`"
          class="flex gap-4 rounded-xl border border-neutral-200 bg-white p-4"
        >
          <img
            :src="item.image"
            :alt="item.name"
            class="h-24 w-24 shrink-0 rounded-lg object-cover"
          />

          <div class="flex flex-1 flex-col justify-between">
            <div class="flex items-start justify-between gap-2">
              <div>
                <h2 class="text-sm font-bold text-neutral-900">{{ item.name }}</h2>
                <p class="mt-1 text-xs text-neutral-500">
                  Beden: {{ item.size }} · Renk: {{ item.color }}
                </p>
              </div>
              <button
                type="button"
                class="text-xs font-medium text-neutral-400 hover:text-red-600"
                @click="cartStore.removeItem(item.productId, item.size, item.color)"
              >
                Sil
              </button>
            </div>

            <div class="mt-3 flex items-center justify-between">
              <div class="flex items-center rounded-md border border-neutral-300">
                <button
                  type="button"
                  class="px-2.5 py-1 text-sm font-semibold hover:bg-neutral-100"
                  @click="decreaseQty(item.productId, item.size, item.color, item.quantity)"
                >
                  -
                </button>
                <span class="min-w-[2rem] text-center text-xs font-semibold">
                  {{ item.quantity }}
                </span>
                <button
                  type="button"
                  class="px-2.5 py-1 text-sm font-semibold hover:bg-neutral-100"
                  @click="increaseQty(item.productId, item.size, item.color, item.quantity)"
                >
                  +
                </button>
              </div>

              <BasePrice :price="item.price * item.quantity" size="md" />
            </div>
          </div>
        </div>
      </div>

      <!-- Sipariş Özeti -->
      <div class="h-fit space-y-4 rounded-xl border border-neutral-200 bg-white p-5">
        <h2 class="text-base font-bold text-neutral-900">Sipariş Özeti</h2>

        <div class="space-y-2 border-b border-neutral-200 pb-4 text-sm">
          <div class="flex justify-between text-neutral-600">
            <span>Ara Toplam</span>
            <span>{{ cartStore.totalPrice.toLocaleString('tr-TR') }} TL</span>
          </div>
          <div class="flex justify-between text-neutral-600">
            <span>Kargo</span>
            <span>{{ shippingFee === 0 ? 'Ücretsiz' : `${shippingFee.toLocaleString('tr-TR')} TL` }}</span>
          </div>
        </div>

        <div class="flex items-center justify-between text-base font-black text-neutral-900">
          <span>Toplam</span>
          <span>{{ grandTotal.toLocaleString('tr-TR') }} TL</span>
        </div>

        <p v-if="shippingFee > 0" class="text-xs text-neutral-500">
          2.000 TL ve üzeri siparişlerde kargo ücretsiz!
        </p>

        <NuxtLink to="/odeme" class="block">
          <BaseButton variant="primary" size="lg" full-width>
            Ödemeye Geç
          </BaseButton>
        </NuxtLink>
      </div>
    </div>

    <div
      v-else
      class="rounded-xl border border-dashed border-neutral-300 bg-white py-16 text-center"
    >
      <p class="text-sm font-medium text-neutral-600">Sepetin şu an boş.</p>
      <NuxtLink to="/" class="mt-3 inline-block text-sm font-semibold text-black underline">
        Alışverişe başla
      </NuxtLink>
    </div>
  </div>
</template>
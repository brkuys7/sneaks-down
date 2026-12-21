<script setup lang="ts">
import { useCartStore } from '../../stores/cart';
import { useUiStore } from '../../stores/ui';
import BaseButton from '../atoms/BaseButton.vue';
import BasePrice from '../atoms/BasePrice.vue';
import QuantityStepper from '../molecules/QuantityStepper.vue';

const cartStore = useCartStore();
const uiStore = useUiStore();
</script>

<template>
  <Teleport to="body">
    <div v-if="uiStore.isMiniCartOpen" class="fixed inset-0 z-50 flex justify-end">
      <div
        class="fixed inset-0 bg-black/50 transition-opacity"
        @click="uiStore.toggleMiniCart(false)"
      />

      <aside class="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-xl">
        <div class="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
          <h2 class="text-base font-bold text-neutral-900">
            Sepetim ({{ cartStore.totalItems }})
          </h2>
          <button
            type="button"
            class="rounded-md p-1 text-neutral-500 hover:bg-neutral-100 hover:text-black"
            aria-label="Kapat"
            @click="uiStore.toggleMiniCart(false)"
          >
            ✕
          </button>
        </div>

        <div class="flex-1 overflow-y-auto px-5 py-4">
          <p v-if="cartStore.isEmpty" class="py-16 text-center text-sm text-neutral-500">
            Sepetiniz şu an boş.
          </p>

          <ul v-else class="space-y-4">
            <li
              v-for="item in cartStore.items"
              :key="`${item.productId}-${item.size}-${item.color}`"
              class="flex gap-3 border-b border-neutral-100 pb-4"
            >
              <img
                :src="item.image"
                :alt="item.name"
                class="h-20 w-20 rounded-md border border-neutral-200 object-cover"
              />
              <div class="flex flex-1 flex-col justify-between">
                <div>
                  <p class="line-clamp-1 text-sm font-semibold text-neutral-900">
                    {{ item.name }}
                  </p>
                  <p class="text-xs text-neutral-500">
                    Beden: {{ item.size }} · Renk: {{ item.color }}
                  </p>
                </div>
                <div class="mt-2 flex items-center justify-between">
                  <QuantityStepper
                    :model-value="item.quantity"
                    @update:model-value="
                      (val) => cartStore.updateQuantity(item.productId, item.size, item.color, val)
                    "
                  />
                  <BasePrice :price="item.price * item.quantity" size="sm" />
                </div>
              </div>
            </li>
          </ul>
        </div>

        <div v-if="!cartStore.isEmpty" class="border-t border-neutral-200 p-5">
          <div class="mb-4 flex items-center justify-between">
            <span class="text-sm font-medium text-neutral-600">Ara Toplam</span>
            <BasePrice :price="cartStore.subtotal" size="md" />
          </div>
          <div class="flex flex-col gap-2">
            <NuxtLink to="/sepet" @click="uiStore.toggleMiniCart(false)">
              <BaseButton variant="outline" full-width>Sepete Git</BaseButton>
            </NuxtLink>
            <NuxtLink to="/odeme" @click="uiStore.toggleMiniCart(false)">
              <BaseButton variant="primary" full-width>Ödemeye Geç</BaseButton>
            </NuxtLink>
          </div>
        </div>
      </aside>
    </div>
  </Teleport>
</template>
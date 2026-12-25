<script setup lang="ts">
import { useCartStore } from '../stores/cart';
import BaseButton from '../components/atoms/BaseButton.vue';

const cartStore = useCartStore();

const form = reactive({
  fullName: '',
  email: '',
  phone: '',
  city: '',
  address: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
});

const orderCompleted = ref(false);
const orderCode = ref('');
const errorMsg = ref('');

const shippingFee = computed(() => (cartStore.totalPrice >= 2000 || cartStore.items.length === 0 ? 0 : 79.9));
const grandTotal = computed(() => cartStore.totalPrice + shippingFee.value);

function handleSubmit(): void {
  if (!form.fullName || !form.email || !form.city || !form.address || !form.cardNumber) {
    errorMsg.value = 'Lütfen zorunlu alanları doldurun.';
    return;
  }
  errorMsg.value = '';
  const code = `SD-${Math.floor(100000 + Math.random() * 900000)}`;
  orderCode.value = code;

  const newOrder = {
    id: code,
    date: new Date().toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }),
    status: 'Hazırlanıyor',
    total: grandTotal.value,
    itemCount: cartStore.totalItems,
    items: cartStore.items.map((item) => ({ ...item })),
    shipping: {
      fullName: form.fullName,
      city: form.city,
      address: form.address,
    },
  };

  if (import.meta.client) {
    try {
      const existing = JSON.parse(localStorage.getItem('sneaks_orders') || '[]');
      const list = Array.isArray(existing) ? existing : [];
      list.unshift(newOrder);
      localStorage.setItem('sneaks_orders', JSON.stringify(list));
    } catch {
      localStorage.setItem('sneaks_orders', JSON.stringify([newOrder]));
    }
  }

  orderCompleted.value = true;
  cartStore.clearCart();
}
</script>

<template>
  <div class="mx-auto max-w-4xl space-y-6">
    <h1 class="text-2xl font-black tracking-tight text-neutral-900">Ödeme</h1>

    <div
      v-if="orderCompleted"
      class="rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center"
    >
      <h2 class="text-xl font-black text-emerald-900">Siparişin Alındı!</h2>
      <p class="mt-2 text-sm text-emerald-800">
        Sipariş numaran: <span class="font-bold">{{ orderCode }}</span>
      </p>
      <NuxtLink to="/" class="mt-5 inline-block">
        <BaseButton variant="primary" size="md">Ana Sayfaya Dön</BaseButton>
      </NuxtLink>
    </div>

    <div
      v-else-if="cartStore.items.length === 0"
      class="rounded-xl border border-dashed border-neutral-300 bg-white py-16 text-center"
    >
      <p class="text-sm text-neutral-600">Ödeme yapmak için sepetinde ürün olmalı.</p>
      <NuxtLink to="/" class="mt-3 inline-block text-sm font-semibold text-black underline">
        Ürünlere göz at
      </NuxtLink>
    </div>

    <form
      v-else
      class="grid grid-cols-1 gap-8 md:grid-cols-3"
      @submit.prevent="handleSubmit"
    >
      <div class="space-y-6 md:col-span-2">
        <!-- Teslimat Bilgileri -->
        <div class="space-y-4 rounded-xl border border-neutral-200 bg-white p-5">
          <h2 class="text-base font-bold text-neutral-900">Teslimat Bilgileri</h2>
          <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              v-model="form.fullName"
              type="text"
              placeholder="Ad Soyad *"
              class="rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
            />
            <input
              v-model="form.email"
              type="email"
              placeholder="E-posta *"
              class="rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
            />
            <input
              v-model="form.phone"
              type="tel"
              placeholder="Telefon"
              class="rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
            />
            <input
              v-model="form.city"
              type="text"
              placeholder="Şehir *"
              class="rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
            />
          </div>
          <textarea
            v-model="form.address"
            rows="3"
            placeholder="Açık Adres *"
            class="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
          />
        </div>

        <!-- Ödeme Bilgileri -->
        <div class="space-y-4 rounded-xl border border-neutral-200 bg-white p-5">
          <h2 class="text-base font-bold text-neutral-900">Kart Bilgileri (Demo)</h2>
          <input
            v-model="form.cardNumber"
            type="text"
            placeholder="Kart Numarası *"
            class="w-full rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
          />
          <div class="grid grid-cols-2 gap-4">
            <input
              v-model="form.expiry"
              type="text"
              placeholder="AA/YY"
              class="rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
            />
            <input
              v-model="form.cvv"
              type="text"
              placeholder="CVV"
              class="rounded-md border border-neutral-300 px-3 py-2 text-sm focus:border-black focus:outline-none"
            />
          </div>
        </div>

        <p v-if="errorMsg" class="text-xs font-medium text-red-600">{{ errorMsg }}</p>
      </div>

      <!-- Özet -->
      <div class="h-fit space-y-4 rounded-xl border border-neutral-200 bg-white p-5">
        <h2 class="text-base font-bold text-neutral-900">Özet</h2>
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
        <div class="flex justify-between text-base font-black text-neutral-900">
          <span>Toplam</span>
          <span>{{ grandTotal.toLocaleString('tr-TR') }} TL</span>
        </div>
        <BaseButton type="submit" variant="primary" size="lg" full-width>
          Siparişi Tamamla
        </BaseButton>
      </div>
    </form>
  </div>
</template>
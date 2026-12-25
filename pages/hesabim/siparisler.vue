<script setup lang="ts">
interface OrderItem {
  id?: string | number;
  name?: string;
  title?: string;
  quantity?: number;
  price?: number;
  size?: string | number;
}

interface Order {
  id: string;
  date: string;
  status: string;
  total: number;
  itemCount: number;
  items: OrderItem[];
  shipping?: {
    fullName: string;
    city: string;
    address: string;
  };
}

const orders = ref<Order[]>([]);

onMounted(() => {
  if (!import.meta.client) return;
  try {
    const saved = localStorage.getItem('sneaks_orders');
    if (saved) {
      const parsed = JSON.parse(saved);
      orders.value = Array.isArray(parsed) ? parsed : [];
    }
  } catch {
    orders.value = [];
  }
});
</script>

<template>
  <div class="mx-auto max-w-3xl space-y-6 py-6">
    <h1 class="text-2xl font-black tracking-tight text-neutral-900">Siparişlerim</h1>

    <div
      v-if="orders.length === 0"
      class="rounded-xl border border-neutral-200 bg-white p-10 text-center"
    >
      <p class="text-sm text-neutral-600">Henüz tamamlanmış bir siparişiniz bulunmuyor.</p>
      <NuxtLink to="/" class="mt-4 inline-block text-sm font-semibold text-black underline">
        Alışverişe Devam Et
      </NuxtLink>
    </div>

    <div v-else class="space-y-4">
      <div
        v-for="order in orders"
        :key="order.id"
        class="rounded-xl border border-neutral-200 bg-white p-5 space-y-3"
      >
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
          <div>
            <p class="text-sm font-black text-neutral-900">Sipariş #{{ order.id }}</p>
            <p class="text-xs text-neutral-500">{{ order.date }}</p>
          </div>
          <span class="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
            {{ order.status }}
          </span>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 text-sm">
          <p class="text-neutral-600">
            {{ order.itemCount }} ürün
            <span v-if="order.shipping?.city">· {{ order.shipping.city }}</span>
          </p>
          <p class="font-black text-neutral-900">
            {{ order.total.toLocaleString('tr-TR') }} TL
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
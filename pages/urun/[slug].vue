<script setup lang="ts">
import { useCatalogStore } from '../../stores/catalog';
import { useCartStore } from '../../stores/cart';
import { useFavoritesStore } from '../../stores/favorites';
import { useUiStore } from '../../stores/ui';
import BaseButton from '../../components/atoms/BaseButton.vue';
import BasePrice from '../../components/atoms/BasePrice.vue';
import BaseBadge from '../../components/atoms/BaseBadge.vue';

const route = useRoute();
const catalogStore = useCatalogStore();
const cartStore = useCartStore();
const favoritesStore = useFavoritesStore();
const uiStore = useUiStore();

const slug = computed(() => String(route.params.slug ?? ''));

await useAsyncData(
  () => `product-${slug.value}`,
  async () => {
    await catalogStore.fetchProductBySlug(slug.value);
    return true;
  },
  { watch: [slug] }
);

const product = computed(() => catalogStore.selectedProduct);

const selectedSize = ref<string>('');
const selectedColor = ref<string>('');
const activeImage = ref<string>('');
const errorMsg = ref<string>('');

watchEffect(() => {
  if (product.value) {
    if (!selectedSize.value && product.value.sizes?.length) {
      selectedSize.value = String(product.value.sizes[0]);
    }
    if (!selectedColor.value && product.value.colors?.length) {
      selectedColor.value = String(product.value.colors[0]);
    }
    if (!activeImage.value) {
      activeImage.value = product.value.images?.[0] ?? product.value.image;
    }
  }
});

const isFav = computed(() =>
  product.value ? favoritesStore.isFavorite(product.value.id) : false
);

function handleAddToCart(): void {
  if (!product.value) return;
  if (product.value.sizes?.length && !selectedSize.value) {
    errorMsg.value = 'Lütfen bir beden seçin.';
    return;
  }
  errorMsg.value = '';
  cartStore.addItem({
    productId: product.value.id,
    name: product.value.name,
    price: product.value.price,
    image: activeImage.value || product.value.image,
    size: selectedSize.value || 'Standart',
    color: selectedColor.value || 'Standart',
    quantity: 1,
  });
  uiStore.toggleMiniCart(true);
}

function handleToggleFavorite(): void {
  if (!product.value) return;
  favoritesStore.toggleFavorite(product.value.id);
}
</script>

<template>
  <div v-if="product" class="space-y-8">
    <nav class="text-xs text-neutral-500">
      <NuxtLink to="/" class="hover:text-black">Ana Sayfa</NuxtLink>
      <span class="mx-1">/</span>
      <span class="text-neutral-900">{{ product.name }}</span>
    </nav>

    <div class="grid grid-cols-1 gap-8 md:grid-cols-2">
      <!-- Görseller -->
      <div class="space-y-3">
        <div class="overflow-hidden rounded-xl border border-neutral-200 bg-white">
          <img
            :src="activeImage || product.image"
            :alt="product.name"
            class="aspect-square w-full object-cover"
          />
        </div>
        <div
          v-if="product.images && product.images.length > 1"
          class="flex gap-2 overflow-x-auto pb-1"
        >
          <button
            v-for="img in product.images"
            :key="img"
            type="button"
            class="h-16 w-16 shrink-0 overflow-hidden rounded-md border"
            :class="activeImage === img ? 'border-black' : 'border-neutral-200'"
            @click="activeImage = img"
          >
            <img :src="img" :alt="product.name" class="h-full w-full object-cover" />
          </button>
        </div>
      </div>

      <!-- Ürün Bilgileri -->
      <div class="flex flex-col space-y-5">
        <div>
          <div class="mb-2 flex items-center gap-2">
            <BaseBadge v-if="product.isNew" variant="new">YENİ</BaseBadge>
            <BaseBadge v-if="product.discountPercentage" variant="sale">
              -%{{ product.discountPercentage }}
            </BaseBadge>
          </div>
          <p class="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            {{ product.brand }}
          </p>
          <h1 class="mt-1 text-2xl font-black tracking-tight text-neutral-900 sm:text-3xl">
            {{ product.name }}
          </h1>
        </div>

        <BasePrice
          :price="product.price"
          :original-price="product.originalPrice"
          size="lg"
        />

        <p v-if="product.description" class="text-sm leading-relaxed text-neutral-600">
          {{ product.description }}
        </p>

        <!-- Renk Seçimi -->
        <div v-if="product.colors && product.colors.length > 0">
          <p class="mb-2 text-xs font-bold uppercase tracking-wider text-neutral-700">
            Renk: <span class="font-normal text-neutral-500">{{ selectedColor }}</span>
          </p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="color in product.colors"
              :key="color"
              type="button"
              class="rounded-md border px-3 py-1.5 text-xs font-medium transition-colors"
              :class="
                selectedColor === color
                  ? 'border-black bg-black text-white'
                  : 'border-neutral-300 bg-white text-neutral-800 hover:border-black'
              "
              @click="selectedColor = color"
            >
              {{ color }}
            </button>
          </div>
        </div>

        <!-- Beden Seçimi -->
        <div v-if="product.sizes && product.sizes.length > 0">
          <p class="mb-2 text-xs font-bold uppercase tracking-wider text-neutral-700">
            Beden: <span class="font-normal text-neutral-500">{{ selectedSize }}</span>
          </p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="size in product.sizes"
              :key="size"
              type="button"
              class="min-w-[3rem] rounded-md border px-3 py-2 text-xs font-semibold transition-colors"
              :class="
                selectedSize === String(size)
                  ? 'border-black bg-black text-white'
                  : 'border-neutral-300 bg-white text-neutral-800 hover:border-black'
              "
              @click="selectedSize = String(size)"
            >
              {{ size }}
            </button>
          </div>
        </div>

        <p v-if="errorMsg" class="text-xs font-medium text-red-600">{{ errorMsg }}</p>

        <div class="flex gap-3 pt-2">
          <div class="flex-1">
            <BaseButton variant="primary" size="lg" full-width @click="handleAddToCart">
              Sepete Ekle
            </BaseButton>
          </div>
          <BaseButton variant="outline" size="lg" @click="handleToggleFavorite">
            {{ isFav ? '❤️' : '🤍' }}
          </BaseButton>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="py-20 text-center">
    <p class="text-base font-semibold text-neutral-700">Ürün bulunamadı.</p>
    <NuxtLink to="/" class="mt-3 inline-block text-sm font-semibold text-black underline">
      Ana sayfaya dön
    </NuxtLink>
  </div>
</template>
<script setup lang="ts">
import { useCartStore } from '../../stores/cart';
import { useFavoritesStore } from '../../stores/favorites';
import { useUiStore } from '../../stores/ui';
import BaseButton from '../../components/atoms/BaseButton.vue';
import BasePrice from '../../components/atoms/BasePrice.vue';
import BaseBadge from '../../components/atoms/BaseBadge.vue';

interface ProductVariant {
  size: number | string;
  stock: number;
  color: string;
  colorHex?: string;
}

interface ProductDetail {
  id: string;
  slug: string;
  name: string;
  brandName: string;
  categorySlug: string;
  price: number;
  originalPrice?: number;
  discountRate?: number;
  description?: string;
  images: string[];
  variants: ProductVariant[];
  isNew?: boolean;
}

interface ApiProductResponse {
  success: boolean;
  data: ProductDetail;
}

const route = useRoute();
const cartStore = useCartStore();
const favoritesStore = useFavoritesStore();
const uiStore = useUiStore();

const slug = computed(() => String(route.params.slug ?? ''));

const { data: apiResponse, pending } = await useFetch<ApiProductResponse>(
  () => `http://localhost:3001/api/products/${slug.value}`,
  { watch: [slug] }
);

const product = computed(() => apiResponse.value?.data ?? null);

const selectedSize = ref<string>('');
const selectedColor = ref<string>('');
const activeImage = ref<string>('');
const errorMsg = ref<string>('');

const uniqueColors = computed(() => {
  if (!product.value?.variants) return [];
  const seen = new Set<string>();
  return product.value.variants.filter((v) => {
    if (seen.has(v.color)) return false;
    seen.add(v.color);
    return true;
  });
});

const uniqueSizes = computed(() => {
  if (!product.value?.variants) return [];
  const seen = new Set<string>();
  return product.value.variants
    .map((v) => String(v.size))
    .filter((s) => {
      if (seen.has(s)) return false;
      seen.add(s);
      return true;
    });
});

watch(
  product,
  (val) => {
    if (val) {
      activeImage.value = val.images?.[0] ?? '';
      selectedColor.value = uniqueColors.value[0]?.color ?? '';
      selectedSize.value = uniqueSizes.value[0] ?? '';
    }
  },
  { immediate: true }
);

const isFav = computed(() =>
  product.value ? favoritesStore.isFavorite(product.value.id) : false
);

function handleAddToCart(): void {
  if (!product.value) return;
  if (uniqueSizes.value.length > 0 && !selectedSize.value) {
    errorMsg.value = 'Lütfen bir beden seçin.';
    return;
  }
  errorMsg.value = '';
  cartStore.addItem({
    productId: product.value.id,
    name: product.value.name,
    price: product.value.price,
    image: activeImage.value || product.value.images[0] || '',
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
  <div v-if="pending" class="py-20 text-center text-sm text-neutral-500">
    Ürün yükleniyor...
  </div>

  <div v-else-if="product" class="space-y-8">
    <nav class="text-xs text-neutral-500">
      <NuxtLink to="/" class="hover:text-black">Ana Sayfa</NuxtLink>
      <span class="mx-1">/</span>
      <NuxtLink :to="`/kategori/${product.categorySlug}`" class="hover:text-black capitalize">
        {{ product.categorySlug }}
      </NuxtLink>
      <span class="mx-1">/</span>
      <span class="text-neutral-900">{{ product.name }}</span>
    </nav>

    <div class="grid grid-cols-1 gap-8 md:grid-cols-2">
      <!-- Görseller -->
      <div class="space-y-3">
        <div class="overflow-hidden rounded-xl border border-neutral-200 bg-white">
          <img
            :src="activeImage || product.images[0]"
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
            <BaseBadge v-if="product.discountRate" variant="sale">
              -%{{ product.discountRate }}
            </BaseBadge>
          </div>
          <p class="text-xs font-semibold uppercase tracking-wider text-neutral-500">
            {{ product.brandName }}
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
        <div v-if="uniqueColors.length > 0">
          <p class="mb-2 text-xs font-bold uppercase tracking-wider text-neutral-700">
            Renk: <span class="font-normal text-neutral-500">{{ selectedColor }}</span>
          </p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="c in uniqueColors"
              :key="c.color"
              type="button"
              class="flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors"
              :class="
                selectedColor === c.color
                  ? 'border-black bg-black text-white'
                  : 'border-neutral-300 bg-white text-neutral-800 hover:border-black'
              "
              @click="selectedColor = c.color"
            >
              <span
                v-if="c.colorHex"
                class="h-3 w-3 rounded-full border border-neutral-300"
                :style="{ backgroundColor: c.colorHex }"
              />
              {{ c.color }}
            </button>
          </div>
        </div>

        <!-- Beden Seçimi -->
        <div v-if="uniqueSizes.length > 0">
          <p class="mb-2 text-xs font-bold uppercase tracking-wider text-neutral-700">
            Beden: <span class="font-normal text-neutral-500">{{ selectedSize }}</span>
          </p>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="size in uniqueSizes"
              :key="size"
              type="button"
              class="min-w-[3rem] rounded-md border px-3 py-2 text-xs font-semibold transition-colors"
              :class="
                selectedSize === size
                  ? 'border-black bg-black text-white'
                  : 'border-neutral-300 bg-white text-neutral-800 hover:border-black'
              "
              @click="selectedSize = size"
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
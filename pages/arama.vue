<script setup lang="ts">
import { useCatalogStore } from '../stores/catalog';
import ProductCard from '../components/molecules/ProductCard.vue';

const route = useRoute();
const catalogStore = useCatalogStore();

const query = computed(() => String(route.query.q ?? '').trim());

// Filtre state'leri
const selectedCategory = ref('all');
const selectedBrand = ref('all');
const maxPrice = ref<number | null>(null);
const sortBy = ref<'default' | 'price-asc' | 'price-desc' | 'name-asc'>('default');

await useAsyncData('search-all-products', async () => {
  await catalogStore.fetchProducts({ limit: 100 });
  return true;
});

function normalizeTr(text: unknown): string {
  return String(text ?? '')
    .toLocaleLowerCase('tr-TR')
    .replaceAll('ı', 'i')
    .replaceAll('ğ', 'g')
    .replaceAll('ü', 'u')
    .replaceAll('ş', 's')
    .replaceAll('ö', 'o')
    .replaceAll('ç', 'c');
}

const categories = computed(() => {
  const set = new Set<string>();
  for (const p of catalogStore.products) {
    const c = (p as Record<string, unknown>).category ?? (p as Record<string, unknown>).categorySlug;
    if (c) set.add(String(c));
  }
  return Array.from(set).sort();
});

const brands = computed(() => {
  const set = new Set<string>();
  for (const p of catalogStore.products) {
    const b = (p as Record<string, unknown>).brand ?? (p as Record<string, unknown>).brandName;
    if (b) set.add(String(b));
  }
  return Array.from(set).sort();
});

const results = computed(() => {
  const q = normalizeTr(query.value);

  let list = catalogStore.products.filter((p) => {
    const item = p as Record<string, unknown>;

    if (q) {
      const haystack = normalizeTr(
        [
          item.name,
          item.title,
          item.brand,
          item.brandName,
          item.category,
          item.categorySlug,
          item.description,
        ].join(' ')
      );

      const isShoeQuery = q === 'ayakkabi' || q === 'sneaker' || q === 'sneakers';
      const matchesShoe =
        isShoeQuery &&
        (haystack.includes('ayakkabi') ||
          haystack.includes('sneaker') ||
          haystack.includes('bot') ||
          haystack.includes('shoe') ||
          haystack.includes('vans') ||
          haystack.includes('converse') ||
          haystack.includes('north face') ||
          haystack.includes('nike') ||
          haystack.includes('adidas') ||
          haystack.includes('puma') ||
          haystack.includes('new balance'));

      if (!haystack.includes(q) && !matchesShoe) return false;
    }

    if (selectedCategory.value !== 'all') {
      const c = String(item.category ?? item.categorySlug ?? '');
      if (c !== selectedCategory.value) return false;
    }

    if (selectedBrand.value !== 'all') {
      const b = String(item.brand ?? item.brandName ?? '');
      if (b !== selectedBrand.value) return false;
    }

    if (maxPrice.value !== null && maxPrice.value > 0) {
      const price = Number(item.price ?? 0);
      if (price > maxPrice.value) return false;
    }

    return true;
  });

  if (sortBy.value === 'price-asc') {
    list = [...list].sort((a, b) => Number(a.price ?? 0) - Number(b.price ?? 0));
  } else if (sortBy.value === 'price-desc') {
    list = [...list].sort((a, b) => Number(b.price ?? 0) - Number(a.price ?? 0));
  } else if (sortBy.value === 'name-asc') {
    list = [...list].sort((a, b) =>
      String((a as Record<string, unknown>).name ?? '').localeCompare(
        String((b as Record<string, unknown>).name ?? ''),
        'tr'
      )
    );
  }

  return list;
});

function clearFilters(): void {
  selectedCategory.value = 'all';
  selectedBrand.value = 'all';
  maxPrice.value = null;
  sortBy.value = 'default';
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-wrap items-end justify-between gap-4 border-b border-neutral-200 pb-4">
      <div>
        <h1 class="text-2xl font-black tracking-tight text-neutral-900">
          {{ query ? `"${query}" için arama sonuçları` : 'Tüm Ürünler' }}
        </h1>
        <p class="mt-1 text-sm text-neutral-500">
          {{ results.length }} ürün bulundu
        </p>
      </div>

      <div class="flex items-center gap-2">
        <label for="sort-select" class="text-xs font-semibold text-neutral-600">Sırala:</label>
        <select
          id="sort-select"
          v-model="sortBy"
          class="rounded-md border border-neutral-300 bg-white px-3 py-1.5 text-sm focus:border-black focus:outline-none"
        >
          <option value="default">Önerilen</option>
          <option value="price-asc">Fiyat: Artan</option>
          <option value="price-desc">Fiyat: Azalan</option>
          <option value="name-asc">İsim: A-Z</option>
        </select>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-6 lg:grid-cols-4">
      <!-- Sol Filtre Paneli -->
      <aside class="h-fit space-y-4 rounded-xl border border-neutral-200 bg-white p-4">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-black uppercase tracking-wide text-neutral-900">Filtreler</h2>
          <button
            type="button"
            class="text-xs font-semibold text-neutral-500 underline hover:text-black"
            @click="clearFilters"
          >
            Temizle
          </button>
        </div>

        <div v-if="categories.length > 0" class="space-y-1.5">
          <label class="block text-xs font-semibold text-neutral-700">Kategori</label>
          <select
            v-model="selectedCategory"
            class="w-full rounded-md border border-neutral-300 px-2.5 py-1.5 text-sm focus:border-black focus:outline-none"
          >
            <option value="all">Tümü</option>
            <option v-for="cat in categories" :key="cat" :value="cat">
              {{ cat }}
            </option>
          </select>
        </div>

        <div v-if="brands.length > 0" class="space-y-1.5">
          <label class="block text-xs font-semibold text-neutral-700">Marka</label>
          <select
            v-model="selectedBrand"
            class="w-full rounded-md border border-neutral-300 px-2.5 py-1.5 text-sm focus:border-black focus:outline-none"
          >
            <option value="all">Tümü</option>
            <option v-for="brand in brands" :key="brand" :value="brand">
              {{ brand }}
            </option>
          </select>
        </div>

        <div class="space-y-1.5">
          <label class="block text-xs font-semibold text-neutral-700">Maksimum Fiyat (TL)</label>
          <input
            v-model.number="maxPrice"
            type="number"
            min="0"
            placeholder="Örn: 5000"
            class="w-full rounded-md border border-neutral-300 px-2.5 py-1.5 text-sm focus:border-black focus:outline-none"
          />
        </div>
      </aside>

      <!-- Ürün Grid -->
      <div class="lg:col-span-3">
        <div
          v-if="results.length > 0"
          class="grid grid-cols-2 gap-4 sm:grid-cols-3"
        >
          <ProductCard
            v-for="product in results"
            :key="product.id"
            :product="product"
          />
        </div>

        <div
          v-else
          class="rounded-xl border border-dashed border-neutral-300 bg-white py-16 text-center"
        >
          <p class="text-sm font-medium text-neutral-600">
            {{ query ? `"${query}" ile eşleşen ürün bulunamadı.` : 'Seçili filtrelere uygun ürün bulunamadı.' }}
          </p>
          <button
            type="button"
            class="mt-3 text-sm font-semibold text-black underline"
            @click="clearFilters"
          >
            Filtreleri temizle
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
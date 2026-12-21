import { defineStore } from 'pinia';
import { $fetch } from 'ofetch';
import type { ApiResponse, Banner, Brand, Campaign, Category, Product, ProductQueryParams } from '../types';

const API_BASE = 'http://localhost:3001/api';

export const useCatalogStore = defineStore('catalog', {
  state: () => ({
    products: [] as Product[],
    featuredProducts: [] as Product[],
    categories: [] as Category[],
    brands: [] as Brand[],
    banners: [] as Banner[],
    campaigns: [] as Campaign[],
    activeProduct: null as Product | null,
    meta: {
      total: 0,
      page: 1,
      limit: 12,
      totalPages: 1,
    },
    loading: false,
    error: null as string | null,
  }),
  actions: {
    async fetchProducts(params: ProductQueryParams = {}) {
      this.loading = true;
      this.error = null;
      try {
        const res = await $fetch<ApiResponse<Product[]>>(`${API_BASE}/products`, { params });
        this.products = res.data;
        if (res.meta) {
          this.meta = res.meta;
        }
      } catch (err) {
        this.error = err instanceof Error ? err.message : 'Ürünler yüklenemedi.';
      } finally {
        this.loading = false;
      }
    },
    async fetchFeaturedProducts() {
      try {
        const res = await $fetch<ApiResponse<Product[]>>(`${API_BASE}/products/featured`);
        this.featuredProducts = res.data;
      } catch {
        this.featuredProducts = [];
      }
    },
    async fetchProductBySlug(slug: string) {
      this.loading = true;
      this.error = null;
      try {
        const res = await $fetch<ApiResponse<Product>>(`${API_BASE}/products/${slug}`);
        this.activeProduct = res.data;
      } catch (err) {
        this.activeProduct = null;
        this.error = err instanceof Error ? err.message : 'Ürün bulunamadı.';
      } finally {
        this.loading = false;
      }
    },
    async fetchCategories() {
      try {
        const res = await $fetch<ApiResponse<Category[]>>(`${API_BASE}/categories`);
        this.categories = res.data;
      } catch {
        this.categories = [];
      }
    },
    async fetchBrands() {
      try {
        const res = await $fetch<ApiResponse<Brand[]>>(`${API_BASE}/brands`);
        this.brands = res.data;
      } catch {
        this.brands = [];
      }
    },
    async fetchBanners() {
      try {
        const res = await $fetch<ApiResponse<Banner[]>>(`${API_BASE}/banners`);
        this.banners = res.data;
      } catch {
        this.banners = [];
      }
    },
    async fetchCampaigns() {
      try {
        const res = await $fetch<ApiResponse<Campaign[]>>(`${API_BASE}/campaigns`);
        this.campaigns = res.data;
      } catch {
        this.campaigns = [];
      }
    },
  },
});
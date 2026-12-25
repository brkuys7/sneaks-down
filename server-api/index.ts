import express, { type Request, type Response } from 'express';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import type { ApiResponse, Banner, Brand, Campaign, Category, Product } from '../types/index.ts';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const dataDir = path.resolve(process.cwd(), 'server-api', 'data');

const loadJson = <T>(filename: string): T => {
  const filePath = path.join(dataDir, filename);
  return JSON.parse(fs.readFileSync(filePath, 'utf-8')) as T;
};

const products = loadJson<Product[]>('products.json');
const categories = loadJson<Category[]>('categories.json');
const brands = loadJson<Brand[]>('brands.json');
const banners = loadJson<Banner[]>('banners.json');
const campaigns = loadJson<Campaign[]>('campaigns.json');

// 1. Sağlık kontrolü
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ success: true, data: { status: 'ok', productCount: products.length } });
});

// 2. Ürün listesi (filtreleme, sıralama, sayfalama destekli)
app.get('/api/products', (req: Request, res: Response) => {
  const { category, brand, search, minPrice, maxPrice, size, sort, page = '1', limit = '12' } = req.query;

  let filtered = [...products];

  if (typeof category === 'string' && category.trim()) {
    filtered = filtered.filter((p) => p.categorySlug === category);
  }
  if (typeof brand === 'string' && brand.trim()) {
    filtered = filtered.filter((p) => p.brandName.toLowerCase().replaceAll(' ', '-') === brand.toLowerCase() || p.brandId === brand);
  }
  if (typeof search === 'string' && search.trim()) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (p) => p.name.toLowerCase().includes(q) || p.brandName.toLowerCase().includes(q) || p.categorySlug.toLowerCase().includes(q)
    );
  }
  if (typeof minPrice === 'string' && !Number.isNaN(Number(minPrice))) {
    filtered = filtered.filter((p) => p.price >= Number(minPrice));
  }
  if (typeof maxPrice === 'string' && !Number.isNaN(Number(maxPrice))) {
    filtered = filtered.filter((p) => p.price <= Number(maxPrice));
  }
  if (typeof size === 'string' && size.trim()) {
    filtered = filtered.filter((p) => p.variants.some((v) => String(v.size) === size && v.stock > 0));
  }

  switch (sort) {
    case 'price_asc':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price_desc':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      filtered.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
      break;
    case 'popular':
      filtered.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
    default:
      break;
  }

  const pageNum = Math.max(1, Number(page) || 1);
  const limitNum = Math.max(1, Math.min(200, Number(limit) || 12));
  const start = (pageNum - 1) * limitNum;
  const paginated = filtered.slice(start, start + limitNum);

  const response: ApiResponse<Product[]> = {
    success: true,
    data: paginated,
    meta: {
      total: filtered.length,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(filtered.length / limitNum),
    },
  };

  res.json(response);
});

// 3. Öne çıkan ürünler
app.get('/api/products/featured', (_req: Request, res: Response) => {
  res.json({ success: true, data: products.filter((p) => p.isFeatured).slice(0, 8) });
});

// 4. Ürün detay (slug veya id)
app.get('/api/products/:slugOrId', (req: Request, res: Response) => {
  const { slugOrId } = req.params;
  const product = products.find((p) => p.slug === slugOrId || p.id === slugOrId);
  if (!product) {
    res.status(404).json({ success: false, message: 'Ürün bulunamadı' });
    return;
  }
  res.json({ success: true, data: product });
});

// 5. Benzer ürünler
app.get('/api/products/:id/similar', (req: Request, res: Response) => {
  const current = products.find((p) => p.id === req.params.id || p.slug === req.params.id);
  if (!current) {
    res.status(404).json({ success: false, message: 'Ürün bulunamadı' });
    return;
  }
  const similar = products
    .filter((p) => p.id !== current.id && (p.categoryId === current.categoryId || p.brandId === current.brandId))
    .slice(0, 4);
  res.json({ success: true, data: similar });
});

// 6. Kategori listesi
app.get('/api/categories', (_req: Request, res: Response) => {
  res.json({ success: true, data: categories });
});

// 7. Tekil kategori
app.get('/api/categories/:slug', (req: Request, res: Response) => {
  const cat = categories.find((c) => c.slug === req.params.slug);
  if (!cat) {
    res.status(404).json({ success: false, message: 'Kategori bulunamadı' });
    return;
  }
  res.json({ success: true, data: cat });
});

// 8. Marka listesi
app.get('/api/brands', (_req: Request, res: Response) => {
  res.json({ success: true, data: brands });
});

// 9. Tekil marka
app.get('/api/brands/:slug', (req: Request, res: Response) => {
  const brand = brands.find((b) => b.slug === req.params.slug);
  if (!brand) {
    res.status(404).json({ success: false, message: 'Marka bulunamadı' });
    return;
  }
  res.json({ success: true, data: brand });
});

// 10. Kampanyalar
app.get('/api/campaigns', (_req: Request, res: Response) => {
  res.json({ success: true, data: campaigns });
});

// 11. Bannerlar
app.get('/api/banners', (_req: Request, res: Response) => {
  res.json({ success: true, data: banners });
});

// 12. Arama önerileri
app.get('/api/search/suggestions', (req: Request, res: Response) => {
  const q = typeof req.query.q === 'string' ? req.query.q.toLowerCase().trim() : '';
  if (!q) {
    res.json({ success: true, data: [] });
    return;
  }
  const matches = products
    .filter((p) => p.name.toLowerCase().includes(q) || p.brandName.toLowerCase().includes(q))
    .slice(0, 6)
    .map((p) => ({ id: p.id, slug: p.slug, name: p.name, brandName: p.brandName, price: p.price, image: p.images[0] }));
  res.json({ success: true, data: matches });
});

// 13. Filtre seçenekleri (beden / renk / fiyat aralığı)
app.get('/api/filters', (_req: Request, res: Response) => {
  const sizes = Array.from(new Set(products.flatMap((p) => p.variants.map((v) => String(v.size)))));
  const prices = products.map((p) => p.price);
  res.json({
    success: true,
    data: {
      brands,
      categories,
      sizes,
      priceRange: { min: Math.min(...prices), max: Math.max(...prices) },
    },
  });
});

app.listen(PORT, () => {
  console.log(`Express API çalışıyor: http://localhost:${PORT}`);
});
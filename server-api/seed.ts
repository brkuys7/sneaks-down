import fs from 'node:fs';
import path from 'node:path';
import type { Brand, Category, Product, Banner, Campaign } from '../types/index.ts';

const dataDir = path.resolve(process.cwd(), 'server-api', 'data');
fs.mkdirSync(dataDir, { recursive: true });

const brands: Brand[] = [
  { id: 'b1', name: 'Nike', slug: 'nike', description: 'Just Do It.' },
  { id: 'b2', name: 'Jordan', slug: 'jordan', description: 'İkonik basketbol ve sokak stili.' },
  { id: 'b3', name: 'Adidas', slug: 'adidas', description: 'Originals ve performans koleksiyonları.' },
  { id: 'b4', name: 'New Balance', slug: 'new-balance', description: 'Konfor ve retro koşu silüetleri.' },
  { id: 'b5', name: 'Puma', slug: 'puma', description: 'Hız ve sokak modasının kesişimi.' },
  { id: 'b6', name: 'Vans', slug: 'vans', description: 'Off The Wall kaykay kültürü.' },
  { id: 'b7', name: 'Converse', slug: 'converse', description: 'Klasik kanvas ve zamansız tasarım.' },
  { id: 'b8', name: 'The North Face', slug: 'the-north-face', description: 'Outdoor ve şehir dayanıklılığı.' },
];

const categories: Category[] = [
  { id: 'c1', name: 'Sneaker', slug: 'sneaker', description: 'Günlük ve ikonik spor ayakkabılar' },
  { id: 'c2', name: 'Basketbol Ayakkabısı', slug: 'basketbol-ayakkabisi', description: 'Saha ve sokak için yüksek performans' },
  { id: 'c3', name: 'Koşu Ayakkabısı', slug: 'kosu-ayakkabisi', description: 'Hafif ve yastıklamalı koşu modelleri' },
  { id: 'c4', name: 'Bot & Outdoor', slug: 'bot-outdoor', description: 'Zorlu hava koşullarına uygun modeller' },
  { id: 'c5', name: 'Sweatshirt & Hoodie', slug: 'sweatshirt-hoodie', description: 'Oversize ve rahat sokak giyimi' },
  { id: 'c6', name: 'Tişört', slug: 'tisort', description: 'Baskılı ve basic t-shirt çeşitleri' },
  { id: 'c7', name: 'Eşofman Altı', slug: 'esofman-alti', description: 'Jogger ve bol kesim eşofmanlar' },
  { id: 'c8', name: 'Ceket & Mont', slug: 'ceket-mont', description: 'Mevsimlik rüzgarlık ve kışlık montlar' },
  { id: 'c9', name: 'Çanta', slug: 'canta', description: 'Sırt ve bel çantaları' },
  { id: 'c10', name: 'Şapka & Aksesuar', slug: 'sapka-aksesuar', description: 'Cap, bere ve çorap koleksiyonu' },
];

const models = [
  'Air Force 1 Low', 'Dunk Low Retro', 'Air Max 90', 'Air Jordan 1 Mid',
  'Samba OG', 'Gazelle Indoor', 'Forum Low', '9060 Suede', '550 Classic',
  'Suede Classic', 'Old Skool', 'Chuck 70 High', '1996 Retro Nuptse', 'Tech Fleece'
];

const colors = [
  { color: 'Siyah', colorHex: '#111111' },
  { color: 'Beyaz', colorHex: '#F5F5F5' },
  { color: 'Gri', colorHex: '#808080' },
  { color: 'Lacivert', colorHex: '#1B2A4A' },
  { color: 'Kırmızı', colorHex: '#C62828' },
];

const products: Product[] = Array.from({ length: 105 }, (_, i) => {
  const brand = brands[i % brands.length]!;
  const category = categories[i % categories.length]!;
  const model = models[i % models.length]!;
  const isShoe = i % 10 < 4;
  const sizes = isShoe ? [38, 39, 40, 41, 42, 43, 44] : ['S', 'M', 'L', 'XL'];
  const basePrice = isShoe ? 2800 + (i % 8) * 650 : 900 + (i % 6) * 450;
  const hasDiscount = i % 3 === 0;
  const discountRate = hasDiscount ? 15 + (i % 3) * 5 : 0;
  const price = hasDiscount ? Math.round(basePrice * (1 - discountRate / 100)) : basePrice;
  const slug = `${brand.slug}-${model.toLowerCase().replaceAll(' ', '-')}-${i + 1}`;

  return {
    id: `p${i + 1}`,
    slug,
    name: `${brand.name} ${model} #${i + 1}`,
    brandId: brand.id,
    brandName: brand.name,
    categoryId: category.id,
    categorySlug: category.slug,
    price,
    originalPrice: hasDiscount ? basePrice : undefined,
    discountRate: hasDiscount ? discountRate : undefined,
    description: `${brand.name} imzalı ${model}, günlük sokak stilin ve yüksek konfor için tasarlandı. Dayanıklı malzeme yapısı ve zamansız silüetiyle dolabının favori parçası olmaya aday.`,
    images: [
      `https://picsum.photos/seed/${slug}-1/600/600`,
      `https://picsum.photos/seed/${slug}-2/600/600`,
      `https://picsum.photos/seed/${slug}-3/600/600`,
    ],
    variants: sizes.map((size, sIdx) => {
      const c = colors[(i + sIdx) % colors.length]!;
      return { size, stock: 5 + ((i + sIdx) % 15), color: c.color, colorHex: c.colorHex };
    }),
    rating: Number((3.8 + (i % 13) * 0.1).toFixed(1)),
    reviewCount: 4 + (i * 3) % 45,
    isNew: i < 20,
    isFeatured: i % 5 === 0,
  };
});

const banners: Banner[] = [
  {
    id: 'bn1',
    title: 'Yeni Sezon Sneaker Koleksiyonu',
    subtitle: 'Sokak stilini yansıtan en yeni silüetler stoklarda.',
    image: 'https://picsum.photos/seed/hero-sneaker-1/1400/550',
    link: '/kategori/sneaker',
    ctaText: 'Koleksiyonu Keşfet',
  },
  {
    id: 'bn2',
    title: 'Jordan & Basketbol Efsaneleri',
    subtitle: 'Saha ruhunu sokağa taşıyan ikonik modeller.',
    image: 'https://picsum.photos/seed/hero-jordan-2/1400/550',
    link: '/marka/jordan',
    ctaText: 'Jordan Modelleri',
  },
];

const campaigns: Campaign[] = [
  {
    id: 'cmp1',
    slug: 'kis-sezonu-indirimi',
    title: 'Sezon Sonu %30\'a Varan İndirim',
    description: 'Seçili sneaker, bot ve dış giyim ürünlerinde büyük fırsatlar seni bekliyor.',
    bannerImage: 'https://picsum.photos/seed/campaign-1/1000/400',
    discountText: '%30 İndirim',
    endDate: '2027-01-31',
  },
  {
    id: 'cmp2',
    slug: 'streetwear-kombin-firsatlari',
    title: 'Streetwear Kombin Günleri',
    description: 'Hoodie ve eşofman altı alışverişlerinde ekstra avantaj.',
    bannerImage: 'https://picsum.photos/seed/campaign-2/1000/400',
    discountText: 'Ekstra %15',
    endDate: '2027-02-15',
  },
];

fs.writeFileSync(path.join(dataDir, 'brands.json'), JSON.stringify(brands, null, 2));
fs.writeFileSync(path.join(dataDir, 'categories.json'), JSON.stringify(categories, null, 2));
fs.writeFileSync(path.join(dataDir, 'products.json'), JSON.stringify(products, null, 2));
fs.writeFileSync(path.join(dataDir, 'banners.json'), JSON.stringify(banners, null, 2));
fs.writeFileSync(path.join(dataDir, 'campaigns.json'), JSON.stringify(campaigns, null, 2));

console.log(`Seed tamamlandı: ${products.length} ürün, ${categories.length} kategori, ${brands.length} marka.`);
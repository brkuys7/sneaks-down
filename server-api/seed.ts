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
  { id: 'c10', name: 'Şapka & Aksesuar', slug: 'sapka-aksesuar', description: 'Şapka, bere ve günlük aksesuarlar' },
];

const categoryCatalog: Record<
  string,
  {
    items: { brandId: string; model: string }[];
    sizes: (number | string)[];
    minPrice: number;
    stepPrice: number;
    images: string[];
  }
> = {
  'sneaker': {
    items: [
      { brandId: 'b1', model: 'Air Force 1 Low' },
      { brandId: 'b1', model: 'Dunk Low Retro' },
      { brandId: 'b3', model: 'Samba OG' },
      { brandId: 'b4', model: '9060 Suede' },
      { brandId: 'b6', model: 'Old Skool Classic' },
    ],
    sizes: [38, 39, 40, 41, 42, 43, 44],
    minPrice: 3200,
    stepPrice: 550,
    images: ['/images/sneaker-white.png', '/images/sneaker-black-white.png', '/images/sneaker-beige-olive.png'],
  },
  'basketbol-ayakkabisi': {
    items: [
      { brandId: 'b2', model: 'Air Jordan 1 Mid' },
      { brandId: 'b2', model: 'Air Jordan 4 Retro' },
      { brandId: 'b1', model: 'LeBron XXI' },
      { brandId: 'b3', model: 'Harden Vol. 8' },
      { brandId: 'b5', model: 'MB.03 Lo' },
    ],
    sizes: [40, 41, 42, 43, 44, 45],
    minPrice: 4200,
    stepPrice: 700,
    images: ['/images/sneaker-black-red.png', '/images/sneaker-high-top.png'],
  },
  'kosu-ayakkabisi': {
    items: [
      { brandId: 'b1', model: 'Pegasus 41' },
      { brandId: 'b3', model: 'Ultraboost Light' },
      { brandId: 'b4', model: 'Fresh Foam X 1080' },
      { brandId: 'b5', model: 'Velocity Nitro 3' },
      { brandId: 'b1', model: 'Air Zoom Vomero 17' },
    ],
    sizes: [38, 39, 40, 41, 42, 43, 44],
    minPrice: 3600,
    stepPrice: 600,
    images: ['/images/sneaker-grey-run.png', '/images/sneaker-white.png'],
  },
  'bot-outdoor': {
    items: [
      { brandId: 'b8', model: 'VECTIV Exploris Mid' },
      { brandId: 'b8', model: 'Thermoball Traction Bootie' },
      { brandId: 'b3', model: 'Terrex Free Hiker 2' },
      { brandId: 'b1', model: 'ACG Mountain Fly 2' },
      { brandId: 'b7', model: 'Chuck Taylor Lugged Winter' },
    ],
    sizes: [39, 40, 41, 42, 43, 44],
    minPrice: 4500,
    stepPrice: 750,
    images: ['/images/sneaker-high-top.png', '/images/sneaker-beige-olive.png'],
  },
  'sweatshirt-hoodie': {
    items: [
      { brandId: 'b1', model: 'Club Fleece Hoodie' },
      { brandId: 'b1', model: 'Tech Fleece Fermuarlı Hoodie' },
      { brandId: 'b3', model: 'Trefoil Essentials Hoodie' },
      { brandId: 'b2', model: 'Brooklyn Fleece Sweatshirt' },
      { brandId: 'b8', model: 'Drew Peak Pullover Hoodie' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    minPrice: 1800,
    stepPrice: 450,
    images: ['/images/hoodie-black.png', '/images/hoodie-grey.png'],
  },
  'tisort': {
    items: [
      { brandId: 'b1', model: 'Sportswear Club Basic Tişört' },
      { brandId: 'b3', model: 'Originals Adicolor 3-Stripes Tişört' },
      { brandId: 'b2', model: 'Flight Essentials Oversize Tişört' },
      { brandId: 'b6', model: 'Classic Logo Baskılı Tişört' },
      { brandId: 'b8', model: 'Simple Dome Pamuklu Tişört' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    minPrice: 750,
    stepPrice: 200,
    images: ['/images/tshirt-white.png', '/images/tshirt-black.png'],
  },
  'esofman-alti': {
    items: [
      { brandId: 'b1', model: 'Tech Fleece Jogger Eşofman Altı' },
      { brandId: 'b3', model: 'Firebird Track Pant' },
      { brandId: 'b5', model: 'T7 Iconic Eşofman Altı' },
      { brandId: 'b2', model: 'Essentials Fleece Pant' },
      { brandId: 'b4', model: 'Athletics Heavyweight Jogger' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    minPrice: 1650,
    stepPrice: 400,
    images: ['/images/joggers-grey.png', '/images/joggers-black.png'],
  },
  'ceket-mont': {
    items: [
      { brandId: 'b8', model: '1996 Retro Nuptse Şişme Mont' },
      { brandId: 'b8', model: 'Antora Rüzgarlık Ceket' },
      { brandId: 'b1', model: 'Windrunner Kapüşonlu Ceket' },
      { brandId: 'b3', model: 'Adicolor Classic Rüzgarlık' },
      { brandId: 'b2', model: 'Essentials Puffer Mont' },
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    minPrice: 3400,
    stepPrice: 950,
    images: ['/images/jacket-black.png', '/images/jacket-olive.png'],
  },
  'canta': {
    items: [
      { brandId: 'b1', model: 'Brasilia 9.5 Sırt Çantası' },
      { brandId: 'b8', model: 'Borealis Classic Sırt Çantası' },
      { brandId: 'b6', model: 'Old Skool III Sırt Çantası' },
      { brandId: 'b3', model: 'Originals Bel Çantası' },
      { brandId: 'b1', model: 'Heritage Crossbody Omuz Çantası' },
    ],
    sizes: ['Tek Beden'],
    minPrice: 950,
    stepPrice: 450,
    images: ['/images/backpack-black.png', '/images/bag-grey.png'],
  },
  'sapka-aksesuar': {
    items: [
      { brandId: 'b1', model: 'Futura Wash Cap Şapka' },
      { brandId: 'b8', model: 'Logo Box Cuffed Bere' },
      { brandId: 'b3', model: 'Trefoil Baseball Cap' },
      { brandId: 'b1', model: "Everyday Cushioned 3'lü Çorap" },
      { brandId: 'b7', model: 'Tipoff Chuck Patch Bere' },
    ],
    sizes: ['Tek Beden'],
    minPrice: 450,
    stepPrice: 200,
    images: ['/images/cap-black.png', '/images/beanie-black.png'],
  },
};

const colors = [
  { color: 'Siyah', colorHex: '#111111' },
  { color: 'Beyaz', colorHex: '#F5F5F5' },
  { color: 'Gri', colorHex: '#808080' },
  { color: 'Lacivert', colorHex: '#1B2A4A' },
  { color: 'Kırmızı', colorHex: '#C62828' },
];

const products: Product[] = [];
let idx = 0;

for (const category of categories) {
  const cfg = categoryCatalog[category.slug];
  if (!cfg) continue;

  cfg.items.forEach((item, itemIdx) => {
    const brand = brands.find((b) => b.id === item.brandId)!;
    const basePrice = cfg.minPrice + itemIdx * cfg.stepPrice;
    const hasDiscount = idx % 3 === 0;
    const discountRate = hasDiscount ? 15 + (idx % 3) * 5 : 0;
    const price = hasDiscount ? Math.round(basePrice * (1 - discountRate / 100)) : basePrice;
    const slug = `${brand.slug}-${item.model.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${idx + 1}`;
    const chosenImage = cfg.images[itemIdx % cfg.images.length]!;

    products.push({
      id: `p${idx + 1}`,
      slug,
      name: `${brand.name} ${item.model}`,
      brandId: brand.id,
      brandName: brand.name,
      categoryId: category.id,
      categorySlug: category.slug,
      price,
      originalPrice: hasDiscount ? basePrice : undefined,
      discountRate: hasDiscount ? discountRate : undefined,
      description: `${brand.name} imzalı ${item.model}, ${category.name.toLowerCase()} kategorisinde günlük konfor ve sokak stilini bir araya getirir.`,
      images: [chosenImage],
      variants: cfg.sizes.map((size, sIdx) => {
        const c = colors[(idx + sIdx) % colors.length]!;
        return { size, stock: 5 + ((idx + sIdx) % 15), color: c.color, colorHex: c.colorHex };
      }),
      rating: Number((4.0 + (idx % 10) * 0.1).toFixed(1)),
      reviewCount: 6 + (idx * 3) % 45,
      isNew: itemIdx === 0 || idx < 10,
      isFeatured: itemIdx === 0,
    });
    idx++;
  });
}

const banners: Banner[] = [
  {
    id: 'bn1',
    title: 'Yeni Sezon Sneaker Koleksiyonu',
    subtitle: 'Sokak stilini yansıtan en yeni silüetler stoklarda.',
    image: '/images/sneaker-white.png',
    link: '/kategori/sneaker',
    ctaText: 'Koleksiyonu Keşfet',
  },
  {
    id: 'bn2',
    title: 'Jordan & Basketbol Efsaneleri',
    subtitle: 'Saha ruhunu sokağa taşıyan ikonik modeller.',
    image: '/images/sneaker-black-red.png',
    link: '/marka/jordan',
    ctaText: 'Jordan Modelleri',
  },
];

const campaigns: Campaign[] = [
  {
    id: 'cmp1',
    slug: 'kis-sezonu-indirimi',
    title: "Sezon Sonu %30'a Varan İndirim",
    description: 'Seçili sneaker, bot ve dış giyim ürünlerinde büyük fırsatlar seni bekliyor.',
    bannerImage: '/images/jacket-black.png',
    discountText: '%30 İndirim',
    endDate: '2027-01-31',
  },
  {
    id: 'cmp2',
    slug: 'streetwear-kombin-firsatlari',
    title: 'Streetwear Kombin Günleri',
    description: 'Hoodie ve eşofman altı alışverişlerinde ekstra avantaj.',
    bannerImage: '/images/hoodie-black.png',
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
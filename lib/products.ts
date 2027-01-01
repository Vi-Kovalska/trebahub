import type { Product } from '@/types';

const products: Product[] = [
  { id: '1', slug: 'navushnyky-pro', sku: 'TB-AUD-001', name: 'Бездротові навушники Pro', description: 'TWS-навушники з активним шумозаглушенням.', price: 2490, oldPrice: 2990, image: '/products/placeholder.svg', category: 'electronics', subcategory: 'audio', inStock: true, isNew: true, createdAt: '2025-01-10' },
  { id: '2', slug: 'smart-hodynnyk-gold', sku: 'TB-WATCH-002', name: 'Смарт-годинник Gold Edition', description: 'Металевий корпус, пульсометр.', price: 3990, oldPrice: 4490, image: '/products/placeholder.svg', category: 'electronics', subcategory: 'wearables', inStock: true, isNew: true, createdAt: '2025-01-12' },
  { id: '3', slug: 'vedmedyk-classic', sku: 'TB-TOY-003', name: 'Плюшевий ведмедик Classic', description: 'М’який ведмедик 30 см.', price: 690, image: '/products/placeholder.svg', category: 'toys', subcategory: 'plush', inStock: true, createdAt: '2025-01-08' },
  { id: '4', slug: 'geim-pad-wireless', sku: 'TB-GAME-004', name: 'Геймпад Wireless Pro', description: 'Бездротовий контролер.', price: 1590, image: '/products/placeholder.svg', category: 'electronics', subcategory: 'gaming', inStock: true, isNew: true, createdAt: '2025-01-15' },
  { id: '5', slug: 'kolonka-bt', sku: 'TB-AUD-005', name: 'Портативна колонка Bass', description: 'Потужний звук, IPX7.', price: 1890, image: '/products/placeholder.svg', category: 'electronics', subcategory: 'audio', inStock: true, createdAt: '2025-01-05' },
  { id: '6', slug: 'charger-65w', sku: 'TB-CHG-006', name: 'Зарядка GaN 65W', description: 'Швидка зарядка.', price: 990, image: '/products/placeholder.svg', category: 'electronics', subcategory: 'chargers', inStock: true, createdAt: '2025-01-03' },
  { id: '7', slug: 'cable-usbc', sku: 'TB-CHG-007', name: 'Кабель USB-C 2м', description: 'Плетений кабель 100W.', price: 390, image: '/products/placeholder.svg', category: 'electronics', subcategory: 'chargers', inStock: false, createdAt: '2025-01-02' },
  { id: '8', slug: 'konstruktor-space', sku: 'TB-TOY-008', name: 'Конструктор Space Station', description: '450 деталей.', price: 1290, image: '/products/placeholder.svg', category: 'toys', subcategory: 'constructors', inStock: true, isNew: true, createdAt: '2025-01-11' },
  { id: '9', slug: 'nastilna-gra', sku: 'TB-TOY-009', name: 'Настільна гра Catan', description: 'Класична стратегія.', price: 1490, image: '/products/placeholder.svg', category: 'toys', subcategory: 'board-games', inStock: true, createdAt: '2025-01-09' },
  { id: '10', slug: 'chashka-termo', sku: 'TB-HOME-010', name: 'Термокухоль 500мл', description: 'Тримає тепло 12 годин.', price: 590, image: '/products/placeholder.svg', category: 'home', subcategory: 'kitchen', inStock: true, createdAt: '2025-01-07' },
  { id: '11', slug: 'lampa-decor', sku: 'TB-HOME-011', name: 'Настільна лампа Gold', description: 'Тепле світло.', price: 1190, image: '/products/placeholder.svg', category: 'home', subcategory: 'decor', inStock: true, isNew: true, createdAt: '2025-01-06' },
  { id: '12', slug: 'box-storage', sku: 'TB-HOME-012', name: 'Органайзер для зберігання', description: 'Складаний бокс.', price: 450, image: '/products/placeholder.svg', category: 'home', subcategory: 'storage', inStock: true, createdAt: '2025-01-04' },
  { id: '13', slug: 'navushnyky-lite', sku: 'TB-AUD-013', name: 'Навушники Lite', description: 'Бюджетні TWS.', price: 990, image: '/products/placeholder.svg', category: 'electronics', subcategory: 'audio', inStock: true, createdAt: '2024-12-28' },
  { id: '14', slug: 'smartwatch-sport', sku: 'TB-WATCH-014', name: 'Смарт-годинник Sport', description: 'GPS, вологозахист.', price: 2990, image: '/products/placeholder.svg', category: 'electronics', subcategory: 'wearables', inStock: true, createdAt: '2024-12-27' },
  { id: '15', slug: 'vedmedyk-big', sku: 'TB-TOY-015', name: 'Ведмедик Big 60см', description: 'Великий плюшевий друг.', price: 1290, image: '/products/placeholder.svg', category: 'toys', subcategory: 'plush', inStock: true, createdAt: '2024-12-26' },
  { id: '16', slug: 'geim-pad-lite', sku: 'TB-GAME-016', name: 'Геймпад Lite', description: 'Провідний контролер.', price: 790, image: '/products/placeholder.svg', category: 'electronics', subcategory: 'gaming', inStock: true, createdAt: '2024-12-25' },
  { id: '17', slug: 'kolonka-mini', sku: 'TB-AUD-017', name: 'Колонка Mini', description: 'Компактна Bluetooth-колонка.', price: 690, image: '/products/placeholder.svg', category: 'electronics', subcategory: 'audio', inStock: true, createdAt: '2024-12-24' },
  { id: '18', slug: 'charger-20w', sku: 'TB-CHG-018', name: 'Зарядка 20W', description: 'Компактний адаптер.', price: 390, image: '/products/placeholder.svg', category: 'electronics', subcategory: 'chargers', inStock: true, createdAt: '2024-12-23' },
  { id: '19', slug: 'decor-frame', sku: 'TB-HOME-019', name: 'Фоторамка Gold', description: 'Металева рамка 15×20.', price: 590, image: '/products/placeholder.svg', category: 'home', subcategory: 'decor', inStock: true, createdAt: '2024-12-22' },
  { id: '20', slug: 'box-glass', sku: 'TB-HOME-020', name: 'Скляна банка для зберігання', description: 'Герметична кришка, 1л.', price: 290, image: '/products/placeholder.svg', category: 'home', subcategory: 'storage', inStock: true, createdAt: '2024-12-21' },
  { id: '21', slug: 'kosmetychka-nabir', sku: 'TB-BEAUTY-021', name: 'Набір косметики Beauty', description: 'Базовий догляд.', price: 1290, image: '/products/placeholder.svg', category: 'beauty', subcategory: 'cosmetics', inStock: true, isNew: true, createdAt: '2024-12-20' },
  { id: '22', slug: 'ganteli-5kg', sku: 'TB-SPORT-022', name: 'Гантелі 5кг (пара)', description: 'Для домашніх тренувань.', price: 1490, image: '/products/placeholder.svg', category: 'sport', subcategory: 'fitness', inStock: true, createdAt: '2024-12-19' },
  { id: '23', slug: 'podarunkovyi-nabir', sku: 'TB-GIFT-023', name: 'Подарунковий набір Premium', description: 'Ідеальний подарунок.', price: 1990, image: '/products/placeholder.svg', category: 'gifts', subcategory: 'for-her', inStock: true, isNew: true, createdAt: '2024-12-18' },
  { id: '24', slug: 'misha-igrova', sku: 'TB-GAME-024', name: 'Ігрова мишка RGB', description: 'Точний сенсор 16000 DPI.', price: 1190, image: '/products/placeholder.svg', category: 'electronics', subcategory: 'gaming', inStock: true, createdAt: '2024-12-17' },
];

export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getAllProducts(): Promise<Product[]> {
  return products;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return products.find((p) => p.slug === slug) ?? null;
}

export interface ProductQuery {
  q?: string;
  category?: string;
  subcategory?: string;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  sort?: 'new' | 'price-asc' | 'price-desc' | 'name';
  page?: number;
  limit?: number;
}

export interface ProductQueryResult {
  items: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export async function queryProducts(query: ProductQuery): Promise<ProductQueryResult> {
  const all = await getProducts();
  let filtered = [...all];

  if (query.q?.trim()) {
    const needle = query.q.trim().toLowerCase();
    filtered = filtered.filter((p) => p.name.toLowerCase().includes(needle));
  }
  if (query.category) filtered = filtered.filter((p) => p.category === query.category);
  if (query.subcategory) filtered = filtered.filter((p) => p.subcategory === query.subcategory);
  if (typeof query.minPrice === 'number' && !isNaN(query.minPrice)) {
    filtered = filtered.filter((p) => p.price >= query.minPrice!);
  }
  if (typeof query.maxPrice === 'number' && !isNaN(query.maxPrice)) {
    filtered = filtered.filter((p) => p.price <= query.maxPrice!);
  }
  if (query.inStock) filtered = filtered.filter((p) => p.inStock);

  const sort = query.sort ?? 'new';
  switch (sort) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'name':
      filtered.sort((a, b) => a.name.localeCompare(b.name, 'uk'));
      break;
    case 'new':
    default:
      filtered.sort((a, b) => {
        const da = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const db = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return db - da;
      });
  }

  const limit = Math.min(48, Math.max(1, query.limit ?? 12));
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const requestedPage = Math.max(1, query.page ?? 1);
  const page = Math.min(requestedPage, totalPages);
  const start = (page - 1) * limit;
  const items = filtered.slice(start, start + limit);

  return { items, total, page, limit, totalPages };
}
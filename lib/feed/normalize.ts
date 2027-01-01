export interface NormalizedProduct {
  externalId: string;
  title: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  subcategory?: string;
  inStock: boolean;
  sourceUrl: string;
}

export function mapOtdCategory(rawCategory: string, title: string): { category: string; subcategory?: string } {
  const text = `${rawCategory} ${title}`.toLowerCase();
  if (text.includes('навушник') || text.includes('аудіо') || text.includes('колонка')) return { category: 'electronics', subcategory: 'audio' };
  if (text.includes('годинник') || text.includes('watch')) return { category: 'electronics', subcategory: 'wearables' };
  if (text.includes('геймпад') || text.includes('gamepad')) return { category: 'electronics', subcategory: 'gaming' };
  if (text.includes('зарядк') || text.includes('кабель')) return { category: 'electronics', subcategory: 'chargers' };
  if (text.includes('ведмідь') || text.includes('плюш') || text.includes('іграшка')) return { category: 'toys', subcategory: 'plush' };
  if (text.includes('конструктор')) return { category: 'toys', subcategory: 'constructors' };
  if (text.includes('настільн')) return { category: 'toys', subcategory: 'board-games' };
  if (text.includes('кухн') || text.includes('посуд')) return { category: 'home', subcategory: 'kitchen' };
  if (text.includes('декор')) return { category: 'home', subcategory: 'decor' };
  if (text.includes('зберіган')) return { category: 'home', subcategory: 'storage' };
  return { category: 'electronics' };
}

export function normalizeOtdItem(raw: any): NormalizedProduct | null {
  const id = raw['g:id'] ?? raw.id ?? raw['@_id'];
  const title = raw['g:title'] ?? raw.title ?? raw.name;
  if (!id || !title) return null;

  const priceRaw = raw['g:price'] ?? raw.price ?? '0';
  const price = parseFloat(String(priceRaw).replace(/[^\d.]/g, '')) || 0;

  const rawCategory = String(raw['g:product_type'] ?? raw.category ?? '');
  const { category, subcategory } = mapOtdCategory(rawCategory, String(title));

  return {
    externalId: String(id),
    title: String(title).trim(),
    description: String(raw['g:description'] ?? raw.description ?? '').trim(),
    price,
    imageUrl: String(raw['g:image_link'] ?? raw.image ?? ''),
    category,
    subcategory,
    inStock: String(raw['g:availability'] ?? raw.availability ?? '').includes('in stock'),
    sourceUrl: String(raw['g:link'] ?? raw.url ?? ''),
  };
}
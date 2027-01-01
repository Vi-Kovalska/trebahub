export interface NormalizedProduct {
  externalId: string;
  title: string;
  description: string;
  price: number;
  oldPrice?: number;
  imageUrl: string;
  category: string;
  subcategory?: string;
  inStock: boolean;
  sourceUrl: string;
  sku: string;
}

function cleanHtml(input: string): string {
  return input
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Визначаємо категорію за реальним шляхом OTD (product_type / category),
 * а не за назвою товару.
 */
export function mapOtdCategory(rawCategory: string, title: string): { category: string; subcategory?: string } {
  const path = rawCategory.toLowerCase();
  const t = title.toLowerCase();

  // 1. Товари для дітей та іграшки
  if (
    path.includes('іграшк') || path.includes('игрушк') ||
    path.includes('детск') || path.includes('дитяч') ||
    path.includes('toys') || path.includes('для дітей')
  ) {
    if (path.includes('плюш') || path.includes('мягк') || t.includes('плюш') || t.includes('мягк')) {
      return { category: 'toys', subcategory: 'plush' };
    }
    if (path.includes('конструктор') || t.includes('конструктор')) {
      return { category: 'toys', subcategory: 'constructors' };
    }
    if (path.includes('настільн') || path.includes('настольн')) {
      return { category: 'toys', subcategory: 'board-games' };
    }
    if (path.includes('развива') || path.includes('розвива')) {
      return { category: 'toys', subcategory: 'educational' };
    }
    return { category: 'toys', subcategory: 'other-toys' };
  }

  // 2. Кухня та посуд
  if (
    path.includes('кухн') || path.includes('посуд') ||
    path.includes('kitchen') || t.includes('плита') || t.includes('кавоварк')
  ) {
    return { category: 'home', subcategory: 'kitchen' };
  }

  // 3. Товари для дому (меблі, декор, зберігання, освітлення, текстиль)
  if (
    path.includes('для дому') || path.includes('для дома') ||
    path.includes('декор') || path.includes('мебл') ||
    path.includes('освітл') || path.includes('светильник') ||
    path.includes('текстиль') || path.includes('хранен') ||
    path.includes('home')
  ) {
    if (path.includes('освітл') || path.includes('свет') || t.includes('лампа') || t.includes('ліхтар')) {
      return { category: 'home', subcategory: 'lighting' };
    }
    if (path.includes('декор') || t.includes('дзеркало') || t.includes('органайзер')) {
      return { category: 'home', subcategory: 'decor' };
    }
    if (path.includes('хранен') || path.includes('зберіган')) {
      return { category: 'home', subcategory: 'storage' };
    }
    if (path.includes('текстиль')) {
      return { category: 'home', subcategory: 'textile' };
    }
    return { category: 'home' };
  }

  // 4. Спорт та активний відпочинок
  if (
    path.includes('спорт') || path.includes('sport') ||
    path.includes('туризм') || path.includes('риболов') ||
    t.includes('м\'яч') || t.includes('мяч') || t.includes('теніс') || t.includes('велосипед')
  ) {
    return { category: 'sport', subcategory: 'outdoor' };
  }

  // 5. Краса та здоров'я
  if (
    path.includes('краса') || path.includes('здоров') ||
    path.includes('космет') || path.includes('beauty')
  ) {
    return { category: 'beauty', subcategory: 'cosmetics' };
  }

  // 6. Одяг, взуття, аксесуари
  if (
    path.includes('одяг') || path.includes('взуття') ||
    path.includes('аксесуар') || path.includes('сумк') ||
    path.includes('clothing')
  ) {
    return { category: 'clothing' };
  }

  // 7. Автотовари
  if (path.includes('авто') || path.includes('auto') || path.includes('запчаст')) {
    return { category: 'auto' };
  }

  // 8. Інструменти та ремонт
  if (path.includes('інструмент') || path.includes('инструмент') || path.includes('ремонт')) {
    return { category: 'tools' };
  }

  // 9. Сад та город
  if (path.includes('сад') || path.includes('город') || path.includes('garden')) {
    return { category: 'garden' };
  }

  // 10. Зоотовари
  if (path.includes('зоо') || path.includes('тварин') || path.includes('pet')) {
    return { category: 'pets' };
  }

  // 11. Канцелярія та офіс
  if (path.includes('канцел') || path.includes('офіс') || path.includes('office')) {
    return { category: 'office' };
  }

  // 12. Свята / Новий рік
  if (path.includes('нов') && path.includes('рік') || path.includes('різдв') || path.includes('holiday')) {
    return { category: 'holiday' };
  }

  // 13. Електроніка та техніка
  if (
    path.includes('електрон') || path.includes('технік') || path.includes('техник') ||
    path.includes('гаджет') || path.includes('комп') || path.includes('electronics') ||
    t.includes('навушник') || t.includes('колонка') || t.includes('зарядк') || t.includes('годинник')
  ) {
    return { category: 'electronics', subcategory: 'audio' };
  }

  // 14. Подарунки (якщо є окремий розділ)
  if (path.includes('подарун') || path.includes('gift')) {
    return { category: 'gifts' };
  }

  // Fallback: не кидаємо все в електроніку, а в "інше" або "дім"
  return { category: 'home' };
}

export function normalizeOtdItem(raw: any): NormalizedProduct | null {
  const id = raw['g:id'] ?? raw.id ?? raw['@_id'];
  const title = raw['g:title'] ?? raw.title ?? raw.name;
  if (!id || !title) return null;

  const priceRaw = raw['g:price'] ?? raw.price ?? '0';
  const price = parseFloat(String(priceRaw).replace(/[^\d.]/g, '')) || 0;

  const oldPriceRaw = raw['g:old_price'] ?? raw.oldprice ?? raw['old_price'];
  const oldPrice = oldPriceRaw
    ? parseFloat(String(oldPriceRaw).replace(/[^\d.]/g, '')) || undefined
    : undefined;

  // Беремо лише ПЕРШИЙ URL з можливого списку через кому
  const rawImage = String(
    raw['g:image_link'] ??
    raw.image_link ??
    raw.picture ??
    raw.image ??
    ''
  ).trim();
  const imageUrl = rawImage.split(',')[0].trim();

  // Важливо: спершу реальна категорія з XML, а вже потім назва
  const rawCategory = String(
    raw['g:product_type'] ??
    raw.product_type ??
    raw.category ??
    raw['g:google_product_category'] ??
    ''
  );

  const { category, subcategory } = mapOtdCategory(rawCategory, String(title));

  const sku = String(raw['g:mpn'] ?? raw.sku ?? raw.article ?? id);

  return {
    externalId: String(id),
    title: String(title).trim(),
    description: cleanHtml(String(raw['g:description'] ?? raw.description ?? '')),
    price,
    oldPrice,
    imageUrl,
    category,
    subcategory,
    inStock: true,
    sourceUrl: String(raw['g:link'] ?? raw.url ?? ''),
    sku,
  };
}
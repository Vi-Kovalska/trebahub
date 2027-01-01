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

export function mapOtdCategory(
  rawCategory: string,
  title: string
): { category: string; subcategory?: string } {
  const path = rawCategory.toLowerCase();
  const t = title.toLowerCase();

  // 0. Явні виключення (не годинники, не іграшки тощо)
  if (
    t.includes('автокресло') || t.includes('автокрісло') ||
    t.includes('бустер') || t.includes('i-size') ||
    t.includes('i-fix') || t.includes('isofix')
  ) {
    return { category: 'auto', subcategory: 'car-accessories' };
  }

  if (t.includes('пылесос') || t.includes('пилосос')) {
    return { category: 'electronics', subcategory: 'smart-home' };
  }

  if (t.includes('мотогарнитура') || t.includes('гарнитура')) {
    return { category: 'electronics', subcategory: 'audio' };
  }

  if (
    t.includes('бигуди') || t.includes('плойка') ||
    t.includes('выпрямитель') || t.includes('утюжок')
  ) {
    return { category: 'beauty', subcategory: 'cosmetics' };
  }

  if (
    t.includes('чехол') || t.includes('накидк') ||
    t.includes('покрывал') || t.includes('плед') ||
    t.includes('простын') || t.includes('простирадл')
  ) {
    return { category: 'home', subcategory: 'textile' };
  }

  if (
    t.includes('лежанка') || t.includes('лежанк') ||
    t.includes('для кошек') || t.includes('для собак') ||
    t.includes('для тварин') || t.includes('для котов')
  ) {
    return { category: 'pets', subcategory: 'pet-toys' };
  }

  // Нічники, проектори, підсвітки, лампи — освітлення, не годинники
  if (
    t.includes('нічник') || t.includes('ночник') ||
    t.includes('проектор') || t.includes('підсвітка') ||
    t.includes('подсветка') || t.includes('лампа') ||
    t.includes('ліхтар') || t.includes('фонар')
  ) {
    return { category: 'home', subcategory: 'lighting' };
  }

  // Органайзери, скриньки — зберігання
  if (t.includes('органайзер') || t.includes('скринька') || t.includes('шкатулка')) {
    return { category: 'home', subcategory: 'storage' };
  }

  // Ароматизатори для авто
  if (t.includes('ароматизатор') && (t.includes('авто') || t.includes('автомоб'))) {
    return { category: 'auto', subcategory: 'car-accessories' };
  }

  // 1. Сад та город
  if (
    path.includes('сад') || path.includes('город') || path.includes('garden') ||
    t.includes('садов') || t.includes('дачн') || t.includes('огород')
  ) {
    return { category: 'garden' };
  }

  // 2. Кухня та посуд
  if (
    path.includes('кухн') || path.includes('посуд') || path.includes('kitchen') ||
    t.includes('плита') || t.includes('кавоварк') ||
    t.includes('столов') || t.includes('прибор') ||
    t.includes('каструл') || t.includes('сковород')
  ) {
    return { category: 'home', subcategory: 'kitchen' };
  }

  // 3. Меблі та великі вироби для дому
  if (
    t.includes('кресло') || t.includes('крісло') ||
    t.includes('диван') || t.includes('пуф') ||
    t.includes('шезлонг') || t.includes('стул') ||
    t.includes('столик') || t.includes('гамак') ||
    t.includes('лежак') || t.includes('мебель')
  ) {
    if (
      t.includes('надувн') || t.includes('кемпинг') ||
      t.includes('туристическ') || t.includes('походн') ||
      t.includes('рыбалк') || t.includes('пикник')
    ) {
      return { category: 'sport', subcategory: 'outdoor' };
    }
    return { category: 'home', subcategory: 'decor' };
  }

  // 4. Товари для дітей та іграшки
  if (
    path.includes('іграшк') || path.includes('игрушк') ||
    path.includes('детск') || path.includes('дитяч') ||
    path.includes('toys') || path.includes('для дітей') ||
    t.includes('детск') || t.includes('дитяч') || t.includes('развива') ||
    t.includes('іграшк') || t.includes('игрушк') || t.includes('пазл')
  ) {
    if (
      t.includes('кресло-качалка') || t.includes('шезлонг детск') ||
      t.includes('детское кресло') || t.includes('коляска')
    ) {
      return { category: 'toys', subcategory: 'other-toys' };
    }
    if (path.includes('плюш') || path.includes('мягк') || t.includes('плюш') || t.includes('мягк')) {
      return { category: 'toys', subcategory: 'plush' };
    }
    if (path.includes('конструктор') || t.includes('конструктор')) {
      return { category: 'toys', subcategory: 'constructors' };
    }
    if (path.includes('настільн') || path.includes('настольн')) {
      return { category: 'toys', subcategory: 'board-games' };
    }
    if (path.includes('развива') || path.includes('розвива') || t.includes('развива')) {
      return { category: 'toys', subcategory: 'educational' };
    }
    return { category: 'toys', subcategory: 'other-toys' };
  }

  // 5. Товари для дому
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

  // 6. Спорт
  if (
    path.includes('спорт') || path.includes('sport') ||
    path.includes('туризм') || path.includes('риболов') ||
    t.includes("м'яч") || t.includes('мяч') ||
    t.includes('теніс') || t.includes('велосипед')
  ) {
    return { category: 'sport', subcategory: 'outdoor' };
  }

  // 7. Краса та здоров'я
  if (
    path.includes('краса') || path.includes('здоров') ||
    path.includes('космет') || path.includes('beauty')
  ) {
    return { category: 'beauty', subcategory: 'cosmetics' };
  }

  // 8. Одяг, взуття, аксесуари
  if (
    path.includes('одяг') || path.includes('взуття') ||
    path.includes('аксесуар') || path.includes('сумк') ||
    path.includes('clothing')
  ) {
    return { category: 'clothing' };
  }

  // 9. Автотовари
  if (path.includes('авто') || path.includes('auto') || path.includes('запчаст')) {
    return { category: 'auto' };
  }

  // 10. Інструменти та ремонт
  if (path.includes('інструмент') || path.includes('инструмент') || path.includes('ремонт')) {
    return { category: 'tools' };
  }

  // 11. Зоотовари
  if (path.includes('зоо') || path.includes('тварин') || path.includes('pet')) {
    return { category: 'pets' };
  }

  // 12. Канцелярія та офіс
  if (path.includes('канцел') || path.includes('офіс') || path.includes('office')) {
    return { category: 'office' };
  }

  // 13. Свята
  if ((path.includes('нов') && path.includes('рік')) || path.includes('різдв') || path.includes('holiday')) {
    return { category: 'holiday' };
  }

  // 14. Електроніка
  if (
    path.includes('електрон') || path.includes('технік') || path.includes('техник') ||
    path.includes('гаджет') || path.includes('комп') || path.includes('electronics') ||
    t.includes('навушник') || t.includes('колонка') || t.includes('зарядк') ||
    t.includes('годинник') || t.includes('watch')
  ) {
    if (t.includes('навушник') || t.includes('колонка') || t.includes('караоке')) {
      return { category: 'electronics', subcategory: 'audio' };
    }
    if (t.includes('годинник') || t.includes('watch')) {
      return { category: 'electronics', subcategory: 'wearables' };
    }
    if (t.includes('зарядк') || t.includes('кабель')) {
      return { category: 'electronics', subcategory: 'chargers' };
    }
    return { category: 'electronics' };
  }

  // 15. Подарунки
  if (path.includes('подарун') || path.includes('gift')) {
    return { category: 'gifts' };
  }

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

  const rawImage = String(
    raw['g:image_link'] ??
    raw.image_link ??
    raw.picture ??
    raw.image ??
    ''
  ).trim();
  const imageUrl = rawImage.split(',')[0].trim();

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
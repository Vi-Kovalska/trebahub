export interface Category {
  slug: string;
  name: string;
  children?: Category[];
}

export const categories: Category[] = [
  {
    slug: 'electronics',
    name: 'Техніка та електроніка',
    children: [
      { slug: 'audio', name: 'Аудіо та навушники' },
      { slug: 'wearables', name: 'Смарт-годинники' },
      { slug: 'gaming', name: 'Ігрові аксесуари' },
      { slug: 'chargers', name: 'Зарядки та кабелі' },
      { slug: 'smart-home', name: 'Розумний дім' },
    ],
  },
  {
    slug: 'toys',
    name: 'Товари для дітей',
    children: [
      { slug: 'plush', name: 'Плюшеві іграшки' },
      { slug: 'constructors', name: 'Конструктори' },
      { slug: 'board-games', name: 'Настільні ігри' },
      { slug: 'educational', name: 'Розвивальні іграшки' },
      { slug: 'antistress', name: 'Антистрес' },
    ],
  },
  {
    slug: 'home',
    name: 'Для дому',
    children: [
      { slug: 'kitchen', name: 'Кухня' },
      { slug: 'decor', name: 'Декор' },
      { slug: 'storage', name: 'Зберігання' },
      { slug: 'textile', name: 'Текстиль' },
      { slug: 'lighting', name: 'Освітлення' },
    ],
  },
  {
    slug: 'kitchen',
    name: 'Кухня',
    children: [
      { slug: 'cookware', name: 'Посуд' },
      { slug: 'utensils', name: 'Кухонні аксесуари' },
      { slug: 'coffee', name: 'Кава та чай' },
    ],
  },
  {
    slug: 'beauty',
    name: 'Краса та здоров’я',
    children: [
      { slug: 'cosmetics', name: 'Косметика' },
      { slug: 'skincare', name: 'Догляд за шкірою' },
      { slug: 'health', name: 'Здоров’я' },
    ],
  },
  {
    slug: 'sport',
    name: 'Товари для спорту',
    children: [
      { slug: 'fitness', name: 'Фітнес' },
      { slug: 'outdoor', name: 'Активний відпочинок' },
      { slug: 'bike', name: 'Велосипеди' },
    ],
  },
  {
    slug: 'gifts',
    name: 'Подарунки',
    children: [
      { slug: 'for-her', name: 'Для неї' },
      { slug: 'for-him', name: 'Для нього' },
      { slug: 'kids', name: 'Для дітей' },
    ],
  },
  {
    slug: 'clothing',
    name: 'Одяг, взуття, аксесуари',
    children: [
      { slug: 'clothes', name: 'Одяг' },
      { slug: 'shoes', name: 'Взуття' },
      { slug: 'bags', name: 'Сумки' },
    ],
  },
  {
    slug: 'auto',
    name: 'Автотовари',
    children: [
      { slug: 'car-accessories', name: 'Аксесуари для авто' },
      { slug: 'car-care', name: 'Догляд за авто' },
    ],
  },
  {
    slug: 'tools',
    name: 'Інструменти та ремонт',
    children: [
      { slug: 'hand-tools', name: 'Ручний інструмент' },
      { slug: 'power-tools', name: 'Електроінструмент' },
    ],
  },
  {
    slug: 'garden',
    name: 'Для саду та городу',
    children: [
      { slug: 'garden-tools', name: 'Садовий інвентар' },
      { slug: 'garden-decor', name: 'Декор для саду' },
    ],
  },
  {
    slug: 'pets',
    name: 'Зоотовари',
    children: [
      { slug: 'pet-food', name: 'Корм' },
      { slug: 'pet-toys', name: 'Іграшки для тварин' },
    ],
  },
  {
    slug: 'office',
    name: 'Канцелярія та офіс',
    children: [
      { slug: 'stationery', name: 'Канцтовари' },
      { slug: 'office-decor', name: 'Декор для офісу' },
    ],
  },
  {
    slug: 'holiday',
    name: 'Новий рік та Різдво',
    children: [
      { slug: 'trees', name: 'Ялинки' },
      { slug: 'ornaments', name: 'Прикраси' },
    ],
  },
  {
    slug: 'lighting',
    name: 'Освітлення',
    children: [
      { slug: 'lamps', name: 'Лампи' },
      { slug: 'garlands', name: 'Гірлянди' },
    ],
  },
  {
    slug: 'adult',
    name: 'Товари для дорослих 18+',
  },
];

export function findCategoryBySlug(slug: string): Category | null {
  for (const cat of categories) {
    if (cat.slug === slug) return cat;
    for (const child of cat.children ?? []) {
      if (child.slug === slug) return child;
    }
  }
  return null;
}
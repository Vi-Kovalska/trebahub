import { prisma } from '@/lib/prisma';
import type { Product } from '@/types';

export async function getProducts(): Promise<Product[]> {
  const rows = await prisma.product.findMany({ orderBy: [{ createdAt: 'desc' }, { id: 'asc' }] });
  return rows.map((r) => ({
    id: r.id,
    slug: r.slug,
    sku: r.sku,
    name: r.name,
    description: r.description,
    price: r.price,
    oldPrice: r.oldPrice ?? undefined,
    image: r.image,
    category: r.category,
    subcategory: r.subcategory ?? undefined,
    brand: r.brand ?? undefined,
    inStock: r.inStock,
    isNew: r.isNew,
    rating: r.rating ?? undefined,
    createdAt: r.createdAt.toISOString(),
  }));
}

export async function getAllProducts(): Promise<Product[]> {
  return getProducts();
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const r = await prisma.product.findUnique({ where: { slug } });
  if (!r) return null;
  return {
    id: r.id,
    slug: r.slug,
    sku: r.sku,
    name: r.name,
    description: r.description,
    price: r.price,
    oldPrice: r.oldPrice ?? undefined,
    image: r.image,
    category: r.category,
    subcategory: r.subcategory ?? undefined,
    brand: r.brand ?? undefined,
    inStock: r.inStock,
    isNew: r.isNew,
    rating: r.rating ?? undefined,
    createdAt: r.createdAt.toISOString(),
  };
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
  const where: any = {};
  if (query.q?.trim()) {
    where.name = { contains: query.q.trim(), mode: 'insensitive' };
  }
  if (query.category) where.category = query.category;
  if (query.subcategory) where.subcategory = query.subcategory;
  if (typeof query.minPrice === 'number' && !isNaN(query.minPrice)) {
    where.price = { ...(where.price ?? {}), gte: query.minPrice };
  }
  if (typeof query.maxPrice === 'number' && !isNaN(query.maxPrice)) {
    where.price = { ...(where.price ?? {}), lte: query.maxPrice };
  }
  if (query.inStock) where.inStock = true;

  // Стабільне сортування: додаємо id як другий ключ,
  // щоб товари з однаковим createdAt не мінялися місцями між сторінками
  let orderBy: any[] = [{ createdAt: 'desc' }, { id: 'asc' }];
  switch (query.sort) {
    case 'price-asc':
      orderBy = [{ price: 'asc' }, { id: 'asc' }];
      break;
    case 'price-desc':
      orderBy = [{ price: 'desc' }, { id: 'asc' }];
      break;
    case 'name':
      orderBy = [{ name: 'asc' }, { id: 'asc' }];
      break;
    case 'new':
    default:
      orderBy = [{ createdAt: 'desc' }, { id: 'asc' }];
  }

  const limit = Math.min(48, Math.max(1, query.limit ?? 12));
  const requestedPage = Math.max(1, query.page ?? 1);

  const total = await prisma.product.count({ where });
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const page = Math.min(requestedPage, totalPages);

  const rows = await prisma.product.findMany({
    where,
    orderBy,
    skip: (page - 1) * limit,
    take: limit,
  });

  const items = rows.map((r) => ({
    id: r.id,
    slug: r.slug,
    sku: r.sku,
    name: r.name,
    description: r.description,
    price: r.price,
    oldPrice: r.oldPrice ?? undefined,
    image: r.image,
    category: r.category,
    subcategory: r.subcategory ?? undefined,
    brand: r.brand ?? undefined,
    inStock: r.inStock,
    isNew: r.isNew,
    rating: r.rating ?? undefined,
    createdAt: r.createdAt.toISOString(),
  }));

  return { items, total, page, limit, totalPages };
}
import type { MetadataRoute } from 'next';
import { prisma } from '@/lib/prisma';
import { categories } from '@/lib/categories';

export const revalidate = 3600; // оновлювати раз на годину

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://trebahub.vercel.app';

  // Категорії та підкатегорії
  const categoryUrls: MetadataRoute.Sitemap = categories.flatMap((cat) => [
    {
      url: `${baseUrl}/catalog?category=${cat.slug}`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.8,
    },
    ...(cat.children ?? []).map((sub) => ({
      url: `${baseUrl}/catalog?category=${cat.slug}&subcategory=${sub.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
  ]);

  // Товари з бази (тільки ті, що в наявності, щоб не індексувати «Немає»)
  const products = await prisma.product.findMany({
    where: { inStock: true },
    select: { slug: true, createdAt: true },
    orderBy: { createdAt: 'desc' },
    take: 50000, // ліміт Google для sitemap — 50 000 URL
  });

  const productUrls: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${baseUrl}/product/${p.slug}`,
    lastModified: p.createdAt,
    changeFrequency: 'weekly' as const,
    priority: 0.6,
  }));

  return [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/catalog`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    ...categoryUrls,
    ...productUrls,
  ];
}
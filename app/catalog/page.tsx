import { Suspense } from 'react';
import type { Metadata } from 'next';
import Sidebar from '@/components/Sidebar';
import ProductCard from '@/components/ProductCard';
import CatalogToolbar from '@/components/CatalogToolbar';
import CatalogPagination from '@/components/CatalogPagination';
import { queryProducts } from '@/lib/products';
import { findCategoryBySlug } from '@/lib/categories';

const validSorts = ['new', 'price-asc', 'price-desc', 'name'] as const;
type Sort = (typeof validSorts)[number];

interface Props {
  searchParams: Promise<{
    q?: string;
    category?: string;
    subcategory?: string;
    minPrice?: string;
    maxPrice?: string;
    inStock?: string;
    sort?: string;
    page?: string;
  }>;
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const sp = await searchParams;
  const baseUrl = 'https://trebahub.vercel.app';

  let title = 'Каталог товарів — купити в Україні за вигідною ціною | TREBAHUB';
  let description =
    'Великий вибір товарів у каталозі TREBAHUB. Актуальні ціни, перевірена якість та швидка доставка Новою Поштою.';

  if (sp.category) {
    const cat = findCategoryBySlug(sp.category);
    if (cat) {
      title = `${cat.name} — купити в Україні за вигідною ціною | TREBAHUB`;
      description = `Великий вибір товарів у категорії «${cat.name}». Актуальні ціни, перевірена якість та швидка доставка Новою Поштою.`;
    }
  }

  const canonical = sp.category
    ? sp.subcategory
      ? `${baseUrl}/catalog?category=${sp.category}&subcategory=${sp.subcategory}`
      : `${baseUrl}/catalog?category=${sp.category}`
    : `${baseUrl}/catalog`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'website',
      locale: 'uk_UA',
      siteName: 'TREBAHUB',
    },
  };
}

export default async function CatalogPage({ searchParams }: Props) {
  const sp = await searchParams;

  const sort: Sort = validSorts.includes(sp.sort as Sort) ? (sp.sort as Sort) : 'new';

  const result = await queryProducts({
    q: sp.q,
    category: sp.category,
    subcategory: sp.subcategory,
    minPrice: sp.minPrice ? Number(sp.minPrice) : undefined,
    maxPrice: sp.maxPrice ? Number(sp.maxPrice) : undefined,
    inStock: sp.inStock === '1',
    sort,
    page: sp.page ? Number(sp.page) : 1,
    limit: 16,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-[18rem_1fr] gap-8 items-start">
      <Suspense fallback={null}>
        <Sidebar />
      </Suspense>

      <div className="min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">Каталог</h1>
            {sp.q && (
              <p className="text-[#8B93A1] text-sm mt-1">
                Результати пошуку: <span className="text-[#F6D58E]">«{sp.q}»</span> — знайдено{' '}
                {result.total}
              </p>
            )}
          </div>
          <Suspense fallback={null}>
            <CatalogToolbar total={result.total} />
          </Suspense>
        </div>

        {result.items.length === 0 ? (
          <div className="bg-[#12141A] border border-[#252A36] rounded-2xl p-12 text-center">
            <p className="text-xl text-white mb-2">Нічого не знайдено</p>
            <p className="text-[#8B93A1] text-sm">
              Спробуйте змінити пошуковий запит або скинути фільтри.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
              {result.items.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
            {result.totalPages > 1 && (
              <Suspense fallback={null}>
                <CatalogPagination page={result.page} totalPages={result.totalPages} />
              </Suspense>
            )}
          </>
        )}
      </div>
    </div>
  );
}
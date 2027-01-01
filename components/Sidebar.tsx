'use client';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { categories } from '@/lib/categories';
import { useState, useEffect } from 'react';
import CategoryIcon from './CategoryIcon';

export default function Sidebar() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const currentCategory = searchParams.get('category') ?? '';
  const currentSub = searchParams.get('subcategory') ?? '';
  const inStock = searchParams.get('inStock') === '1';
  const [min, setMin] = useState(searchParams.get('minPrice') ?? '');
  const [max, setMax] = useState(searchParams.get('maxPrice') ?? '');

  useEffect(() => {
    setMin(searchParams.get('minPrice') ?? '');
    setMax(searchParams.get('maxPrice') ?? '');
  }, [searchParams]);

  const applyPrice = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (min) params.set('minPrice', min);
    else params.delete('minPrice');
    if (max) params.set('maxPrice', max);
    else params.delete('maxPrice');
    params.delete('page');
    router.push(`/catalog?${params.toString()}`);
  };

  const toggleStock = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (inStock) params.delete('inStock');
    else params.set('inStock', '1');
    params.delete('page');
    router.push(`/catalog?${params.toString()}`);
  };

  const resetAll = () => router.push('/catalog');

  return (
    <aside className="w-72 shrink-0 hidden lg:block">
      <nav
        className="sticky top-28 space-y-4 max-h-[calc(100vh-8rem)] overflow-y-auto overscroll-contain pr-1"
        aria-label="Фільтри каталогу"
      >
        <div className="bg-[#12141A] border border-[#252A36] rounded-2xl p-3">
          <p className="text-sm font-bold text-white px-2 mb-2">Категорії</p>

          <Link
            href="/catalog"
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
              !currentCategory
                ? 'bg-[#E0B25C] text-black'
                : 'text-[#C9D0DA] hover:bg-white/5 hover:text-white'
            }`}
          >
            <CategoryIcon slug="all" className="w-5 h-5 shrink-0" />
            <span className="flex-1">Всі товари</span>
          </Link>

          {categories.map((cat) => {
            const active = currentCategory === cat.slug;
            return (
              <div key={cat.slug} className="mt-0.5">
                <Link
                  href={`/catalog?category=${cat.slug}`}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                    active
                      ? 'bg-[#E0B25C] text-black'
                      : 'text-[#C9D0DA] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <CategoryIcon slug={cat.slug} className="w-5 h-5 shrink-0" />
                  <span className="flex-1 truncate">{cat.name}</span>
                </Link>
                {active && cat.children && (
                  <div className="ml-4 mt-1 space-y-0.5 border-l border-[#252A36] pl-3">
                    {cat.children.map((sub) => (
                      <Link
                        key={sub.slug}
                        href={`/catalog?category=${cat.slug}&subcategory=${sub.slug}`}
                        className={`flex items-center gap-2 px-2 py-1.5 rounded-md text-xs transition ${
                          currentSub === sub.slug
                            ? 'text-[#F6D58E] font-semibold'
                            : 'text-[#8B93A1] hover:text-white'
                        }`}
                      >
                        <CategoryIcon slug={sub.slug} className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{sub.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="bg-[#12141A] border border-[#252A36] rounded-2xl p-4">
          <p className="text-xs font-bold text-[#8B93A1] uppercase tracking-wider mb-3">
            Ціна, ₴
          </p>
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={min}
              onChange={(e) => setMin(e.target.value)}
              placeholder="від"
              className="w-full bg-[#0A0B0E] border border-[#252A36] rounded-lg px-2 py-1.5 text-xs text-white placeholder:text-[#8B93A1] focus:border-[#E0B25C] focus:outline-none"
            />
            <span className="text-[#8B93A1]">—</span>
            <input
              type="number"
              value={max}
              onChange={(e) => setMax(e.target.value)}
              placeholder="до"
              className="w-full bg-[#0A0B0E] border border-[#252A36] rounded-lg px-2 py-1.5 text-xs text-white placeholder:text-[#8B93A1] focus:border-[#E0B25C] focus:outline-none"
            />
          </div>
          <button
            onClick={applyPrice}
            className="mt-3 w-full text-xs py-2 rounded-lg bg-[#E0B25C] text-black font-semibold hover:bg-[#F6D58E] transition"
          >
            Застосувати
          </button>
        </div>

        <label className="flex items-center gap-2 px-1 text-sm text-[#C9D0DA] cursor-pointer">
          <input
            type="checkbox"
            checked={inStock}
            onChange={toggleStock}
            className="accent-[#E0B25C] w-4 h-4"
          />
          Тільки в наявності
        </label>

        <button
          onClick={resetAll}
          className="w-full text-xs py-2 rounded-lg border border-[#252A36] text-[#8B93A1] hover:text-white hover:border-[#E0B25C]/50 transition"
        >
          Скинути фільтри
        </button>
      </nav>
    </aside>
  );
}
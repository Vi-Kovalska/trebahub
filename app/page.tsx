import Link from 'next/link';
import Hero from '@/components/Hero';
import { categories } from '@/lib/categories';
import CategoryIcon from '@/components/CategoryIcon';

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-white">Категорії</h2>
            <p className="text-sm text-[#8B93A1]">Обери те, що тобі потрібно</p>
          </div>
          <Link href="/catalog" className="text-sm text-[#F6D58E] hover:underline">
            Всі товари →
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/catalog?category=${cat.slug}`}
              className="group bg-[#12141A] border border-[#252A36] rounded-2xl p-4 hover:border-[#E0B25C]/60 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0A0B0E] border border-[#252A36] flex items-center justify-center text-[#F6D58E] mb-3 group-hover:border-[#E0B25C]/60 transition">
                <CategoryIcon slug={cat.slug} className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-[#F6D58E] transition">
                {cat.name}
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
import Link from 'next/link';
import Hero from '@/components/Hero';
import { categories } from '@/lib/categories';
import CategoryIcon from '@/components/CategoryIcon';

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-white mb-2">Категорії</h2>
        <p className="text-[#8B93A1] mb-8">Обери те, що тобі потрібно</p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {categories.slice(0, 12).map((cat) => (
            <Link
              key={cat.slug}
              href={`/catalog?category=${cat.slug}`}
              className="group bg-[#12141A] border border-[#252A36] rounded-2xl p-6 hover:border-[#E0B25C]/60 hover:shadow-[0_0_40px_rgba(224,178,92,0.12)] transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-[#0A0B0E] border border-[#252A36] flex items-center justify-center text-[#F6D58E] group-hover:border-[#E0B25C]/60 transition mb-4">
                <CategoryIcon slug={cat.slug} className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white group-hover:text-[#F6D58E] transition">
                {cat.name}
              </h3>
              {cat.children && (
                <p className="text-xs text-[#8B93A1] mt-1">
                  {cat.children.length} підкатегорій
                </p>
              )}
            </Link>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/catalog"
            className="inline-block px-6 py-3 rounded-xl border border-[#252A36] text-[#C9D0DA] hover:border-[#E0B25C]/60 hover:text-white transition"
          >
            Переглянути всі категорії →
          </Link>
        </div>
      </section>
    </>
  );
}
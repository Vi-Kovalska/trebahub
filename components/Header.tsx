'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Suspense, useState } from 'react';
import { useCart } from '@/lib/cart';
import SearchBar from './SearchBar';
import UserMenu from './UserMenu';
import { useSession } from 'next-auth/react';
import { categories } from '@/lib/categories';

export default function Header() {
  const { items } = useCart();
  const count = items.reduce((s, i) => s + i.quantity, 0);
  const { data: session } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0A0B0E]/95 backdrop-blur-xl border-b border-[#252A36]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-16 flex items-center justify-between gap-4">
          <Link href="/" className="shrink-0 flex items-center gap-2">
            <Image src="/logo.png" alt="TREBAHUB" width={40} height={40} className="object-contain" />
            <span className="hidden sm:inline text-xl font-black">
              <span className="metal-text">TREBA</span>
              <span className="gold-text">HUB</span>
            </span>
          </Link>

          <div className="hidden md:flex flex-1 max-w-md">
            <Suspense fallback={null}>
              <SearchBar />
            </Suspense>
          </div>

          <div className="flex items-center gap-2">
            {session?.user ? (
              <UserMenu user={session.user} />
            ) : (
              <Link
                href="/login"
                className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-gradient-to-b from-[#F6D58E] to-[#E0B25C] text-black text-sm font-bold"
              >
                Вхід
              </Link>
            )}

            <Link
              href="/cart"
              className="relative flex items-center gap-2 px-3 py-2 rounded-lg border border-[#252A36] text-sm text-white"
            >
              <span className="hidden sm:inline">Кошик</span>
              <span className="sm:hidden">🛒</span>
              {count > 0 && (
                <span className="bg-[#E0B25C] text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 text-white"
              aria-label="Меню"
            >
              {menuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden py-4 border-t border-[#252A36]">
            <div className="mb-4">
              <Suspense fallback={null}>
                <SearchBar />
              </Suspense>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {categories.slice(0, 8).map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/catalog?category=${cat.slug}`}
                  onClick={() => setMenuOpen(false)}
                  className="px-3 py-2.5 rounded-lg bg-[#12141A] border border-[#252A36] text-xs text-[#C9D0DA]"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
            {!session?.user && (
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="mt-4 block text-center px-4 py-3 rounded-lg bg-gradient-to-b from-[#F6D58E] to-[#E0B25C] text-black text-sm font-bold"
              >
                Вхід
              </Link>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
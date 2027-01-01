'use client';
import Link from 'next/link';
import { Suspense } from 'react';
import { useCart } from '@/lib/cart';
import SearchBar from './SearchBar';
import { useSession } from 'next-auth/react';
import UserMenu from './UserMenu';

export default function Header() {
  const { items } = useCart();
  const count = items.reduce((s, i) => s + i.quantity, 0);
  const { data: session } = useSession();

  return (
    <header className="sticky top-0 z-50 bg-[#0A0B0E]/95 backdrop-blur-xl border-b border-[#252A36]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-16 flex items-center gap-6">
          <Link href="/" className="shrink-0 flex items-center">
            <span className="text-2xl font-black tracking-tight metal-text whitespace-nowrap">
              TREBA<span className="gold-text">HUB</span>
            </span>
          </Link>

          <div className="flex-1 min-w-0 max-w-md ml-auto">
            <Suspense fallback={<div className="h-10" />}>
              <SearchBar />
            </Suspense>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {session?.user ? (
              <UserMenu user={session.user} />
            ) : (
              <Link
                href="/login"
                className="hidden sm:inline-flex items-center px-5 py-2 rounded-lg bg-gradient-to-b from-[#F6D58E] to-[#E0B25C] text-black text-sm font-bold hover:to-[#B8862F] transition shadow-gold"
              >
                Вхід
              </Link>
            )}
            <Link
              href="/cart"
              className="relative flex items-center gap-2 px-4 py-2 rounded-lg border border-[#252A36] text-sm font-medium text-white hover:border-[#E0B25C]/60 transition"
            >
              Кошик
              {count > 0 && (
                <span className="bg-[#E0B25C] text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
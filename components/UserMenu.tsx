'use client';
import Link from 'next/link';
import { signOut } from 'next-auth/react';
import { useState, useRef, useEffect } from 'react';

interface Props {
  user: { name?: string | null; email?: string | null; image?: string | null };
}

export default function UserMenu({ user }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const initials = (user.name ?? user.email ?? 'U').slice(0, 1).toUpperCase();

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg border border-[#252A36] hover:border-[#E0B25C]/60 transition"
      >
        {user.image ? (
          <img src={user.image} alt={user.name ?? ''} className="w-6 h-6 rounded-full object-cover" />
        ) : (
          <span className="w-6 h-6 rounded-full bg-[#E0B25C] text-black text-xs font-bold flex items-center justify-center">
            {initials}
          </span>
        )}
        <span className="text-sm text-white max-w-[100px] truncate">{user.name ?? user.email}</span>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-56 bg-[#161922] border border-[#252A36] rounded-xl shadow-2xl py-2 z-50">
          <Link
            href="/account"
            onClick={() => setOpen(false)}
            className="block px-4 py-2.5 text-sm text-[#C9D0DA] hover:bg-white/5 hover:text-[#F6D58E] transition"
          >
            👤 Особистий кабінет
          </Link>
          <Link
            href="/account/orders"
            onClick={() => setOpen(false)}
            className="block px-4 py-2.5 text-sm text-[#C9D0DA] hover:bg-white/5 hover:text-[#F6D58E] transition"
          >
            📦 Мої замовлення
          </Link>
          <Link
            href="/account/wishlist"
            onClick={() => setOpen(false)}
            className="block px-4 py-2.5 text-sm text-[#C9D0DA] hover:bg-white/5 hover:text-[#F6D58E] transition"
          >
            ❤️ Обране
          </Link>
          <div className="border-t border-[#252A36] my-2" />
          <button
            onClick={() => signOut({ callbackUrl: '/' })}
            className="w-full text-left px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition"
          >
            🚪 Вийти
          </button>
        </div>
      )}
    </div>
  );
}
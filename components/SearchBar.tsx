'use client';
import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [q, setQ] = useState(searchParams.get('q') ?? '');

  useEffect(() => {
    setQ(searchParams.get('q') ?? '');
  }, [searchParams]);

  useEffect(() => {
    const t = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (q.trim()) params.set('q', q.trim());
      else params.delete('q');
      params.delete('page');
      router.replace(`/catalog?${params.toString()}`);
    }, 300);
    return () => clearTimeout(t);
  }, [q]);

  return (
    <div className="relative w-full">
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Пошук по назві..."
        className="w-full bg-elevated border border-line rounded-full px-4 py-2 pl-10 text-sm text-silver-100 placeholder:text-muted focus:border-gold-200 focus:outline-none transition"
        aria-label="Пошук товарів"
      />
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted text-sm">🔍</span>
    </div>
  );
}
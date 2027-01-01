'use client';
import { useRouter, useSearchParams } from 'next/navigation';

interface Props {
  page: number;
  totalPages: number;
}

function getPages(page: number, total: number): (number | '...')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | '...')[] = [1];
  if (page > 4) pages.push('...');
  const start = Math.max(2, page - 1);
  const end = Math.min(total - 1, page + 1);
  for (let i = start; i <= end; i++) pages.push(i);
  if (page < total - 3) pages.push('...');
  pages.push(total);
  return pages;
}

export default function CatalogPagination({ page, totalPages }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const safeTotal = Math.max(1, totalPages);
  const safePage = Math.min(Math.max(1, page), safeTotal);
  const pages = getPages(safePage, safeTotal);

  const go = (p: number) => {
    const target = Math.min(Math.max(1, p), safeTotal);
    if (target === safePage) return;
    const params = new URLSearchParams(searchParams.toString());
    if (target <= 1) params.delete('page');
    else params.set('page', String(target));
    router.push(`/catalog?${params.toString()}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="mt-10 flex items-center justify-center gap-1.5 flex-wrap" aria-label="Пагінація">
      <button
        onClick={() => go(safePage - 1)}
        disabled={safePage <= 1}
        className="px-3 py-2 rounded-lg border border-[#252A36] text-sm text-[#C9D0DA] disabled:opacity-40 hover:border-[#E0B25C]/50 transition"
        aria-label="Попередня сторінка"
      >
        ←
      </button>

      {pages.map((p, i) =>
        p === '...' ? (
          <span key={`e${i}`} className="px-2 text-[#8B93A1] text-sm">
            …
          </span>
        ) : (
          <button
            key={p}
            onClick={() => go(p)}
            aria-current={p === safePage ? 'page' : undefined}
            className={`min-w-[38px] px-3 py-2 rounded-lg text-sm transition ${
              p === safePage
                ? 'bg-[#E0B25C] text-black font-bold'
                : 'border border-[#252A36] text-[#C9D0DA] hover:border-[#E0B25C]/50 hover:text-white'
            }`}
          >
            {p}
          </button>
        )
      )}

      <button
        onClick={() => go(safePage + 1)}
        disabled={safePage >= safeTotal}
        className="px-3 py-2 rounded-lg border border-[#252A36] text-sm text-[#C9D0DA] disabled:opacity-40 hover:border-[#E0B25C]/50 transition"
        aria-label="Наступна сторінка"
      >
        →
      </button>
    </nav>
  );
}
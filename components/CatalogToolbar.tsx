'use client';
import { useRouter, useSearchParams } from 'next/navigation';

const options = [
  { value: 'new', label: 'Новинки' },
  { value: 'price-asc', label: 'Ціна: від дешевих' },
  { value: 'price-desc', label: 'Ціна: від дорогих' },
  { value: 'name', label: 'За назвою' },
];

export default function CatalogToolbar({ total }: { total: number }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sort = searchParams.get('sort') ?? 'new';

  const onChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('sort', value);
    params.delete('page');
    router.push(`/catalog?${params.toString()}`);
  };

  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="text-[#8B93A1] hidden sm:inline">Знайдено: {total}</span>
      <select
        value={sort}
        onChange={(e) => onChange(e.target.value)}
        className="bg-[#12141A] border border-[#252A36] rounded-lg px-3 py-2 text-white text-sm focus:border-[#E0B25C] focus:outline-none"
        aria-label="Сортування"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
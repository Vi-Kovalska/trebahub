'use client';
import { useCart } from '@/lib/cart';
import Link from 'next/link';

export default function CartPage() {
  const { items, removeItem, updateQuantity, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold metal-text mb-4">Кошик порожній</h1>
        <Link href="/catalog" className="text-[#F6D58E] hover:underline">
          Перейти до каталогу →
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold metal-text mb-8">Кошик</h1>
      <ul className="space-y-4">
        {items.map((item) => (
          <li key={item.id} className="bg-[#12141A] border border-[#252A36] rounded-2xl p-4 flex items-center gap-4">
            <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-[#0A0B0E] shrink-0">
              <img
                src={item.image || '/products/placeholder.svg'}
                alt={item.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/products/placeholder.svg';
                }}
              />
            </div>
            <div className="flex-1">
              <p className="font-medium text-white">{item.name}</p>
              <p className="text-sm text-[#F6D58E]">{item.price} ₴</p>
            </div>
            <input
              type="number"
              min={1}
              value={item.quantity}
              onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
              className="w-16 bg-[#0A0B0E] border border-[#252A36] rounded-lg px-2 py-1 text-center text-white"
            />
            <button
              onClick={() => removeItem(item.id)}
              className="text-red-400 text-sm hover:text-red-300 transition"
            >
              Видалити
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex justify-between items-center">
        <p className="text-2xl font-bold text-[#F6D58E]">Разом: {total()} ₴</p>
        <Link
          href="/checkout"
          className="px-8 py-3 rounded-xl font-bold text-black bg-gradient-to-b from-[#F6D58E] to-[#E0B25C] hover:to-[#B8862F] transition shadow-gold"
        >
          Оформити замовлення
        </Link>
      </div>
    </div>
  );
}
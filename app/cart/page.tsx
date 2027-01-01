'use client';
import { useCart } from '@/lib/cart';
import Link from 'next/link';
import ProductImage from '@/components/ProductImage';

export default function CartPage() {
  const { items, removeItem, updateQuantity, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold metal-text mb-4">Кошик порожній</h1>
        <Link href="/catalog" className="text-gold-200 hover:text-gold-100 transition">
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
          <li key={item.id} className="glass-card p-4 flex items-center gap-4">
            <ProductImage
              src={item.image}
              alt={item.name}
              className="w-16 h-16 object-cover rounded-lg"
            />
            <div className="flex-1">
              <p className="font-medium text-silver-100">{item.name}</p>
              <p className="text-sm text-gold-100">{item.price} ₴</p>
            </div>
            <input
              type="number"
              min={1}
              value={item.quantity}
              onChange={(e) => updateQuantity(item.id, Number(e.target.value))}
              className="w-16 bg-elevated border border-line rounded-lg px-2 py-1 text-center text-silver-100"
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
        <p className="text-2xl font-bold text-gold-100">Разом: {total()} ₴</p>
        <Link
          href="/checkout"
          className="px-8 py-3 rounded-full font-semibold text-black bg-gold-200 bg-gradient-to-b from-gold-100 to-gold-200 hover:to-gold-300 transition glow-gold"
        >
          Оформити замовлення
        </Link>
      </div>
    </div>
  );
}
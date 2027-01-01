'use client';
import { useState } from 'react';
import { useCart } from '@/lib/cart';
import { useRouter } from 'next/navigation';

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const router = useRouter();
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Замовлення:', { items, form, total: total() });
    clearCart();
    router.push('/checkout/success');
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold metal-text mb-8">Оформлення замовлення</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          { key: 'name', placeholder: "Ім'я", type: 'text', required: true },
          { key: 'phone', placeholder: 'Телефон', type: 'tel', required: true },
          { key: 'email', placeholder: 'Email', type: 'email', required: false },
          { key: 'address', placeholder: 'Адреса доставки', type: 'text', required: true },
        ].map((f) => (
          <input key={f.key} type={f.type} placeholder={f.placeholder} required={f.required}
            value={form[f.key as keyof typeof form]}
            onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
            className="w-full bg-elevated border border-line rounded-xl px-4 py-3 text-silver-100 placeholder:text-muted focus:border-gold-200 focus:outline-none transition" />
        ))}
        <p className="text-xl font-bold text-gold-100">До сплати: {total()} ₴</p>
        <button type="submit"
          className="w-full py-3 rounded-full font-semibold text-black bg-gradient-to-b from-gold-100 to-gold-200 hover:to-gold-300 transition glow-gold">
          Підтвердити замовлення
        </button>
      </form>
    </div>
  );
}
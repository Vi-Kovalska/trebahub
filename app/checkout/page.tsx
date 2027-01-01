'use client';
import { useState } from 'react';
import { useCart } from '@/lib/cart';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

export default function CheckoutPage() {
  const { items, total, clearCart } = useCart();
  const router = useRouter();
  const { data: session } = useSession();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    deliveryMethod: 'nova-poshta',
    address: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session?.user) {
      router.push('/login');
      return;
    }
    setLoading(true);

    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        items: items.map((i) => ({
          productId: i.id,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
        })),
        total: total(),
      }),
    });

    if (res.ok) {
      clearCart();
      router.push('/account/orders');
    } else {
      alert('Помилка оформлення');
    }
    setLoading(false);
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold metal-text mb-8">Оформлення замовлення</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          placeholder="ПІБ"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full bg-[#12141A] border border-[#252A36] rounded-xl px-4 py-3 text-white focus:border-[#E0B25C] focus:outline-none"
        />
        <input
          placeholder="Номер телефону"
          type="tel"
          required
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="w-full bg-[#12141A] border border-[#252A36] rounded-xl px-4 py-3 text-white focus:border-[#E0B25C] focus:outline-none"
        />
        <input
          placeholder="Email (необов'язково)"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full bg-[#12141A] border border-[#252A36] rounded-xl px-4 py-3 text-white focus:border-[#E0B25C] focus:outline-none"
        />

        <div>
          <p className="text-sm text-[#8B93A1] mb-2">Спосіб доставки</p>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setForm({ ...form, deliveryMethod: 'nova-poshta' })}
              className={`py-3 rounded-xl border text-sm font-medium transition ${
                form.deliveryMethod === 'nova-poshta'
                  ? 'bg-[#E0B25C] text-black border-[#E0B25C]'
                  : 'bg-[#12141A] text-[#C9D0DA] border-[#252A36]'
              }`}
            >
              Нова Пошта
            </button>
            <button
              type="button"
              onClick={() => setForm({ ...form, deliveryMethod: 'ukrposhta' })}
              className={`py-3 rounded-xl border text-sm font-medium transition ${
                form.deliveryMethod === 'ukrposhta'
                  ? 'bg-[#E0B25C] text-black border-[#E0B25C]'
                  : 'bg-[#12141A] text-[#C9D0DA] border-[#252A36]'
              }`}
            >
              Укрпошта
            </button>
          </div>
        </div>

        <input
          placeholder={
            form.deliveryMethod === 'nova-poshta'
              ? 'Місто, відділення НП'
              : 'Місто, відділення Укрпошти'
          }
          required
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="w-full bg-[#12141A] border border-[#252A36] rounded-xl px-4 py-3 text-white focus:border-[#E0B25C] focus:outline-none"
        />

        <p className="text-xl font-bold text-[#F6D58E]">До сплати: {total()} ₴</p>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl font-bold text-black bg-gradient-to-b from-[#F6D58E] to-[#E0B25C] hover:to-[#B8862F] transition shadow-gold disabled:opacity-60"
        >
          {loading ? 'Оформлюємо...' : 'Підтвердити замовлення'}
        </button>
      </form>
    </div>
  );
}
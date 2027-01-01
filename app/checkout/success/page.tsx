import Link from 'next/link';

export const metadata = { title: 'Замовлення прийнято' };

export default function CheckoutSuccessPage() {
  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <h1 className="text-3xl font-bold metal-text mb-4">Дякуємо!</h1>
      <p className="text-muted mb-8">Ваше замовлення прийнято. Ми зв’яжемося з вами найближчим часом.</p>
      <Link href="/catalog" className="text-gold-200 hover:text-gold-100">← Повернутися до каталогу</Link>
    </div>
  );
}
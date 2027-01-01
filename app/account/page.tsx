import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export const metadata = { title: 'Особистий кабінет' };

export default async function AccountPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold metal-text mb-8">Особистий кабінет</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          href="/account/orders"
          className="bg-[#12141A] border border-[#252A36] rounded-2xl p-6 hover:border-[#E0B25C]/60 transition"
        >
          <span className="text-3xl block mb-3">📦</span>
          <h3 className="text-white font-bold">Мої замовлення</h3>
          <p className="text-xs text-[#8B93A1] mt-1">Історія та статуси</p>
        </Link>
        <Link
          href="/account/wishlist"
          className="bg-[#12141A] border border-[#252A36] rounded-2xl p-6 hover:border-[#E0B25C]/60 transition"
        >
          <span className="text-3xl block mb-3">❤️</span>
          <h3 className="text-white font-bold">Обране</h3>
          <p className="text-xs text-[#8B93A1] mt-1">Збережені товари</p>
        </Link>
        <div className="bg-[#12141A] border border-[#252A36] rounded-2xl p-6">
          <span className="text-3xl block mb-3">👤</span>
          <h3 className="text-white font-bold">{session.user.name}</h3>
          <p className="text-xs text-[#8B93A1] mt-1">{session.user.email}</p>
        </div>
      </div>
    </div>
  );
}
import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export const metadata = { title: 'Мої замовлення' };

export default async function OrdersPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const orders = await prisma.order.findMany({
    where: { userId: (session.user as any).id },
    orderBy: { createdAt: 'desc' },
    include: { items: true },
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold metal-text mb-8">Мої замовлення</h1>
      {orders.length === 0 ? (
        <div className="bg-[#12141A] border border-[#252A36] rounded-2xl p-12 text-center">
          <p className="text-[#8B93A1]">Замовлень ще немає</p>
          <Link href="/catalog" className="text-[#F6D58E] hover:underline mt-2 inline-block">
            Перейти до каталогу →
          </Link>
        </div>
      ) : (
        <ul className="space-y-4">
          {orders.map((order) => (
            <li key={order.id}>
              <Link
                href={`/account/orders/${order.id}`}
                className="block bg-[#12141A] border border-[#252A36] rounded-2xl p-5 hover:border-[#E0B25C]/60 transition"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-white font-bold">Замовлення #{order.id.slice(0, 8)}</p>
                    <p className="text-xs text-[#8B93A1]">
                      {new Date(order.createdAt).toLocaleDateString('uk-UA')} • {order.items.length} товарів
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[#F6D58E] font-bold">{order.total} ₴</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      order.status === 'new' ? 'bg-blue-500/20 text-blue-300' :
                      order.status === 'completed' ? 'bg-green-500/20 text-green-300' :
                      'bg-gray-500/20 text-gray-300'
                    }`}>
                      {order.status === 'new' ? 'Активне' : order.status === 'completed' ? 'Виконане' : order.status}
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
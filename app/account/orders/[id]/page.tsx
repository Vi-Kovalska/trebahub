import { auth } from '@/lib/auth';
import { redirect, notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';

export default async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: true },
  });

  if (!order || order.userId !== (session.user as any).id) notFound();

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold metal-text mb-2">Замовлення #{order.id.slice(0, 8)}</h1>
      <p className="text-sm text-[#8B93A1] mb-8">
        {new Date(order.createdAt).toLocaleString('uk-UA')}
      </p>

      <div className="bg-[#12141A] border border-[#252A36] rounded-2xl p-5 mb-6 space-y-2 text-sm">
        <p><span className="text-[#8B93A1]">Отримувач:</span> <span className="text-white">{order.name}</span></p>
        <p><span className="text-[#8B93A1]">Телефон:</span> <span className="text-white">{order.phone}</span></p>
        <p><span className="text-[#8B93A1]">Доставка:</span> <span className="text-white">{order.deliveryMethod}</span></p>
        <p><span className="text-[#8B93A1]">Адреса:</span> <span className="text-white">{order.address}</span></p>
      </div>

      <h2 className="text-lg font-bold text-white mb-3">Товари</h2>
      <ul className="space-y-3">
        {order.items.map((item) => (
          <li key={item.id} className="bg-[#12141A] border border-[#252A36] rounded-xl p-4 flex justify-between">
            <div>
              <p className="text-white font-medium">{item.name}</p>
              <p className="text-xs text-[#8B93A1]">{item.price} ₴ × {item.quantity}</p>
            </div>
            <p className="text-[#F6D58E] font-bold">{item.price * item.quantity} ₴</p>
          </li>
        ))}
      </ul>

      <div className="mt-6 text-right">
        <p className="text-2xl font-bold text-[#F6D58E]">Разом: {order.total} ₴</p>
      </div>
    </div>
  );
}
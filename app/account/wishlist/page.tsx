import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';

export const metadata = { title: 'Обране' };

export default async function WishlistPage() {
  const session = await auth();
  if (!session?.user) redirect('/login');

  const items = await prisma.wishlistItem.findMany({
    where: { userId: (session.user as any).id },
    include: { product: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold metal-text mb-8">Обране</h1>
      {items.length === 0 ? (
        <div className="bg-[#12141A] border border-[#252A36] rounded-2xl p-12 text-center">
          <p className="text-[#8B93A1]">Ще немає обраних товарів</p>
          <Link href="/catalog" className="text-[#F6D58E] hover:underline mt-2 inline-block">
            Перейти до каталогу →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {items.map((item) => (
            <ProductCard key={item.id} product={item.product as any} />
          ))}
        </div>
      )}
    </div>
  );
}
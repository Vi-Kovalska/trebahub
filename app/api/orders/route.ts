import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const { name, phone, email, deliveryMethod, address, items, total } = body;

    if (!items?.length) {
      return NextResponse.json({ error: 'Кошик порожній' }, { status: 400 });
    }

    const order = await prisma.order.create({
      data: {
        userId: (session.user as any).id,
        name,
        phone,
        email: email || null,
        deliveryMethod,
        address,
        total,
        items: {
          create: items.map((i: any) => ({
            productId: i.productId,
            name: i.name,
            price: i.price,
            quantity: i.quantity,
          })),
        },
      },
      include: { items: true },
    });

    return NextResponse.json({ ok: true, order });
  } catch (err) {
    console.error('Order error:', err);
    return NextResponse.json({ error: 'Помилка сервера' }, { status: 500 });
  }
}
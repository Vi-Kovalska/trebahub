import { NextResponse } from 'next/server';
import { fetchAndParseFeed } from '@/lib/feed/import';
import { normalizeOtdItem } from '@/lib/feed/normalize';

export async function POST(request: Request) {
  if (request.headers.get('x-cron-secret') !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const items = await fetchAndParseFeed();
    const normalized = items.map(normalizeOtdItem).filter(Boolean);
    // TODO: замінити на prisma.product.upsert(...)
    console.log(`Synced ${normalized.length} items`);
    return NextResponse.json({ ok: true, count: normalized.length });
  } catch (err) {
    console.error('Feed sync failed:', err);
    return NextResponse.json({ error: 'Sync failed' }, { status: 500 });
  }
}
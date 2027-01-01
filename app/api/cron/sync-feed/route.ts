import { NextResponse } from 'next/server';
import { fetchAndParseFeed } from '@/lib/feed/import';
import { normalizeOtdItem } from '@/lib/feed/normalize';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';
export const maxDuration = 3600;

const BATCH_SIZE = 50;

export async function POST(request: Request) {
  if (request.headers.get('x-cron-secret') !== process.env.CRON_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const items = await fetchAndParseFeed();

    const normalized = items
      .map(normalizeOtdItem)
      .filter((p) => p !== null) as NonNullable<ReturnType<typeof normalizeOtdItem>>[];

    let upserted = 0;
    let skipped = 0;
    const errors: string[] = [];

    for (let i = 0; i < normalized.length; i += BATCH_SIZE) {
      const batch = normalized.slice(i, i + BATCH_SIZE);

      for (const p of batch) {
        if (!p.imageUrl) {
          skipped++;
          continue;
        }

        try {
          const slug =
            p.externalId.toLowerCase().replace(/[^a-z0-9]+/g, '-') || p.externalId;

          await prisma.product.upsert({
            where: { id: p.externalId },
            update: {
              name: p.title,
              description: p.description,
              price: p.price,
              oldPrice: p.oldPrice,
              image: p.imageUrl,
              category: p.category,
              subcategory: p.subcategory,
              inStock: p.inStock,
              sku: p.sku,
            },
            create: {
              id: p.externalId,
              slug,
              sku: p.sku,
              name: p.title,
              description: p.description,
              price: p.price,
              oldPrice: p.oldPrice,
              image: p.imageUrl,
              category: p.category,
              subcategory: p.subcategory,
              inStock: p.inStock,
            },
          });
          upserted++;
        } catch (e) {
          errors.push(`id=${p.externalId}: ${String(e)}`);
        }
      }

      await new Promise((r) => setTimeout(r, 100));
    }

    return NextResponse.json({
      ok: true,
      total: items.length,
      upserted,
      skipped,
      errorCount: errors.length,
      errors: errors.slice(0, 10),
    });
  } catch (err) {
    console.error('Feed sync failed:', err);
    return NextResponse.json(
      { error: 'Sync failed', detail: String(err) },
      { status: 500 }
    );
  }
}
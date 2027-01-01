import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getProductBySlug } from '@/lib/products';
import AddToCartButton from '@/components/AddToCartButton';
import BackButton from '@/components/BackButton';
import WishlistButton from '@/components/WishlistButton';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: 'Товар не знайдено' };

  const baseUrl = 'https://trebahub.vercel.app';
  const url = `${baseUrl}/product/${slug}`;

  return {
    title: `${product.name} — купити в інтернет-магазині TREBAHUB`,
    description: `Замовляйте ${product.name} за ціною ${product.price} грн. Характеристики, фото, відгуки. Доставка по всій Україні.`,
    alternates: { canonical: url },
    openGraph: {
      title: `${product.name} — купити в TREBAHUB`,
      description: `Купити ${product.name} за ${product.price} ₴. Доставка по Україні.`,
      url,
      type: 'website',
      locale: 'uk_UA',
      siteName: 'TREBAHUB',
      images: [{ url: product.image, width: 800, height: 800, alt: product.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description: `Купити за ${product.price} ₴ — TREBAHUB`,
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const baseUrl = 'https://trebahub.vercel.app';

  // JSON-LD — розширений сніпет Google (ціна, наявність, бренд)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: [product.image],
    description: product.description,
    sku: product.sku,
    brand: { '@type': 'Brand', name: 'TREBAHUB' },
    offers: {
      '@type': 'Offer',
      url: `${baseUrl}/product/${slug}`,
      priceCurrency: 'UAH',
      price: product.price,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
  };

  // JSON-LD — хлібні крихти (Breadcrumb) для Google
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Головна',
        item: baseUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Каталог',
        item: `${baseUrl}/catalog`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: product.name,
        item: `${baseUrl}/product/${slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 py-10">
        <BackButton />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mt-6">
          <div className="bg-[#12141A] border border-[#252A36] rounded-2xl overflow-hidden aspect-square relative">
            <img
              src={product.image || '/products/placeholder.svg'}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src = '/products/placeholder.svg';
              }}
            />
          </div>

          <div>
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-3xl md:text-4xl font-bold metal-text">{product.name}</h1>
              <WishlistButton productId={product.id} />
            </div>

            <p className="text-3xl font-bold text-[#F6D58E] mt-5">{product.price} ₴</p>

            <p className="text-[#8B93A1] mt-5 leading-relaxed whitespace-pre-line">
              {product.description}
            </p>

            {/* Блок переваг магазину */}
            <div className="mt-6 bg-[#12141A] border border-[#252A36] rounded-xl p-4">
              <p className="text-sm font-bold text-[#F6D58E] mb-2">Основні переваги</p>
              <ul className="text-sm text-[#C9D0DA] space-y-1.5">
                <li>• Доставка Новою Поштою або Укрпоштою по всій Україні</li>
                <li>• Оплата при отриманні або онлайн</li>
                <li>• Перевірка товару при отриманні</li>
                <li>• Підтримка в Telegram / Viber / WhatsApp</li>
              </ul>
            </div>

            <div className="mt-8">
              <AddToCartButton product={product} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
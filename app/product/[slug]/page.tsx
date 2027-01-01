import { notFound } from 'next/navigation';
import { getProductBySlug } from '@/lib/products';
import AddToCartButton from '@/components/AddToCartButton';
import BackButton from '@/components/BackButton';
import WishlistButton from '@/components/WishlistButton';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: 'Товар не знайдено' };
  return {
    title: product.name,
    description: product.description.slice(0, 160),
    alternates: { canonical: `/product/${slug}` },
    openGraph: {
      title: product.name,
      description: product.description.slice(0, 160),
      images: [{ url: product.image, width: 800, height: 800 }],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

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
      url: `https://trebahub.com/product/${slug}`,
      priceCurrency: 'UAH',
      price: product.price,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
            <p className="text-[#8B93A1] mt-5 leading-relaxed whitespace-pre-line">{product.description}</p>
            <div className="mt-8">
              <AddToCartButton product={product} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
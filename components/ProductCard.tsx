'use client';
import Link from 'next/link';
import type { Product } from '@/types';
import { useCart } from '@/lib/cart';
import WishlistButton from './WishlistButton';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <div className="group bg-[#12141A] border border-[#252A36] rounded-2xl overflow-hidden hover:border-[#E0B25C]/60 hover:shadow-[0_0_40px_rgba(224,178,92,0.12)] transition-all duration-300 flex flex-col relative">
      <div className="absolute top-2 right-2 z-10">
        <WishlistButton productId={product.id} />
      </div>

      <Link href={`/product/${product.slug}`} className="block relative">
        <div className="aspect-square bg-[#0A0B0E] overflow-hidden">
          <img
            src={product.image || '/products/placeholder.svg'}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = '/products/placeholder.svg';
            }}
          />
        </div>
        {product.inStock && (
          <span className="absolute top-2 left-2 bg-green-500/90 text-black text-[10px] font-bold px-2 py-0.5 rounded">
            В наявності
          </span>
        )}
      </Link>

      <div className="p-3 flex flex-col flex-1">
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-medium text-white text-xs md:text-sm line-clamp-2 group-hover:text-[#F6D58E] transition min-h-[2.2rem]">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex items-center justify-between">
          <p className="text-base md:text-lg font-bold text-[#F6D58E]">{product.price} ₴</p>
          <button
            onClick={() =>
              addItem({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1,
              })
            }
            disabled={!product.inStock}
            aria-label="Додати в кошик"
            className="w-9 h-9 rounded-lg bg-gradient-to-b from-[#F6D58E] to-[#E0B25C] text-black flex items-center justify-center hover:to-[#B8862F] transition disabled:opacity-40"
          >
            🛒
          </button>
        </div>
      </div>
    </div>
  );
}
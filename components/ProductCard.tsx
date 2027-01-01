'use client';
import Link from 'next/link';
import type { Product } from '@/types';
import ProductImage from './ProductImage';
import { useCart } from '@/lib/cart';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <div className="group bg-[#12141A] border border-[#252A36] rounded-2xl overflow-hidden hover:border-[#E0B25C]/60 hover:shadow-[0_0_40px_rgba(224,178,92,0.12)] transition-all duration-300 flex flex-col">
      <Link href={`/product/${product.slug}`} className="block relative">
        <div className="aspect-square bg-[#0A0B0E] overflow-hidden">
          <ProductImage
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-[#E0B25C] text-black text-xs font-bold px-2.5 py-1 rounded-md">
            Новинка
          </span>
        )}
        {!product.inStock && (
          <span className="absolute top-3 right-3 bg-[#252A36] text-[#8B93A1] text-xs font-semibold px-2.5 py-1 rounded-md">
            Немає
          </span>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-semibold text-white text-sm line-clamp-2 group-hover:text-[#F6D58E] transition min-h-[2.5rem]">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2 flex items-baseline gap-2">
          <p className="text-xl font-bold text-[#F6D58E]">{product.price} ₴</p>
          {product.oldPrice && (
            <p className="text-xs text-[#8B93A1] line-through">{product.oldPrice} ₴</p>
          )}
        </div>

        <p className="text-[11px] text-[#8B93A1] mt-1">
          {product.inStock ? 'В наявності' : 'Під замовлення'}
        </p>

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
          className="mt-4 w-full py-2.5 rounded-lg bg-gradient-to-b from-[#F6D58E] to-[#E0B25C] text-black text-sm font-bold hover:to-[#B8862F] transition disabled:opacity-40 disabled:cursor-not-allowed"
        >
          🛒 У кошик
        </button>
      </div>
    </div>
  );
}
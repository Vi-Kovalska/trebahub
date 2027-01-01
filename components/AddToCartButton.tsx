'use client';
import { useCart } from '@/lib/cart';
import type { Product } from '@/types';

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  return (
    <button
      onClick={() => addItem({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 })}
      className="px-8 py-4 rounded-full font-semibold text-black bg-gradient-to-b from-gold-100 to-gold-200 hover:to-gold-300 transition glow-gold"
    >
      Додати в кошик
    </button>
  );
}
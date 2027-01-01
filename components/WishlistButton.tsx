'use client';
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

export default function WishlistButton({ productId }: { productId: string }) {
  const { data: session } = useSession();
  const router = useRouter();
  const [added, setAdded] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!session?.user) return;
    fetch('/api/wishlist')
      .then((r) => r.json())
      .then((data) => {
        const found = data.items?.some((i: any) => i.productId === productId);
        setAdded(!!found);
      })
      .catch(() => {});
  }, [session, productId]);

  const toggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!session?.user) {
      router.push('/login');
      return;
    }
    setLoading(true);
    const res = await fetch('/api/wishlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId }),
    });
    const data = await res.json();
    setAdded(data.added);
    setLoading(false);
  };

  return (
    <button
      onClick={toggle}
      disabled={loading}
      aria-label="Додати в обране"
      className={`p-2 rounded-full border transition ${
        added
          ? 'bg-red-500/20 border-red-500/60 text-red-400'
          : 'bg-[#12141A] border-[#252A36] text-[#8B93A1] hover:border-red-500/40 hover:text-red-400'
      }`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill={added ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </svg>
    </button>
  );
}
'use client';
import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useSession } from 'next-auth/react';

interface WishlistContextValue {
  ids: Set<string>;
  loading: boolean;
  toggle: (productId: string) => Promise<void>;
}

const WishlistContext = createContext<WishlistContextValue>({
  ids: new Set(),
  loading: false,
  toggle: async () => {},
});

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const [ids, setIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!session?.user) {
      setIds(new Set());
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetch('/api/wishlist')
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        const next = new Set<string>();
        (data.items ?? []).forEach((i: any) => next.add(i.productId));
        setIds(next);
      })
      .catch(() => {})
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [session]);

  const toggle = useCallback(async (productId: string) => {
    setLoading(true);
    const res = await fetch('/api/wishlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId }),
    });
    const data = await res.json();
    setIds((prev) => {
      const next = new Set(prev);
      if (data.added) next.add(productId);
      else next.delete(productId);
      return next;
    });
    setLoading(false);
  }, []);

  return (
    <WishlistContext.Provider value={{ ids, loading, toggle }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
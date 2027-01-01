'use client';
import { SessionProvider } from 'next-auth/react';
import { WishlistProvider } from './WishlistProvider';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <WishlistProvider>{children}</WishlistProvider>
    </SessionProvider>
  );
}
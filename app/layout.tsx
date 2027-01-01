import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { GoogleTagManager } from '@next/third-parties/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactButton from '@/components/ContactButton';
import Providers from '@/components/Providers';

const inter = Inter({ subsets: ['latin', 'cyrillic'], display: 'swap' });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0A0B0E',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://trebahub.com'),
  title: {
    default: 'TREBAHUB — корисні покупки та подарунки',
    template: '%s | TREBAHUB',
  },
  description:
    'TREBAHUB — електроніка, іграшки, товари для дому. Корисні речі та подарунки з доставкою по Україні.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className="dark">
      <body className={`${inter.className} bg-[#0A0B0E] text-[#EEF0F4] antialiased`}>
        <GoogleTagManager gtmId="GTM-NWZ9D38J" />
        <Providers>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <ContactButton />
        </Providers>
      </body>
    </html>
  );
}
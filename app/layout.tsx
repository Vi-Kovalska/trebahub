import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactButton from '@/components/ContactButton';

const inter = Inter({ subsets: ['latin', 'cyrillic'], display: 'swap' });

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0A0B0E' };

export const metadata: Metadata = {
  metadataBase: new URL('https://trebahub.com'),
  title: { default: 'TREBAHUB — корисні покупки та подарунки', template: '%s | TREBAHUB' },
  description: 'TREBAHUB — електроніка, іграшки, товари для дому. Корисні речі та подарунки з доставкою по Україні.',
  keywords: ['TREBAHUB', 'електроніка', 'іграшки', 'товари для дому', 'подарунки', 'купити'],
  openGraph: {
    type: 'website', locale: 'uk_UA', url: 'https://trebahub.com', siteName: 'TREBAHUB',
    title: 'TREBAHUB — корисні покупки та подарунки',
    description: 'Електроніка, іграшки, товари для дому. Обери своє.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'TREBAHUB' }],
  },
  twitter: { card: 'summary_large_image', title: 'TREBAHUB', description: 'Обери своє в TREBAHUB', images: ['/og-image.png'] },
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className="dark">
      <body className={`${inter.className} bg-bg text-[#EEF0F4]`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <ContactButton />
      </body>
    </html>
  );
}
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { GoogleAnalytics } from '@next/third-parties/google';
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
  metadataBase: new URL('https://trebahub.vercel.app'),
  title: {
    default: 'TREBAHUB — інтернет-магазин електроніки, іграшок та товарів для дому',
    template: '%s | TREBAHUB',
  },
  description:
    'Корисні покупки та подарунки в Україні: техніка, дитячі товари, все для дому та кухні. Швидка відправка по Україні.',
  keywords: [
    'TREBAHUB',
    'електроніка',
    'іграшки',
    'товари для дому',
    'подарунки',
    'купити в Україні',
    'інтернет-магазин',
  ],
  openGraph: {
    type: 'website',
    locale: 'uk_UA',
    url: 'https://trebahub.vercel.app',
    siteName: 'TREBAHUB',
    title: 'TREBAHUB — інтернет-магазин електроніки, іграшок та товарів для дому',
    description:
      'Корисні покупки та подарунки в Україні: техніка, дитячі товари, все для дому та кухні.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'TREBAHUB' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TREBAHUB — інтернет-магазин електроніки, іграшок та товарів для дому',
    description: 'Корисні покупки та подарунки в Україні',
    images: ['/og-image.png'],
  },
  alternates: { canonical: 'https://trebahub.vercel.app' },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className="dark" suppressHydrationWarning>
      <body className={`${inter.className} bg-[#0A0B0E] text-[#EEF0F4] antialiased`}>
        <Providers>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <ContactButton />
        </Providers>
        <GoogleAnalytics gaId="G-ZH5JS4LREH" />
      </body>
    </html>
  );
}
import type { NextConfig } from 'next';

const config: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'otd.com.ua' },
      { protocol: 'https', hostname: 'www.otd.com.ua' },
      { protocol: 'https', hostname: '**.otd.com.ua' },
      { protocol: 'https', hostname: 'otd.ua' },
      { protocol: 'https', hostname: '**.otd.ua' },
      { protocol: 'https', hostname: '**.cloudfront.net' },
      { protocol: 'https', hostname: '**.amazonaws.com' },
    ],
  },
};

export default config;
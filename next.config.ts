import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  poweredByHeader: false,
  compress: true,
  // Blackjack used to live behind a password at /for-fun.
  async redirects() {
    return [
      { source: '/for-fun/apps/blackjack', destination: '/blackjack', permanent: true },
      { source: '/for-fun/blackjack', destination: '/blackjack', permanent: true },
      { source: '/for-fun', destination: '/#projects', permanent: true },
    ];
  },
  // Static games built elsewhere and copied into public/ (e.g. fun-projects/dice).
  async rewrites() {
    return [
      { source: '/dice', destination: '/dice/index.html' },
      // Sushi Ledger is its own Vercel project (BrianCoombs/sushi-ledger, basePath /sushi).
      { source: '/sushi', destination: 'https://sushi-ledger-alpha.vercel.app/sushi' },
      { source: '/sushi/:path*', destination: 'https://sushi-ledger-alpha.vercel.app/sushi/:path*' },
      // Range Poker is its own Vercel project (BrianCoombs/range-poker, basePath /poker).
      { source: '/poker', destination: 'https://range-poker-bcoombs.vercel.app/poker' },
      { source: '/poker/:path*', destination: 'https://range-poker-bcoombs.vercel.app/poker/:path*' },
    ];
  },
};

export default nextConfig;

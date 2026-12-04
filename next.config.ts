import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Allow dev-mode asset loading when previewed over local network / Tailscale IPs
  allowedDevOrigins: ['192.168.1.52', '100.109.252.127', '127.0.0.1', 'localhost', '*.local'],
  images: {
    // All images are local under /public/images — keep the optimiser open to AVIF/WebP only.
    formats: ['image/avif', 'image/webp'],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Paused resident/local section — send visitors to the tourist destinations guide for now.
      { source: '/local', destination: '/destinations', permanent: false },
      { source: '/local-weekends', destination: '/destinations', permanent: false },
      { source: '/trade', destination: '/destinations', permanent: false },
    ];
  },
};

export default nextConfig;

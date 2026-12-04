import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'The Libya Guide',
    short_name: 'Libya Guide',
    description:
      'Independent tourist & heritage guide to Libya: 30 destinations from Leptis Magna to Tadrart Acacus, e-Visa logistics, and honest travel advisory analysis.',
    start_url: '/',
    display: 'standalone',
    background_color: '#fafaf7',
    theme_color: '#104068',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}

import type { Metadata } from 'next';
import RealityIndexView from '@/components/pages/RealityIndexView';
import { buildFaqJsonLd } from '@/lib/arContent';
import { JsonLd } from '@/components/seo/JsonLd';
import { logistics } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Is Libya Safe to Visit in 2026? Travel Advisories vs Ground Reality',
  description:
    'Is Libya safe for tourists? US Level 4, UK FCDO, and Canadian warnings quoted with dates and official links — set beside how licensed escorted tourism actually operates in 2026.',
  alternates: { canonical: '/is-libya-safe' },
};

const H1 = 'The warnings are real. So is the country behind them.';

export default function RealityIndexPage() {
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': 'https://thelibyaguide.com/is-libya-safe',
    url: 'https://thelibyaguide.com/is-libya-safe',
    headline: H1,
    description: metadata.description,
    dateModified: logistics.lastEditorialReview,
    inLanguage: ['en', 'ar'],
    image: 'https://thelibyaguide.com/images/sights/leptis-magna.jpg',
    author: { '@id': 'https://thelibyaguide.com/#org' },
    publisher: { '@id': 'https://thelibyaguide.com/#org' },
    about: { '@type': 'Country', name: 'Libya' },
    citation: logistics.advisories.map((a) => a.url),
  };

  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={buildFaqJsonLd()} />
      <RealityIndexView />
    </>
  );
}

import type { Metadata } from 'next';
import DestinationsView from '@/components/pages/DestinationsView';
import { JsonLd } from '@/components/seo/JsonLd';
import { sights } from '@/lib/utils';

export const metadata: Metadata = {
  title: '30 Best Places to Visit in Libya — Leptis Magna, Cyrene & the Sahara',
  description:
    'Discover the 30 best places to visit in Libya — Leptis Magna, Sabratha, Cyrene, Tadrart Acacus, Ghadames, Ubari Lakes and more. Each destination has its own custom guide and photo gallery.',
  alternates: { canonical: '/destinations' },
};

export default function DestinationsPage() {
  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: '30 Best Places to Visit in Libya',
    description: metadata.description,
    numberOfItems: sights.length,
    itemListElement: sights.map((s, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: s.nameEn,
      url: `https://thelibyaguide.com/destinations/${s.slug}`,
    })),
  };

  return (
    <>
      <JsonLd data={itemListJsonLd} />
      <DestinationsView sights={sights} />
    </>
  );
}

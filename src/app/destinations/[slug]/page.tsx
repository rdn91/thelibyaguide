import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SightDetailView from '@/components/interactive/SightDetailView';
import { JsonLd } from '@/components/seo/JsonLd';
import { getSightProfile } from '@/data/sightProfiles';
import type { Sight } from '@/lib/types';
import { getSight, sights } from '@/lib/utils';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return sights.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const sight = getSight((await params).slug);
  if (!sight) return {};
  const profile = getSightProfile(sight);
  const ogImages = [
    ...(sight.image ? [sight.image.src] : []),
    ...(sight.gallery?.slice(0, 2).map((g) => g.src) ?? []),
  ];

  return {
    title: `${sight.nameEn}: photo gallery, history & how to visit`,
    description: profile.taglineEn || sight.summaryEn,
    alternates: { canonical: `/destinations/${sight.slug}` },
    openGraph: {
      type: 'article',
      siteName: 'The Libya Guide',
      title: `${sight.nameEn} · The Libya Guide`,
      description: sight.summaryEn,
      images: ogImages.length > 0 ? ogImages : ['/images/sights/leptis-magna.jpg'],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${sight.nameEn} · The Libya Guide`,
      description: profile.taglineEn || sight.summaryEn,
      images: [sight.image?.src ?? '/images/sights/leptis-magna.jpg'],
    },
  };
}

function distance(a: Sight, b: Sight) {
  return Math.hypot(a.coordinates.lat - b.coordinates.lat, a.coordinates.lng - b.coordinates.lng);
}

export default async function SightPage({ params }: PageProps) {
  const sight = getSight((await params).slug);
  if (!sight) notFound();

  const profile = getSightProfile(sight);

  const curatedPairs = profile.pairWithSlugs
    .map((slug) => getSight(slug))
    .filter((s): s is Sight => !!s && s.slug !== sight.slug);

  const fallbackNearby = sights
    .filter((s) => s.region === sight.region && s.slug !== sight.slug && !curatedPairs.some((p) => p.slug === s.slug))
    .sort((a, b) => distance(a, sight) - distance(b, sight));

  const paired = [...curatedPairs, ...fallbackNearby].slice(0, 3);

  const { lat, lng } = sight.coordinates;
  const url = `https://thelibyaguide.com/destinations/${sight.slug}`;
  const allImageUrls = [
    ...(sight.image ? [`https://thelibyaguide.com${sight.image.src}`] : []),
    ...(sight.gallery?.map((g) => `https://thelibyaguide.com${g.src}`) ?? []),
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': url,
    url,
    name: sight.nameEn,
    alternateName: sight.nameAr,
    description: sight.summaryEn,
    geo: { '@type': 'GeoCoordinates', latitude: lat, longitude: lng },
    image: allImageUrls.length > 0 ? allImageUrls : undefined,
    sameAs: sight.wikipedia ?? undefined,
    containedInPlace: { '@type': 'Country', name: 'Libya' },
  };
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://thelibyaguide.com/' },
      { '@type': 'ListItem', position: 2, name: 'Destinations', item: 'https://thelibyaguide.com/destinations' },
      { '@type': 'ListItem', position: 3, name: sight.nameEn, item: url },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd data={breadcrumbs} />
      <SightDetailView sight={sight} profile={profile} paired={paired} />
    </>
  );
}

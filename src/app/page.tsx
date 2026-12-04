import type { Metadata } from 'next';
import HomeView from '@/components/pages/HomeView';
import type { HeroSlide } from '@/components/interactive/HeroSlider';
import { buildFaqJsonLd } from '@/lib/arContent';
import { JsonLd } from '@/components/seo/JsonLd';
import type { ImageCredit } from '@/lib/types';
import { getSight } from '@/lib/utils';

const ACACUS_ARCH: ImageCredit = {
  src: '/images/sights/hero-acacus.jpg',
  width: 2000,
  height: 1333,
  author: 'Luca Galuzzi (Lucag)',
  license: 'CC BY-SA 2.5',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Libya_5101_Fozzigiaren_Arch_Tadrart_Acacus_Luca_Galuzzi_2007.jpg',
};

function slides(): HeroSlide[] {
  const leptis = getSight('leptis-magna')!;
  const sabratha = getSight('sabratha')!;
  const waw = getSight('waw-an-namus')!;
  const leptisMobileArch = leptis.gallery?.[0] ?? leptis.image!;
  return [
    {
      image: leptis.image!,
      mobileImage: leptisMobileArch,
      mobilePosition: 'object-[50%_28%]',
      place: 'Leptis Magna, Al Khums',
      placeAr: 'لبدة الكبرى، الخمس',
      href: '/destinations/leptis-magna',
    },
    {
      image: ACACUS_ARCH,
      mobileImage: ACACUS_ARCH,
      mobilePosition: 'object-[46%_35%]',
      place: 'Fozzigiaren Arch, Tadrart Acacus',
      placeAr: 'قوس أفازجار، أكاكوس',
      href: '/destinations/tadrart-acacus',
    },
    {
      image: waw.image!,
      mobileImage: sabratha.image!,
      mobilePosition: 'object-[52%_30%]',
      place: 'Sabratha & the Sahara',
      placeAr: 'صبراتة والصحراء الكبرى',
      href: '/destinations/sabratha',
    },
  ];
}

const FEATURED = ['leptis-magna', 'cyrene', 'tadrart-acacus', 'ghadames', 'sabratha'] as const;

export const metadata: Metadata = {
  title: 'The Libya Guide — Should You Travel to Libya? 30 Sites, Safety & e-Visa',
  description:
    'Is Libya safe and worth visiting? Explore 30 custom destination guides with 145 photos (Leptis Magna, Sabratha, Cyrene, Tadrart Acacus, Ghadames), honest travel advisory analysis, and tourist e-Visa logistics.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  const [lead, ...rest] = FEATURED.map((s) => getSight(s)!);
  const redCastle = getSight('red-castle-tripoli')!;
  const sabratha = getSight('sabratha')!;
  const villaSilinImage = getSight('villa-silin')!.image;

  return (
    <>
      <JsonLd data={buildFaqJsonLd()} />
      <HomeView
        slides={slides()}
        lead={lead}
        rest={rest}
        sabratha={sabratha}
        redCastle={redCastle}
        villaSilinImage={villaSilinImage}
      />
    </>
  );
}

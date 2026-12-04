import type { Metadata } from 'next';
import CreditsView from '@/components/pages/CreditsView';
import type { ImageCredit } from '@/lib/types';
import { cuisine, sights } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Photo credits & sources',
  description: 'Every photograph on The Libya Guide, with its photographer, licence and Wikimedia Commons source.',
  alternates: { canonical: '/credits' },
};

const ACACUS: ImageCredit = {
  src: '/images/sights/hero-acacus.jpg',
  width: 2000,
  height: 1333,
  author: 'Luca Galuzzi (Lucag)',
  license: 'CC BY-SA 2.5',
  licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5',
  sourceUrl: 'https://commons.wikimedia.org/wiki/File:Libya_5101_Fozzigiaren_Arch_Tadrart_Acacus_Luca_Galuzzi_2007.jpg',
};

export default function CreditsPage() {
  const rows: { subject: string; href?: string; image: ImageCredit }[] = [
    ...sights.flatMap((s) => [
      ...(s.image ? [{ subject: s.nameEn, href: `/destinations/${s.slug}`, image: s.image }] : []),
      ...(s.gallery ?? []).map((img, i) => ({
        subject: `${s.nameEn} (gallery ${i + 2})`,
        href: `/destinations/${s.slug}`,
        image: img,
      })),
    ]),
    { subject: 'Fozzigiaren Arch, Tadrart Acacus (home hero)', image: ACACUS },
    ...cuisine.dishes.filter((d) => d.image).map((d) => ({ subject: d.nameEn, image: d.image! })),
  ];

  return <CreditsView rows={rows} />;
}

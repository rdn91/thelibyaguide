import type { Metadata } from 'next';
import TasteCultureView from '@/components/pages/TasteCultureView';

export const metadata: Metadata = {
  title: 'Libyan Food & Culture — Bazeen, Mbakbka, Tea Ritual & Etiquette',
  description:
    "Libya's signature dishes photographed and explained (bazeen, couscous, mbakbka, sharba libiya, asida, brik, ghoriba), the three-glass tea ritual, and visitor etiquette.",
  alternates: { canonical: '/taste-culture' },
};

export default function TasteCulturePage() {
  return <TasteCultureView />;
}

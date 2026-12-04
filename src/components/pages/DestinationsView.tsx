'use client';

import { Suspense } from 'react';
import DestinationFilterGrid from '@/components/interactive/DestinationFilterGrid';
import { useSite } from '@/components/layout/Providers';
import { SectionHeading } from '@/components/ui/Card';
import type { Sight } from '@/lib/types';

export default function DestinationsView({ sights }: { sights: Sight[] }) {
  const { lang } = useSite();
  const isAr = lang === 'ar';

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
      <SectionHeading
        as="h1"
        title={
          isAr
            ? 'ثلاثون وجهة، من الساحل الروماني إلى أعماق الصحراء'
            : 'Thirty places, from the Roman coast to the deep Sahara'
        }
        lede={
          isAr
            ? 'صفّح حسب الإقليم ونوع التراث ومستوى الوصول. اضغط على أي وجهة لفتح صفحتها المخصصة ومعرض صورها الكامل ومراجع ويكيبيديا.'
            : 'Filter by region, heritage type, and access level. Open any card for its dedicated custom guide, full photo gallery, coordinates, and Wikipedia citations.'
        }
      />
      <div className="mt-8 sm:mt-10">
        <Suspense fallback={<div className="h-48" />}>
          <DestinationFilterGrid sights={sights} />
        </Suspense>
      </div>
    </div>
  );
}

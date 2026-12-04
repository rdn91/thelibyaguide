'use client';

import Link from 'next/link';
import { ArrowRight, Camera, Landmark } from 'lucide-react';
import { useSite } from '@/components/layout/Providers';
import { Badge } from '@/components/ui/Badge';
import { SightImage } from '@/components/ui/SightImage';
import type { Sight } from '@/lib/types';
import { ACCESS_LABELS, CATEGORY_LABELS, REGION_LABELS } from '@/lib/utils';

export default function SightCard({
  sight,
  preload = false,
}: {
  sight: Sight;
  preload?: boolean;
}) {
  const { lang, t } = useSite();
  const name = lang === 'ar' ? sight.nameAr : sight.nameEn;
  const photoCount = (sight.image ? 1 : 0) + (sight.gallery?.length ?? 0);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-sea/40 hover:shadow-lift">
      <div className="relative">
        <SightImage
          image={sight.image}
          alt={sight.nameEn}
          sizes="(min-width:1280px) 400px, (min-width:640px) 50vw, 100vw"
          preload={preload}
          className="aspect-[16/10] transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.03] sm:aspect-[4/3]"
          credit="none"
        />
        <div className="absolute start-3 top-3 flex flex-wrap gap-1.5">
          {sight.unesco && (
            <Badge tone="inverse">
              <Landmark className="size-3" aria-hidden /> UNESCO
            </Badge>
          )}
          <Badge tone={sight.access === 'expedition' ? 'permit' : 'open'} dot>
            {ACCESS_LABELS[sight.access][lang]}
          </Badge>
        </div>
        {photoCount > 1 && (
          <span className="absolute bottom-2.5 end-2.5 inline-flex items-center gap-1 rounded-full bg-dark/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
            <Camera className="size-3" aria-hidden />
            {photoCount} {lang === 'ar' ? 'صور' : 'photos'}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="text-xs font-medium text-muted">
          {REGION_LABELS[sight.region][lang]} · {CATEGORY_LABELS[sight.category][lang]}
        </p>
        <h3 className="mt-1 font-display text-xl font-extrabold leading-snug text-ink transition-colors group-hover:text-sea">
          <Link
            href={`/destinations/${sight.slug}`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {name}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted sm:line-clamp-3">
          {lang === 'ar' ? sight.summaryAr : sight.summaryEn}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-line/70 pt-3.5 text-xs">
          <span className="truncate font-medium text-muted">{lang === 'ar' ? sight.cityAr : sight.city}</span>
          <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-sea">
            {t.filters.readFullGuide}
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" aria-hidden />
          </span>
        </div>
      </div>
      <span
        className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-sea ring-offset-2 opacity-0 group-has-[:focus-visible]:opacity-100"
        aria-hidden
      />
    </article>
  );
}

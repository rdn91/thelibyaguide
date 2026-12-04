'use client';

import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, Camera, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useSite } from '@/components/layout/Providers';
import type { ImageCredit } from '@/lib/types';
import { cn } from '@/lib/utils';

export default function SightGallery({
  images,
  sightName,
  heading = 'Photo gallery',
}: {
  images: ImageCredit[];
  sightName: string;
  heading?: string;
}) {
  const { lang } = useSite();
  const isAr = lang === 'ar';
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const count = images.length;
  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => setActiveIndex((i) => (i === null ? null : (i - 1 + count) % count)), [count]);
  const next = useCallback(() => setActiveIndex((i) => (i === null ? null : (i + 1) % count)), [count]);

  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, close, prev, next]);

  if (images.length === 0) return null;

  const active = activeIndex !== null ? images[activeIndex] : null;

  return (
    <section id="gallery" className="scroll-mt-24" aria-labelledby="gallery-h">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="gallery-h" className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {isAr ? `${count} صور · اضغط على أي صورة لعرضها بالحجم الكامل` : `${count} photographs · Click any photo to view full screen`}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-ink/20 bg-white px-4 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white sm:text-sm"
        >
          <Camera className="size-4" aria-hidden />
          {isAr ? `عرض ملء الشاشة (${count})` : `Open fullscreen (${count})`}
        </button>
      </div>

      {/* Adaptive editorial photo mosaic */}
      <div
        className={cn(
          'mt-5 grid gap-3 sm:mt-6 sm:gap-4',
          count >= 5
            ? 'grid-cols-2 lg:grid-cols-4'
            : count === 4
              ? 'grid-cols-2 lg:grid-cols-4'
              : count === 3
                ? 'grid-cols-2 lg:grid-cols-3'
                : 'grid-cols-1 sm:grid-cols-2',
        )}
      >
        {images.map((img, i) => {
          const isLead = count >= 4 && i === 0;
          return (
            <button
              key={img.src}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={cn(
                'group relative cursor-pointer overflow-hidden rounded-2xl bg-card text-start shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sea focus-visible:ring-offset-2',
                isLead ? 'col-span-2 aspect-[16/10] lg:row-span-2 lg:aspect-auto lg:min-h-[26rem]' : 'aspect-[4/3]',
              )}
              aria-label={`View photo ${i + 1} of ${count}: ${img.caption || sightName}`}
            >
              <Image
                src={img.src}
                alt={img.caption || `${sightName} — photograph ${i + 1}`}
                fill
                sizes={isLead ? '(min-width:1024px) 50vw, 100vw' : '(min-width:1024px) 25vw, 50vw'}
                className="object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.04]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark/65 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
              <span className="pointer-events-none absolute end-3 top-3 inline-flex size-8 items-center justify-center rounded-full bg-dark/55 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                <Expand className="size-4" aria-hidden />
              </span>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 text-white sm:p-4">
                <p className="line-clamp-1 text-xs font-medium text-white/95">
                  {img.caption || sightName}
                </p>
                <p className="mt-0.5 truncate text-[10px] text-white/70">{img.author}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Fullscreen Lightbox */}
      {active && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${sightName} photo ${activeIndex + 1} of ${count}`}
          className="fixed inset-0 z-[120] flex flex-col bg-dark/96 text-white backdrop-blur-md"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <p className="truncate font-display text-base font-bold sm:text-lg">{sightName}</p>
              <p className="text-xs tabular-nums text-white/65">
                {activeIndex + 1} / {count}
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close lightbox"
              className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
            >
              <X className="size-5" aria-hidden />
            </button>
          </div>

          {/* Main photo area */}
          <div className="relative flex flex-1 items-center justify-center px-3 py-4 sm:px-14">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute start-2 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-dark/70 text-white backdrop-blur hover:bg-white hover:text-ink sm:start-4"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>

            <div className="relative h-full max-h-[70dvh] w-full max-w-5xl">
              <Image
                key={active.src}
                src={active.src}
                alt={active.caption || sightName}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute end-2 top-1/2 z-10 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-dark/70 text-white backdrop-blur hover:bg-white hover:text-ink sm:end-4"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>

          {/* Caption + Thumbnails */}
          <div className="border-t border-white/10 px-4 py-3 sm:px-6">
            <div className="mx-auto flex max-w-5xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                {active.caption && <p className="text-sm text-white/90">{active.caption}</p>}
                <p className="mt-0.5 text-xs text-white/60">
                  Photo: {active.author} · {active.license}{' '}
                  <a
                    href={active.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-white/85 underline hover:text-white"
                  >
                    Wikimedia Commons <ArrowUpRight className="size-3" aria-hidden />
                  </a>
                </p>
              </div>
              <div className="flex shrink-0 gap-1.5 overflow-x-auto pb-1">
                {images.map((thumb, i) => (
                  <button
                    key={thumb.src}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    aria-label={`Jump to photo ${i + 1}`}
                    className={cn(
                      'relative size-12 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-opacity',
                      i === activeIndex ? 'border-white opacity-100' : 'border-transparent opacity-50 hover:opacity-85',
                    )}
                  >
                    <Image src={thumb.src} alt="" fill sizes="48px" className="object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

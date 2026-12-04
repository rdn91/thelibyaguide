'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useSite } from '@/components/layout/Providers';
import { ButtonLink } from '@/components/ui/Button';
import { Credit } from '@/components/ui/SightImage';
import type { ImageCredit } from '@/lib/types';
import { cn } from '@/lib/utils';

export interface HeroSlide {
  image: ImageCredit;
  /** Optional tightly framed photo optimized for vertical mobile screens so subjects fill the upper viewport. */
  mobileImage?: ImageCredit;
  mobilePosition?: string;
  place: string;
  placeAr: string;
  href: string;
}

const INTERVAL = 7500;

export default function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const { t, lang } = useSite();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearTimeout(id);
  }, [index, paused, reduce, slides.length]);

  const slide = slides[index];
  const mobilePhoto = slide.mobileImage ?? slide.image;

  return (
    <section
      aria-roledescription="carousel"
      aria-label={lang === 'ar' ? 'أبرز المعالم في ليبيا' : 'Featured places in Libya'}
      className="relative isolate flex h-[calc(100dvh-4rem)] min-h-[540px] w-full flex-col overflow-hidden bg-dark text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.image.src}
          className="absolute inset-0 -z-20"
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Desktop wide framing */}
          <Image
            src={slide.image.src}
            alt=""
            fill
            sizes="100vw"
            priority={index === 0}
            loading="eager"
            className="hidden object-cover object-center sm:block"
          />
          {/* Mobile subject-forward framing so monuments fill the upper viewport cleanly */}
          <Image
            src={mobilePhoto.src}
            alt=""
            fill
            sizes="100vw"
            priority={index === 0}
            loading="eager"
            className={cn('object-cover sm:hidden', slide.mobilePosition ?? 'object-center')}
          />
        </motion.div>
      </AnimatePresence>

      {/* Clean bottom-anchored vignette: keeps the monument bright & vivid across the top 55% on mobile & PC */}
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(12_19_26/0.08)_0%,rgb(12_19_26/0.12)_42%,rgb(12_19_26/0.72)_72%,rgb(12_19_26/0.94)_100%)]"
        aria-hidden
      />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pb-6 pt-20 sm:px-6 sm:pb-10 lg:px-8 lg:pb-12">
        <div className="max-w-4xl">
          <h1 className="font-display text-[clamp(2.85rem,8.5vw,6.75rem)] font-black leading-[0.98] tracking-[-0.032em] text-white drop-shadow-[0_4px_28px_rgba(0,0,0,0.5)] text-balance">
            {t.hero.title}
          </h1>

          <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)] sm:mt-4 sm:text-base md:text-lg">
            {t.hero.sub}
          </p>

          <div className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <ButtonLink href="/destinations" variant="inverse" size="lg" className="w-full sm:w-auto">
              {t.hero.explore}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
            </ButtonLink>
            <ButtonLink
              href="/is-libya-safe"
              variant="primary"
              size="lg"
              className="w-full border border-white/30 sm:w-auto"
            >
              {t.hero.safe}
            </ButtonLink>
          </div>
        </div>

        {/* Minimal caption & slide selector */}
        <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/15 pt-4 sm:mt-10 sm:pt-5">
          <div className="min-w-0" aria-live={paused ? 'polite' : 'off'}>
            <Link
              href={slide.href}
              className="block truncate text-sm font-semibold text-white hover:underline sm:text-base"
            >
              {lang === 'ar' ? slide.placeAr : slide.place}
            </Link>
            <Credit image={slide.image} className="mt-0.5 hidden w-fit text-[10px] opacity-80 sm:block" />
            <Credit image={mobilePhoto} className="mt-0.5 block w-fit text-[10px] opacity-80 sm:hidden" />
          </div>
          <div className="flex shrink-0 items-center gap-1.5" role="group" aria-label={lang === 'ar' ? 'اختر الصورة' : 'Choose slide'}>
            {slides.map((s, i) => (
              <button
                key={s.image.src}
                type="button"
                aria-current={i === index}
                aria-label={`Show ${s.place}`}
                onClick={() => setIndex(i)}
                className="relative h-8 w-8 cursor-pointer sm:w-10"
              >
                <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-white/30">
                  {i === index && (
                    <motion.span
                      key={`${index}-${paused}`}
                      className="absolute inset-y-0 start-0 bg-white"
                      initial={{ width: reduce ? '100%' : '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: paused || reduce ? 0 : INTERVAL / 1000, ease: 'linear' }}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Camera,
  Clock,
  Compass,
  Landmark,
  MapPin,
  Route as RouteIcon,
  ShieldCheck,
} from 'lucide-react';
import { useSite } from '@/components/layout/Providers';
import { Badge } from '@/components/ui/Badge';
import { Credit, SightImage } from '@/components/ui/SightImage';
import SightGallery from './SightGallery';
import type { ImageCredit, Sight, SightProfile, SightTheme } from '@/lib/types';
import { ACCESS_LABELS, CATEGORY_LABELS, REGION_LABELS, cn, formatCoords } from '@/lib/utils';

const THEME_STYLES: Record<
  SightTheme,
  {
    statBg: string;
    statBorder: string;
    accentText: string;
    accentBg: string;
    stepBadge: string;
    tipIcon: string;
    ctaBg: string;
  }
> = {
  limestone: {
    statBg: 'bg-[#f4efe6]',
    statBorder: 'border-[#dfd5c4]',
    accentText: 'text-[#8b5a1f]',
    accentBg: 'bg-[#f4efe6]',
    stepBadge: 'bg-ink text-white',
    tipIcon: 'text-[#8b5a1f]',
    ctaBg: 'bg-ink hover:bg-sea',
  },
  sahara: {
    statBg: 'bg-[#f7ece0]',
    statBorder: 'border-[#e5cdb3]',
    accentText: 'text-[#9a4a04]',
    accentBg: 'bg-[#f7ece0]',
    stepBadge: 'bg-[#8b4513] text-white',
    tipIcon: 'text-[#9a4a04]',
    ctaBg: 'bg-[#7c3b10] hover:bg-ink',
  },
  cedar: {
    statBg: 'bg-[#e8f0eb]',
    statBorder: 'border-[#c8dbcf]',
    accentText: 'text-olive',
    accentBg: 'bg-[#e8f0eb]',
    stepBadge: 'bg-olive text-white',
    tipIcon: 'text-olive',
    ctaBg: 'bg-olive hover:bg-ink',
  },
  mediterranean: {
    statBg: 'bg-sea-soft/75',
    statBorder: 'border-sea/20',
    accentText: 'text-sea',
    accentBg: 'bg-sea-soft/75',
    stepBadge: 'bg-sea text-white',
    tipIcon: 'text-sea',
    ctaBg: 'bg-sea hover:bg-[#0c3354]',
  },
  adobe: {
    statBg: 'bg-[#f3eae3]',
    statBorder: 'border-[#decbc0]',
    accentText: 'text-[#7c3f23]',
    accentBg: 'bg-[#f3eae3]',
    stepBadge: 'bg-[#7c3f23] text-white',
    tipIcon: 'text-[#7c3f23]',
    ctaBg: 'bg-[#6b341c] hover:bg-ink',
  },
};

export default function SightDetailView({
  sight,
  profile,
  paired,
}: {
  sight: Sight;
  profile: SightProfile;
  paired: Sight[];
}) {
  const { lang } = useSite();
  const style = THEME_STYLES[profile.theme];

  const allPhotos: ImageCredit[] = [
    ...(sight.image ? [sight.image] : []),
    ...(sight.gallery ?? []),
  ];

  const { lat, lng } = sight.coordinates;
  const osm = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=13/${lat}/${lng}`;
  const gmaps = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

  const displayName = lang === 'ar' ? sight.nameAr : sight.nameEn;
  const secondaryName = lang === 'ar' ? sight.nameEn : sight.nameAr;
  const highlights = lang === 'ar' ? sight.highlightsAr : sight.highlightsEn;

  const facts = [
    {
      icon: MapPin,
      term: lang === 'ar' ? 'الإحداثيات' : 'Coordinates',
      value: (
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <a href={osm} target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-sea underline underline-offset-2" dir="ltr">
            {formatCoords(sight.coordinates)}
          </a>
          <a href={gmaps} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-xs font-semibold text-muted hover:text-ink">
            Maps <ArrowUpRight className="size-3" aria-hidden />
          </a>
        </span>
      ),
    },
    {
      icon: CalendarDays,
      term: lang === 'ar' ? 'أفضل موسم للزيارة' : 'Best time to visit',
      value: lang === 'ar' ? sight.bestSeasonAr : sight.bestSeasonEn,
    },
    ...(sight.distanceEn
      ? [
          {
            icon: RouteIcon,
            term: lang === 'ar' ? 'المسافة والوصول' : 'Getting there',
            value: lang === 'ar' ? sight.distanceAr : sight.distanceEn,
          },
        ]
      : []),
    {
      icon: ShieldCheck,
      term: lang === 'ar' ? 'نظام الدخول' : 'Access model',
      value:
        lang === 'ar'
          ? sight.access === 'expedition'
            ? 'رحلة صحراوية بتصاريح إضافية وقافلة دفع رباعي مرخصة.'
            : 'رحلة يومية من المدينة القريبة بمرافقة مرشد ليبي مرخص.'
          : ACCESS_LABELS[sight.access].detail,
    },
  ];

  return (
    <article>
      {/* Full-viewport bespoke hero from end of navbar to bottom of screen */}
      <header className="relative isolate flex h-[calc(100dvh-4rem)] min-h-[520px] w-full flex-col overflow-hidden bg-dark text-white">
        {sight.image && (
          <Image
            src={sight.image.src}
            alt={sight.nameEn}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center -z-20"
          />
        )}
        <div
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(12_19_26/0.35)_0%,rgb(12_19_26/0.25)_38%,rgb(12_19_26/0.82)_76%,rgb(12_19_26/0.96)_100%)]"
          aria-hidden
        />

        <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pb-7 pt-5 sm:px-6 sm:pb-10 sm:pt-7 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/destinations"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-dark/55 px-4 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-dark/80"
            >
              <ArrowLeft className="size-4 rtl:rotate-180" aria-hidden />
              {lang === 'ar' ? 'جميع الوجهات (30)' : 'All 30 destinations'}
            </Link>

            {allPhotos.length > 1 && (
              <a
                href="#gallery"
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/30 bg-dark/45 px-4 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-ink sm:text-sm"
              >
                <Camera className="size-4" aria-hidden />
                {lang === 'ar' ? `شاهد ${allPhotos.length} صور` : `View all ${allPhotos.length} photos`}
              </a>
            )}
          </div>

          <div className="mt-auto max-w-4xl">
            <div className="flex flex-wrap gap-2">
              {sight.unesco && (
                <Badge tone="inverse">
                  <Landmark className="size-3" aria-hidden /> UNESCO World Heritage
                </Badge>
              )}
              <Badge tone={sight.access === 'expedition' ? 'permit' : 'open'} dot>
                {ACCESS_LABELS[sight.access][lang]}
              </Badge>
              <Badge tone="inverse">
                {REGION_LABELS[sight.region][lang]} · {CATEGORY_LABELS[sight.category][lang]}
              </Badge>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2.35rem,7vw,5.4rem)] font-black leading-[0.98] tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] text-balance">
              {displayName}
            </h1>

            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-white/85 sm:mt-3 sm:text-lg">
              {lang === 'ar' ? profile.taglineAr : profile.taglineEn}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
              <p
                className={cn(
                  'text-sm font-semibold text-white/75',
                  lang === 'en' ? 'font-arabic text-base' : 'font-display',
                )}
                lang={lang === 'en' ? 'ar' : 'en'}
              >
                {secondaryName}
                {sight.era ? ` · ${sight.era}` : ''}
              </p>
              {sight.image && <Credit image={sight.image} className="block w-fit text-[10px]" />}
            </div>
          </div>
        </div>
      </header>

      {/* Custom Quick-Stats Strip unique to this destination */}
      <section className={cn('border-b', style.statBg, style.statBorder)} aria-label={lang === 'ar' ? 'معلومات سريعة' : 'Key facts'}>
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:gap-8 lg:px-8 lg:py-8">
          {(lang === 'ar'
            ? [
                { label: 'الإقليم', value: REGION_LABELS[sight.region].ar },
                { label: 'المدينة الأقرب', value: sight.cityAr },
                { label: 'أفضل موسم', value: sight.bestSeasonAr.split('(')[0].trim() },
                { label: 'نظام الزيارة', value: ACCESS_LABELS[sight.access].ar },
              ]
            : profile.quickStats
          ).map((stat) => (
            <div key={stat.label} className="border-s-2 border-ink/15 ps-3.5">
              <dt className="text-xs font-medium text-muted">{stat.label}</dt>
              <dd className="mt-1 font-display text-lg font-extrabold leading-snug text-ink sm:text-xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Interactive Multi-Photo Gallery prominently near top */}
      {allPhotos.length > 0 && (
        <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8">
          <SightGallery
            images={allPhotos}
            sightName={displayName}
            heading={lang === 'ar' ? `صور من ${sight.nameAr}` : `Inside ${sight.nameEn}`}
          />
        </div>
      )}

      {/* Main Custom Editorial Body + Sticky Practical Sidebar */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_22rem] lg:gap-16 lg:px-8 lg:py-20">
        <div className="min-w-0 space-y-12">
          {/* Bespoke Narrative Story */}
          <section aria-labelledby="story-h">
            <h2 id="story-h" className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
              {lang === 'ar' ? 'نبذة عن الموقع' : `Why ${sight.nameEn} matters`}
            </h2>
            {lang === 'ar' ? (
              <p className="mt-4 font-arabic text-base leading-loose text-ink/90 sm:text-lg">{sight.summaryAr}</p>
            ) : (
              <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink/90 sm:text-base sm:leading-[1.75]">
                {profile.storyEn.map((para) => (
                  <p key={para.slice(0, 28)}>{para}</p>
                ))}
              </div>
            )}
          </section>

          {/* What to look for */}
          <section aria-labelledby="highlights-h">
            <h2 id="highlights-h" className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
              {lang === 'ar' ? 'أبرز المعالم' : 'What to look for'}
            </h2>
            <ol className="mt-5 space-y-3.5">
              {highlights.map((h, i) => (
                <li key={h} className="flex gap-4 border-t border-line pt-4">
                  <span className={cn('font-display text-xl font-extrabold tabular-nums', style.accentText)}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="pt-0.5 text-sm leading-relaxed text-ink/90 sm:text-[15px]">{h}</span>
                </li>
              ))}
            </ol>
          </section>

          {/* Bespoke Visit Walkthrough (EN — in Arabic, cleanly localized practical overview) */}
          {lang === 'en' && profile.itinerarySteps.length > 0 && (
            <section
              className={cn('rounded-2xl border p-5 sm:rounded-3xl sm:p-8', style.statBg, style.statBorder)}
              aria-labelledby="itinerary-h"
            >
              <div className="flex items-center gap-2.5">
                <Clock className={cn('size-5', style.accentText)} aria-hidden />
                <h2 id="itinerary-h" className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                  {profile.itineraryTitle}
                </h2>
              </div>
              <ol className="mt-6 space-y-5">
                {profile.itinerarySteps.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span
                      className={cn(
                        'flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums',
                        style.stepBadge,
                      )}
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className={cn('text-xs font-bold', style.accentText)}>{step.time}</span>
                        <h3 className="font-display text-lg font-extrabold text-ink">{step.title}</h3>
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-ink/80">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Custom Practical Tips */}
          {profile.customTipsEn.length > 0 && (
            <section aria-labelledby="tips-h">
              <h2 id="tips-h" className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                {lang === 'ar' ? 'نصائح عملية للزيارة' : 'On-the-ground tips'}
              </h2>
              {lang === 'ar' ? (
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    sight.access === 'expedition'
                      ? 'يقع ضمن مسار الصحراء الكبرى: يتولى منظم الرحلات استخراج التصاريح الصحراوية وتوفير قافلة دفع رباعي وطاقم محلي.'
                      : 'يُزار في رحلة يومية انطلاقاً من المدينة القريبة، بمرافقة مرشد ليبي مرخص ومسار مسجّل.',
                    `أفضل وقت للزيارة: ${sight.bestSeasonAr}.`,
                    'اصطحب ماءً كافياً وحذاءً مريحاً للمشي وقبعة للشمس؛ معظم المواقع المفتوحة قليلة الظل.',
                    'تأمّل وصوّر المعالم بحرية، واستأذن دائماً قبل تصوير الأشخاص أو المباني الأمنية، دون لمس النقوش أو الفسيفساء.',
                  ].map((tip) => (
                    <li key={tip} className="flex gap-3 rounded-2xl border border-line bg-white p-4 text-sm leading-relaxed text-ink/85 shadow-xs">
                      <Compass className={cn('mt-0.5 size-4 shrink-0', style.tipIcon)} aria-hidden />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {profile.customTipsEn.map((tip) => (
                    <li key={tip} className="flex gap-3 rounded-2xl border border-line bg-white p-4 text-sm leading-relaxed text-ink/85 shadow-xs">
                      <Compass className={cn('mt-0.5 size-4 shrink-0', style.tipIcon)} aria-hidden />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {/* Wikipedia Reference Box */}
          {sight.wikipedia && (
            <section className="rounded-2xl border border-line bg-white p-5 shadow-card sm:rounded-3xl sm:p-7" aria-labelledby="wiki-cite-h">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 id="wiki-cite-h" className="inline-flex items-center gap-2 text-sm font-bold text-sea">
                  <BookOpen className="size-4" aria-hidden />
                  {lang === 'ar' ? 'مرجع ويكيبيديا' : 'Wikipedia Reference'}
                  {sight.wikipediaTitle ? ` · ${sight.wikipediaTitle}` : ''}
                </h2>
                <span className="text-xs text-muted">CC BY-SA 4.0</span>
              </div>
              {sight.wikipediaExtractEn && (
                <blockquote className="mt-3.5 border-s-2 border-sea/45 ps-4 text-sm leading-relaxed text-ink/85 sm:text-[15px]" dir="ltr">
                  “{sight.wikipediaExtractEn}”
                </blockquote>
              )}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted">
                  {lang === 'ar'
                    ? 'مرجع مقتبس من ويكيبيديا للخلفية التاريخية والاستزادة.'
                    : 'Cited from Wikipedia for historical background and further reading.'}
                </p>
                <a
                  href={sight.wikipedia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-sea px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0c3354]"
                >
                  {lang === 'ar' ? 'اقرأ المقال الكامل على ويكيبيديا' : 'Read full article on Wikipedia'}{' '}
                  <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </div>
            </section>
          )}
        </div>

        {/* Sticky Practical Planning Sidebar */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <dl className="divide-y divide-line rounded-2xl border border-line bg-white shadow-card">
            {facts.map(({ icon: Icon, term, value }) => (
              <div key={term} className="flex gap-3 p-4 sm:p-5">
                <Icon className={cn('mt-0.5 size-4 shrink-0', style.tipIcon)} aria-hidden />
                <div>
                  <dt className="text-xs font-semibold text-muted">{term}</dt>
                  <dd className="mt-0.5 text-sm leading-relaxed text-ink">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <Link
            href="/logistics#checker"
            className={cn(
              'flex items-center justify-between gap-4 rounded-2xl p-5 text-white shadow-card transition-colors',
              style.ctaBg,
            )}
          >
            <div>
              <p className="font-display text-xl font-extrabold">
                {lang === 'ar' ? 'هل يمكنني الزيارة؟' : 'Can I visit?'}
              </p>
              <p className="mt-1 text-xs text-white/80 sm:text-sm">
                {lang === 'ar'
                  ? 'تحقق من الجواز والتأشيرة والمسار في 4 خطوات.'
                  : '4-step check: passport, visa, route, operator.'}
              </p>
            </div>
            <ArrowRight className="size-5 shrink-0 rtl:rotate-180" aria-hidden />
          </Link>

          <Link
            href="/logistics#corridor"
            className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-white p-4 text-sm font-semibold text-ink shadow-xs transition-colors hover:border-ink"
          >
            <span>{lang === 'ar' ? 'شاهد الموقع على خريطة المسارات' : 'See on the corridor map'}</span>
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </Link>
        </aside>
      </div>

      {/* Curated Companion Destinations */}
      {paired.length > 0 && (
        <section className="border-t border-line bg-card/50 py-14 sm:py-16" aria-labelledby="nearby-h">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <h2 id="nearby-h" className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
                {lang === 'ar' ? 'وجهات قريبة يمكنك دمجها' : 'Best paired with'}
              </h2>
              {lang === 'en' && profile.pairNoteEn && <p className="mt-2 text-sm text-muted">{profile.pairNoteEn}</p>}
            </div>

            <ul className="mt-7 grid gap-4 sm:grid-cols-3 sm:gap-5">
              {paired.map((s) => {
                const photoCount = (s.image ? 1 : 0) + (s.gallery?.length ?? 0);
                return (
                  <li key={s.slug}>
                    <Link
                      href={`/destinations/${s.slug}`}
                      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift"
                    >
                      <div className="relative">
                        <SightImage
                          image={s.image}
                          alt={s.nameEn}
                          sizes="(min-width:640px) 33vw, 100vw"
                          className="aspect-[16/10] transition-transform duration-700 group-hover:scale-[1.03]"
                          credit="none"
                        />
                        {photoCount > 1 && (
                          <span className="absolute bottom-2.5 end-2.5 inline-flex items-center gap-1 rounded-full bg-dark/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                            <Camera className="size-3" aria-hidden />
                            {photoCount}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-1 flex-col p-4">
                        <p className="text-xs font-medium text-muted">
                          {REGION_LABELS[s.region][lang]} · {lang === 'ar' ? s.cityAr : s.city}
                        </p>
                        <p className="mt-1 font-display text-lg font-extrabold text-ink group-hover:text-sea">
                          {lang === 'ar' ? s.nameAr : s.nameEn}
                        </p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}
    </article>
  );
}

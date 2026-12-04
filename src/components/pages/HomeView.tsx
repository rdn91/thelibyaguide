'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Eye, Landmark, Mail, ShieldCheck } from 'lucide-react';
import HeroSlider, { type HeroSlide } from '@/components/interactive/HeroSlider';
import QuickCheck from '@/components/interactive/QuickCheck';
import StatusBoard from '@/components/interactive/StatusBoard';
import TravelFaq from '@/components/interactive/TravelFaq';
import { useSite } from '@/components/layout/Providers';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/Card';
import { SightImage } from '@/components/ui/SightImage';
import { ADVISORIES_AR, CORRIDOR_AR, REALITY_INDEX_AR } from '@/lib/arContent';
import { CONTACT_EMAIL } from '@/lib/i18n';
import type { ImageCredit, Sight } from '@/lib/types';
import { CATEGORY_LABELS, REGION_LABELS, cuisine, formatDate, logistics } from '@/lib/utils';

export default function HomeView({
  slides,
  lead,
  rest,
  sabratha,
  redCastle,
  villaSilinImage,
}: {
  slides: HeroSlide[];
  lead: Sight;
  rest: Sight[];
  sabratha: Sight;
  redCastle: Sight;
  villaSilinImage: ImageCredit | null;
}) {
  const { lang } = useSite();
  const isAr = lang === 'ar';
  const us = logistics.advisories.find((a) => a.id === 'us')!;
  const usAr = ADVISORIES_AR.us;

  return (
    <>
      <HeroSlider slides={slides} />

      {/* Featured sights */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24" aria-labelledby="sights-h">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="sights-h"
            title={
              isAr
                ? 'روما والإغريق والصحراء الكبرى، بلا طوابير'
                : 'Rome, Greece and the Sahara, without the queue'
            }
            lede={
              isAr
                ? 'تضم ليبيا خمسة مواقع للتراث العالمي لليونسكو ومدناً كلاسيكية كاملة حفظتها الرمال. افتح أي موقع لمشاهدة الصور الكاملة والتاريخ ومراجع ويكيبيديا.'
                : 'Five UNESCO World Heritage Sites and entire classical cities preserved in coastal sand. Open any destination for full photo galleries, history, and Wikipedia references.'
            }
          />
          <ButtonLink href="/destinations" variant="ink" size="lg" className="w-full shrink-0 sm:w-auto">
            {isAr ? 'استكشف جميع المواقع (30)' : 'Explore all 30 sights'}{' '}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </ButtonLink>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12">
          <Link
            href={`/destinations/${lead.slug}`}
            className="group relative overflow-hidden rounded-2xl sm:col-span-2 sm:rounded-3xl lg:col-span-6 lg:row-span-2"
          >
            <SightImage
              image={lead.image}
              alt={isAr ? lead.nameAr : lead.nameEn}
              sizes="(min-width:1024px) 58vw, 100vw"
              className="aspect-[4/3] transition-transform duration-700 group-hover:scale-[1.02] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[34rem]"
              credit="none"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-8">
              <Badge tone="inverse">{isAr ? 'تراث عالمي لليونسكو' : 'UNESCO World Heritage'}</Badge>
              <h3 className="mt-2.5 font-display text-2xl font-extrabold sm:text-4xl lg:text-5xl">
                {isAr ? lead.nameAr : lead.nameEn}
              </h3>
              <p className="mt-2 line-clamp-2 max-w-lg text-sm leading-relaxed text-white/85 sm:line-clamp-3 sm:text-[15px]">
                {isAr ? lead.summaryAr : lead.summaryEn}
              </p>
            </div>
          </Link>

          {rest.map((s) => (
            <Link
              key={s.slug}
              href={`/destinations/${s.slug}`}
              className="group relative overflow-hidden rounded-2xl sm:rounded-3xl lg:col-span-3"
            >
              <SightImage
                image={s.image}
                alt={isAr ? s.nameAr : s.nameEn}
                sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                className="aspect-[16/10] transition-transform duration-700 group-hover:scale-[1.03] lg:aspect-auto lg:h-full"
                credit="none"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                <p className="text-xs font-medium text-white/75">
                  {REGION_LABELS[s.region][lang]} · {CATEGORY_LABELS[s.category][lang]}
                </p>
                <h3 className="mt-0.5 font-display text-xl font-bold sm:text-2xl">
                  {isAr ? s.nameAr : s.nameEn}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Up-close Roman sites & open-gallery museums */}
      <section className="border-y border-line bg-card/70" aria-labelledby="unrivaled-h">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16">
            <div>
              <h2
                id="unrivaled-h"
                className="font-display text-[1.75rem] font-extrabold leading-[1.08] tracking-[-0.028em] text-ink text-balance sm:text-4xl lg:text-[2.65rem]"
              >
                {isAr
                  ? 'مدن كلاسيكية وتماثيل متاحف تراها عن قرب — بلا حواجز زجاجية أو حشود سياحية.'
                  : 'Classical cities and museum statues you see up close — not behind glass or tour-bus crowds.'}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-[15px]">
                {isAr
                  ? 'في بومبي أو الكولوسيوم أو الأكروبوليس تمشي خلف الحبال المخملية بين آلاف الزوار وتنظر إلى التماثيل خلف الزجاج العاكس. أما ليبيا فتحفظ لقاءً نادراً ومباشراً مع العصور القديمة لا يكاد يوجد مثله اليوم.'
                  : 'At Pompeii, the Colosseum, or the Acropolis, you shuffle past velvet ropes and squint at marble busts inside reflective glass cases. Libya preserves an encounter with antiquity that almost nowhere else on Earth still offers.'}
              </p>

              <ul className="mt-7 space-y-5">
                <li className="flex gap-3.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-sea shadow-xs ring-1 ring-line">
                    <Landmark className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                      {isAr ? 'مدن رومانية وإغريقية كاملة لك وحدك' : 'Whole Roman & Greek cities to yourself'}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {isAr ? (
                        <>
                          امشِ في الشوارع المعمدة بـ{' '}
                          <Link href="/destinations/leptis-magna" className="font-semibold text-sea hover:underline">
                            لبدة الكبرى
                          </Link>
                          ، واجلس في المسرح الساحلي بـ{' '}
                          <Link href="/destinations/sabratha" className="font-semibold text-sea hover:underline">
                            صبراتة
                          </Link>
                          ، أو قف أمام معبد زيوس الأكبر من البارثينون في{' '}
                          <Link href="/destinations/cyrene" className="font-semibold text-sea hover:underline">
                            قورينا (شحات)
                          </Link>{' '}
                          مع قلة نادرة من الزوار طوال اليوم.
                        </>
                      ) : (
                        <>
                          Walk colonnaded streets at{' '}
                          <Link href="/destinations/leptis-magna" className="font-semibold text-sea hover:underline">
                            Leptis Magna
                          </Link>
                          , sit in the seaside theatre at{' '}
                          <Link href="/destinations/sabratha" className="font-semibold text-sea hover:underline">
                            Sabratha
                          </Link>
                          , or stand before a Temple of Zeus larger than the Parthenon at{' '}
                          <Link href="/destinations/cyrene" className="font-semibold text-sea hover:underline">
                            Cyrene
                          </Link>{' '}
                          with only a handful of other visitors all day.
                        </>
                      )}
                    </p>
                  </div>
                </li>

                <li className="flex gap-3.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-sea shadow-xs ring-1 ring-line">
                    <Eye className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                      {isAr ? 'تماثيل المتاحف والفسيفساء في موضعها الأصلي' : 'Open-gallery museum statues & in-situ mosaics'}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {isAr ? (
                        <>
                          في متاحف لبدة وصبراتة وشحات — ومتحف{' '}
                          <Link href="/destinations/red-castle-tripoli" className="font-semibold text-sea hover:underline">
                            السرايا الحمراء بطرابلس
                          </Link>{' '}
                          — تقف التماثيل الرخامية الضخمة ورؤوس ميدوسا المنحوتة ولوحات الفسيفساء أمامك مباشرة دون حواجز كثيفة أو زجاج عاكس.
                        </>
                      ) : (
                        <>
                          In the site museums of Leptis Magna, Sabratha, and Cyrene — and Tripoli&apos;s{' '}
                          <Link href="/destinations/red-castle-tripoli" className="font-semibold text-sea hover:underline">
                            Red Castle (Assaraya al-Hamra)
                          </Link>{' '}
                          — monumental Roman statues, Gorgon Medusa medallions, and vivid 2nd-century floor mosaics stand at eye level without glare-heavy glass boxes.
                        </>
                      )}
                    </p>
                  </div>
                </li>

                <li className="flex gap-3.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-olive shadow-xs ring-1 ring-line">
                    <ShieldCheck className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                      {isAr ? 'امتياز يستحق الاحترام والحفاظ عليه' : 'A privilege that asks for respect'}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {isAr
                        ? 'لأن الحواجز محدودة، تقع مسؤولية الحفظ على كل زائر: تأمّل عن قرب وصوّر بحرية، لكن لا تلمس الرخام المنحوت ولا تتسلق الأعمدة ولا تدس على الفسيفساء المكشوفة.'
                        : 'Because barriers are minimal, preservation depends on every visitor: look closely, photograph freely, and never touch carved marble, climb columns, or step on exposed mosaics.'}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="mt-7">
                <ButtonLink href="/destinations?category=classical" variant="primary" size="lg" className="w-full sm:w-auto">
                  {isAr ? 'تصفح المواقع الرومانية والإغريقية' : 'Browse Roman & Greek sites'}{' '}
                  <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
                </ButtonLink>
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4">
              <Link
                href="/destinations/sabratha"
                className="group relative overflow-hidden rounded-2xl sm:col-span-2 sm:rounded-3xl"
              >
                <SightImage
                  image={sabratha.image}
                  alt={isAr ? sabratha.nameAr : sabratha.nameEn}
                  sizes="(min-width:1024px) 42vw, 100vw"
                  className="aspect-[16/10] transition-transform duration-700 group-hover:scale-[1.03]"
                  credit="none"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-5">
                  <p className="font-display text-xl font-bold sm:text-2xl">
                    {isAr ? 'مسرح ومتحف صبراتة الروماني' : 'Sabratha Roman Theatre & Museum'}
                  </p>
                </div>
              </Link>
              <Link href="/destinations/red-castle-tripoli" className="group relative overflow-hidden rounded-2xl sm:rounded-3xl">
                <SightImage
                  image={redCastle.image}
                  alt={isAr ? redCastle.nameAr : redCastle.nameEn}
                  sizes="(min-width:1024px) 22vw, 50vw"
                  className="aspect-[4/3] transition-transform duration-700 group-hover:scale-[1.03]"
                  credit="none"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark/85 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="font-display text-base font-bold sm:text-lg">
                    {isAr ? 'متحف السرايا الحمراء' : 'Red Castle Museum'}
                  </p>
                </div>
              </Link>
              <Link href="/destinations/villa-silin" className="group relative overflow-hidden rounded-2xl sm:rounded-3xl">
                <SightImage
                  image={villaSilinImage}
                  alt={isAr ? 'فسيفساء رومانية ليبية' : 'Roman Tripolitanian mosaics'}
                  sizes="(min-width:1024px) 22vw, 50vw"
                  className="aspect-[4/3] transition-transform duration-700 group-hover:scale-[1.03]"
                  credit="none"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark/85 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="font-display text-base font-bold sm:text-lg">
                    {isAr ? 'فسيفساء فيلا سيلين' : 'In-Situ Roman Mosaics'}
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Passport quick-check band */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8" aria-label={isAr ? 'فحص سريع للجواز' : 'Passport quick check'}>
        <QuickCheck />
      </section>

      {/* Reality Index teaser */}
      <section className="bg-dark text-inverse" aria-labelledby="reality-h">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.08fr] lg:gap-16">
            <div>
              <h2
                id="reality-h"
                className="font-display text-[1.75rem] font-extrabold leading-[1.08] tracking-[-0.028em] text-white text-balance sm:text-4xl lg:text-[2.75rem]"
              >
                {isAr
                  ? 'لا نطلب منك تجاهل التحذيرات، بل قراءتها بدقة.'
                  : "We don't ask you to ignore the warnings. We ask you to read them closely."}
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-inverse/75 sm:text-[15px]">
                {isAr
                  ? 'نضع كل نقطة في تحذيرات السفر الغربية جنباً إلى جنب مع واقع السياحة المرخصة اليوم، وما يمكنك التحقق منه بنفسك قبل دفع أي مبلغ.'
                  : 'Every claim in Western advisories set beside how escorted tourism actually works here — and what you can verify before paying a deposit.'}
              </p>
              <div className="mt-7">
                <ButtonLink href="/is-libya-safe" variant="inverse" size="lg" className="w-full sm:w-auto">
                  {isAr ? 'اقرأ مؤشر الواقع' : 'Read the Reality Index'}{' '}
                  <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
                </ButtonLink>
              </div>
            </div>

            <figure className="self-start rounded-2xl border border-inverse/15 bg-inverse/[0.04] p-5 sm:rounded-3xl sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <Badge tone="closed">{isAr ? usAr.rating : us.rating}</Badge>
                <span className="text-xs text-inverse/65">
                  {isAr ? usAr.issuer : us.issuer} · <bdi>{formatDate(us.asOf)}</bdi>
                </span>
              </div>
              <blockquote className="mt-4 font-display text-xl font-bold leading-snug text-white sm:text-2xl">
                {isAr ? usAr.summary : us.summary}
              </blockquote>
              <figcaption className="mt-5 border-t border-inverse/15 pt-4 text-sm leading-relaxed text-inverse/75">
                <span className="font-semibold text-white">
                  {isAr ? 'كيف تعمل السياحة في الواقع: ' : 'How tourism works around it: '}
                </span>
                {isAr ? REALITY_INDEX_AR.conflict.ground : logistics.realityIndex[1].ground}
              </figcaption>
              <a
                href={us.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-white underline underline-offset-4 hover:text-inverse/80"
              >
                {isAr ? 'اقرأ التحذير الرسمي الأصلي' : 'Read the original advisory'} <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </figure>
          </div>

          <div className="mt-12 lg:mt-16">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <h3 className="font-display text-2xl font-extrabold text-white">
                {isAr ? 'المطارات والمعابر والمسارات' : 'Entry points & routes'}
              </h3>
              <Link
                href="/logistics"
                className="inline-flex items-center gap-1 text-sm font-semibold text-white underline underline-offset-4 hover:text-inverse/80"
              >
                {isAr ? 'دليل التأشيرة والتنقل الكامل' : 'Full logistics'}{' '}
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
              </Link>
            </div>
            <StatusBoard items={logistics.statusBoard} dark />
          </div>
        </div>
      </section>

      {/* Corridor protocol */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24" aria-labelledby="corridor-h">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="corridor-h"
            title={
              isAr
                ? 'ثلاثة نطاقات، وقاعدة واحدة: لا تسافر وحدك'
                : 'Three tiers, one rule: you never travel alone'
            }
            lede={
              isAr
                ? 'تصنيف تحريري يوضح كيفية عمل منظمي الرحلات المرخصين اليوم في ليبيا — وليس تقسيماً حكومياً رسمياً.'
                : 'An editorial classification built from how licensed operators run trips today — not official government zoning.'
            }
          />
          <ButtonLink href="/logistics#corridor" variant="primary" size="lg" className="w-full shrink-0 sm:w-auto">
            {isAr ? 'افتح خريطة المسارات' : 'Open corridor map'}{' '}
            <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </ButtonLink>
        </div>

        <ol className="mt-8 grid gap-4 sm:mt-10 md:grid-cols-3 md:gap-5">
          {logistics.corridor.map((c) => {
            const ar = CORRIDOR_AR[c.tier];
            return (
              <li key={c.tier} className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-card sm:rounded-3xl sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-extrabold text-line-strong sm:text-5xl" aria-hidden>
                    {c.tier}
                  </span>
                  <Badge tone={c.tone} dot>
                    {isAr && ar ? ar.badge : c.badge}
                  </Badge>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-ink sm:text-2xl">
                  {isAr && ar ? ar.name : c.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {(isAr && ar ? ar.covers : c.covers).join(' · ')}
                </p>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Taste & Editorial Contact */}
      <section className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-2 lg:px-8" aria-label={isAr ? 'الثقافة والتواصل' : 'Culture and contact'}>
        <Link
          href="/taste-culture"
          className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card transition-shadow hover:shadow-lift sm:rounded-3xl"
        >
          <SightImage
            image={cuisine.dishes[0].image}
            alt={isAr ? 'البازين الليبي' : "Bazeen, Libya's barley-dough centrepiece"}
            sizes="(min-width:1024px) 50vw, 100vw"
            className="aspect-[16/10] transition-transform duration-700 group-hover:scale-[1.03]"
            credit="none"
          />
          <div className="flex flex-1 flex-col p-5 sm:p-8">
            <h3 className="font-display text-2xl font-extrabold text-ink group-hover:text-sea sm:text-3xl">
              {isAr ? 'بازين الجمعة، والشاهي في ثلاثة أكواب' : 'Bazeen on Friday, tea in three glasses'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[15px]">
              {isAr
                ? 'سبعة أطباق ليبية شهيرة بالصور والتفاصيل، وطقوس الشاهي الليبي، وآداب المائدة والضيافة.'
                : 'Seven signature dishes photographed and explained, the three-glass tea ritual, and table etiquette.'}
            </p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sea">
              {isAr ? 'استكشف المذاق والثقافة' : 'Explore Taste & Culture'}{' '}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
            </span>
          </div>
        </Link>

        <div className="flex flex-col justify-between overflow-hidden rounded-2xl bg-sea p-5 text-white shadow-card sm:rounded-3xl sm:p-8">
          <div>
            <h3 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">
              {isAr ? 'هل لديك سؤال أو تصحيح أو تجربة سفر؟' : 'Questions, corrections, or trip planning help?'}
            </h3>
            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-white/80 sm:text-[15px]">
              {isAr
                ? 'تواصل مباشرة مع هيئة التحرير المستقلة لأي استفسار عن المواقع أو تحديث معلومة أو مشاركة تقرير رحلة حديثة.'
                : 'Reach our independent editorial desk directly for site info, factual updates, museum notes, or to share a verified post-2023 trip report.'}
            </p>
          </div>
          <div className="mt-8 space-y-4 border-t border-white/20 pt-6">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              dir="ltr"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white underline underline-offset-4 hover:text-white/80 sm:text-base"
            >
              <Mail className="size-4 shrink-0" aria-hidden />
              {CONTACT_EMAIL}
            </a>
            <div>
              <ButtonLink href="/contact" variant="inverse" size="lg" className="w-full sm:w-auto">
                {isAr ? 'افتح صفحة التواصل والمساعدة' : 'Open Contact & Help'}{' '}
                <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* High-intent SEO FAQ band */}
      <TravelFaq />
    </>
  );
}

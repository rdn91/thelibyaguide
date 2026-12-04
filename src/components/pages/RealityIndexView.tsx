'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MessageSquareQuote } from 'lucide-react';
import RealityComparisonTable from '@/components/interactive/RealityComparisonTable';
import StatusBoard from '@/components/interactive/StatusBoard';
import TravelFaq from '@/components/interactive/TravelFaq';
import { useSite } from '@/components/layout/Providers';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/Card';
import { ADVISORIES_AR } from '@/lib/arContent';
import { formatDate, logistics } from '@/lib/utils';

export default function RealityIndexView() {
  const { lang } = useSite();
  const isAr = lang === 'ar';

  return (
    <>
      <section className="border-b border-line bg-card/60">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <SectionHeading
            as="h1"
            title={
              isAr
                ? 'التحذيرات حقيقية. والبلد الذي خلفها حقيقي أيضاً.'
                : 'The warnings are real. So is the country behind them.'
            }
            lede={
              isAr
                ? 'تضع التحذيرات الغربية ليبيا في أعلى مستوى. ننقلها هنا بأمانة مع تواريخها وروابطها الرسمية، ثم نوضح كيف تعمل السياحة المرخصة والمرافَقة على الأرض وما يمكنك التحقق منه بنفسك.'
                : 'Western advisories rate Libya at their highest level. We quote them faithfully, with dates and links — then set out how licensed, escorted tourism operates inside that risk and what you can verify yourself.'
            }
            className="max-w-4xl"
          />
          <p className="mt-3 text-xs font-medium text-muted">
            {isAr ? (
              <>
                آخر مراجعة تحريرية في <time dateTime={logistics.lastEditorialReview}>{formatDate(logistics.lastEditorialReview)}</time> بواسطة محرري دليل ليبيا. نحن لا نبيع رحلات.
              </>
            ) : (
              <>
                Last reviewed <time dateTime={logistics.lastEditorialReview}>{formatDate(logistics.lastEditorialReview)}</time> by The Libya Guide editors. We don&apos;t sell tours.
              </>
            )}
          </p>

          <div className="mt-8 grid gap-4 sm:mt-10 lg:grid-cols-3 lg:gap-5">
            {logistics.advisories.map((a) => {
              const ar = ADVISORIES_AR[a.id];
              return (
                <article key={a.id} className="flex flex-col rounded-2xl border border-line bg-white p-5 shadow-card sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-bold text-ink">{isAr && ar ? ar.issuer : a.issuer}</p>
                    <span className="text-xs text-muted">
                      {isAr ? `بتاريخ ${formatDate(a.asOf)}` : `As of ${formatDate(a.asOf)}`}
                    </span>
                  </div>
                  <Badge tone="closed" className="mt-3.5 self-start">
                    {isAr && ar ? ar.rating : a.rating}
                  </Badge>
                  <p className="mt-3.5 text-sm leading-relaxed text-ink sm:text-[15px]">
                    {isAr && ar ? ar.summary : a.summary}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {isAr && ar ? ar.consular : a.consular}
                  </p>
                  <a
                    href={a.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto inline-flex min-h-10 items-center gap-1 pt-4 text-sm font-semibold text-sea underline underline-offset-4 hover:text-[#0c3354]"
                  >
                    {isAr ? 'اقرأ التحذير الرسمي المباشر' : 'Read the live advisory'} <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24" aria-labelledby="index-h">
        <SectionHeading
          id="index-h"
          title={isAr ? 'ست نقاط، ست إجابات، وست طرق للتحقق' : 'Six claims, six answers, six things to check'}
          lede={
            isAr
              ? 'العمود الثالث هو الأهم: لا نطلب ثقتك العمياء، بل نزوّدك بما يمكنك التأكد منه بنفسك مع منظم الرحلات أو شركة التأمين أو المصدر الرسمي.'
              : 'Column three is the point. Nothing here asks for blind trust — every line can be confirmed with your operator, insurer, or a primary source.'
          }
        />
        <div className="mt-8 sm:mt-10">
          <RealityComparisonTable rows={logistics.realityIndex} />
        </div>

        <aside className="mt-8 rounded-2xl bg-sea-soft p-5 text-sea sm:mt-10 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-6">
          <p className="max-w-3xl text-sm leading-relaxed sm:text-[15px]">
            {isAr
              ? 'جميع مواقع التراث العالمي الخمسة في ليبيا مُدرجة في سجل اليونسكو الرسمي وتُزار اليوم ضمن برامج ثقافية مرخصة.'
              : logistics.heritageFact.label}
          </p>
          <a
            href={logistics.heritageFact.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full bg-sea px-4 text-sm font-semibold text-white hover:bg-[#0c3354] sm:mt-0"
          >
            {isAr ? 'سجل اليونسكو' : 'UNESCO record'} <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </aside>
      </section>

      <section className="bg-dark text-inverse" aria-labelledby="status-h">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="status-h" className="font-display text-2xl font-extrabold text-white sm:text-4xl">
                {isAr ? 'المطارات والمعابر والطرق والتأشيرات' : 'Airports, borders, roads, visas'}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-inverse/75">
                {isAr
                  ? 'الوضع الحالي لأهم بوابات الدخول إلى ليبيا وفق آخر مراجعة تحريرية.'
                  : "Current entry status across Libya's main gateways, confirmed by editors."}
              </p>
            </div>
            <ButtonLink href="/logistics" variant="inverse" size="md" className="w-full shrink-0 sm:w-auto">
              {isAr ? 'دليل التأشيرة والمسارات' : 'Visa & route guide'}{' '}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
            </ButtonLink>
          </div>
          <div className="mt-8 sm:mt-10">
            <StatusBoard items={logistics.statusBoard} dark />
          </div>
        </div>
      </section>

      <TravelFaq />

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8" aria-labelledby="accounts-h">
        <div className="grid gap-6 rounded-2xl border border-dashed border-line-strong bg-white p-6 sm:rounded-3xl sm:p-10 lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-8">
          <MessageSquareQuote className="size-10 text-sea sm:size-12" aria-hidden />
          <div>
            <h2 id="accounts-h" className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
              {isAr ? 'شهادات المسافرين: موثّقة أو لا تُنشر إطلاقاً' : 'Traveller accounts, verified or not at all'}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">
              {isAr
                ? 'لا ننشر أي تجربة سفر إلا بعد التحقق من التواريخ والمسار مع المسافر والمنظم معاً. إذا زرت ليبيا بعد عام 2023 وترغب بمشاركة تقريرك الموثّق، راسلنا.'
                : 'We publish an account only after confirming dates and route with both the traveller and their operator. If you travelled since 2023 and are willing to be verified, share your report with our editorial desk.'}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-sea px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0c3354]"
          >
            {isAr ? 'أرسل تقرير رحلتك' : 'Submit a report'} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}

'use client';

import { ArrowUpRight, Check } from 'lucide-react';
import CanIVisitChecker from '@/components/interactive/CanIVisitChecker';
import InteractiveCorridorMap from '@/components/interactive/InteractiveCorridorMap';
import StatusBoard from '@/components/interactive/StatusBoard';
import { useSite } from '@/components/layout/Providers';
import { Badge } from '@/components/ui/Badge';
import { SectionHeading } from '@/components/ui/Card';
import { CORRIDOR_AR, VISA_AR } from '@/lib/arContent';
import { logistics, sights } from '@/lib/utils';

export default function LogisticsView() {
  const { lang } = useSite();
  const isAr = lang === 'ar';
  const { visa } = logistics;

  const steps = isAr ? VISA_AR.steps : visa.steps;
  const reqs = isAr ? VISA_AR.requirements : visa.requirements;

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        <SectionHeading
          as="h1"
          title={isAr ? 'لا تأشيرة دون منظم مرخص. ابدأ من هنا.' : 'No operator, no visa. Start there.'}
          lede={
            isAr
              ? 'الدخول السياحي إلى ليبيا قائم على الكفالة؛ يتولى منظم رحلات ليبي مرخص طلب الموافقة الأمنية وإصدار خطاب الدعوة وتقديم التأشيرة الإلكترونية.'
              : 'Tourist entry to Libya is sponsored. A licensed Libyan operator requests security clearance, issues your Letter of Invitation, and lodges the e-Visa.'
          }
          className="max-w-4xl"
        />
      </section>

      <section className="mx-auto mt-10 grid max-w-7xl gap-8 px-4 sm:mt-14 sm:px-6 lg:grid-cols-[1fr_24rem] lg:gap-10 lg:px-8" aria-labelledby="visa-h">
        <div>
          <h2 id="visa-h" className="sr-only">
            {isAr ? 'خطوات التأشيرة الإلكترونية' : 'e-Visa steps'}
          </h2>
          <ol className="space-y-6 sm:space-y-8">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4 sm:gap-5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sea font-display text-base font-extrabold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">{s.title}</h3>
                  <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink/85 sm:text-[15px]">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 rounded-2xl bg-permit-soft p-4 text-sm leading-relaxed text-permit-ink sm:p-5">
            {isAr ? VISA_AR.caveat : visa.caveat}
          </p>
        </div>

        <aside className="rounded-2xl border border-line bg-white p-5 shadow-card sm:p-6 lg:self-start">
          <h3 className="font-display text-xl font-extrabold text-ink">
            {isAr ? 'قبل التقديم' : 'Before you apply'}
          </h3>
          <ul className="mt-4 space-y-3">
            {reqs.map((r) => (
              <li key={r} className="flex gap-3 text-sm leading-relaxed text-ink/85">
                <Check className="mt-0.5 size-4 shrink-0 text-open" aria-hidden />
                {r}
              </li>
            ))}
          </ul>
          <a
            href={visa.portal}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full bg-sea px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0c3354]"
          >
            {isAr ? 'البوابة الرسمية: evisa.gov.ly' : 'Official portal: evisa.gov.ly'}{' '}
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </aside>
      </section>

      <section id="checker" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="checker-h">
        <SectionHeading
          id="checker-h"
          title={isAr ? 'أربع خطوات لإجابة واضحة' : 'Four steps to a straight answer'}
          lede={
            isAr
              ? 'تحقق من أهلية جوازك، ومدة التأشيرة، ومسار الرحلة، وضوابط منظم الرحلات. يعمل الاختبار محلياً على متصفحك فقط.'
              : 'Check passport eligibility, visa lead time, routes, and operator standards. Runs privately in your browser.'
          }
        />
        <div className="mt-8">
          <CanIVisitChecker />
        </div>
      </section>

      <section id="corridor" className="scroll-mt-24 bg-card/60" aria-labelledby="corridor-h">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <SectionHeading
            id="corridor-h"
            title={isAr ? 'أين تعمل السياحة في ليبيا، وكيف؟' : 'Where tourism runs, and how'}
            lede={
              isAr
                ? 'خريطة تحريرية للمسارات السياحية المرافَقة وفق واقع عمل المنظمين المرخصين اليوم — وليست تقسيماً حكومياً رسمياً.'
                : 'An editorial map of escorted corridors based on how licensed operators work today — not official government zoning.'
            }
          />
          <div className="mt-8">
            <InteractiveCorridorMap routes={logistics.routes} sights={sights} />
          </div>
          <ol className="mt-8 grid gap-4 sm:gap-5 md:grid-cols-3">
            {logistics.corridor.map((c) => {
              const ar = CORRIDOR_AR[c.tier];
              return (
                <li key={c.tier} className="rounded-2xl border border-line bg-white p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-extrabold text-ink">
                      <span className="text-muted">{c.tier} · </span>
                      {isAr && ar ? ar.name : c.name}
                    </h3>
                    <Badge tone={c.tone} dot>
                      {isAr && ar ? ar.badge : c.badge}
                    </Badge>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {(isAr && ar ? ar.covers : c.covers).join(' · ')}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-line pt-4">
                    {(isAr && ar ? ar.rules : c.rules).map((r) => (
                      <li key={r} className="flex gap-2 text-sm text-ink/85">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-ink" aria-hidden />
                        {r}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="entry-h">
        <SectionHeading
          id="entry-h"
          title={isAr ? 'المطارات والمعابر البرية' : 'Airports and land borders'}
          lede={
            isAr
              ? 'مطار طرابلس الدولي مغلق منذ 2014، ويعمل مطار معيتيقة كمحور رئيسي للعاصمة مع رحلات منتظمة عبر إسطنبول وتونس والقاهرة وعمان.'
              : "Tripoli International has been closed since 2014. Mitiga is the capital's working airport, reached via Istanbul, Tunis, Cairo, or Amman."
          }
        />
        <div className="mt-8">
          <StatusBoard items={logistics.statusBoard} />
        </div>
      </section>
    </>
  );
}

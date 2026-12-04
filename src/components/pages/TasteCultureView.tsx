'use client';

import { Flame } from 'lucide-react';
import { useSite } from '@/components/layout/Providers';
import { SectionHeading } from '@/components/ui/Card';
import { SightImage } from '@/components/ui/SightImage';
import { CUISINE_AR } from '@/lib/arContent';
import { cuisine } from '@/lib/utils';

function Heat({ level, isAr }: { level: number; isAr: boolean }) {
  return (
    <span
      className="inline-flex shrink-0 items-center gap-0.5"
      role="img"
      aria-label={isAr ? `درجة الحرارة ${level} من 5` : `Heat ${level} of 5`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Flame key={i} className={i < level ? 'size-3.5 text-closed' : 'size-3.5 text-line-strong'} aria-hidden />
      ))}
    </span>
  );
}

export default function TasteCultureView() {
  const { lang } = useSite();
  const isAr = lang === 'ar';
  const [lead, ...dishes] = cuisine.dishes;
  const leadAr = CUISINE_AR.dishes[lead.id];

  const whereToEat = isAr ? CUISINE_AR.whereToEat : cuisine.whereToEat;
  const etiquette = isAr ? CUISINE_AR.etiquette : cuisine.etiquette;

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        <SectionHeading
          as="h1"
          title={
            isAr
              ? 'مطبخ موائد الجمعة، والقصاع المشتركة، والشاهي القوي.'
              : 'A cuisine of Friday tables, shared bowls, and very strong tea.'
          }
          lede={
            isAr
              ? 'سبعة أطباق ليبية أصيلة، وطقوس الشاهي في ثلاثة أكواب، وعادات المائدة والضيافة التي تفتح لك الأبواب.'
              : 'Seven iconic Libyan dishes, the three-glass tea ritual, and the table customs that open doors.'
          }
          className="max-w-4xl"
        />
      </section>

      <section
        className="mx-auto mt-10 grid max-w-7xl gap-7 px-4 sm:mt-14 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-8"
        aria-labelledby="lead-dish"
      >
        <SightImage
          image={lead.image}
          alt={isAr ? lead.nameAr : lead.nameEn}
          sizes="(min-width:1024px) 50vw, 100vw"
          className="aspect-[4/3] rounded-2xl sm:rounded-3xl"
        />
        <div>
          <p className="font-arabic text-xl font-bold text-sea sm:text-2xl" lang={isAr ? 'en' : 'ar'}>
            {isAr ? lead.nameEn : lead.nameAr}
          </p>
          <h2 id="lead-dish" className="mt-1 font-display text-3xl font-extrabold text-ink sm:text-5xl">
            {isAr ? lead.nameAr : lead.nameEn}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/90 sm:text-lg">
            {isAr && leadAr ? leadAr.description : lead.descriptionEn}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
            {isAr && leadAr ? leadAr.lore : lead.loreEn}
          </p>
          <p className="mt-5 border-s-2 border-sea ps-4 text-sm leading-relaxed text-ink/85">
            <span className="font-semibold text-ink">{isAr ? 'كيف يُؤكل: ' : 'How to eat it: '}</span>
            {isAr && leadAr ? leadAr.protocol : lead.eatingProtocolEn}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="dishes-h">
        <SectionHeading id="dishes-h" title={isAr ? 'ستة أطباق أخرى اطلبها بالاسم' : 'Six more to order by name'} />
        <ul className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {dishes.map((d) => {
            const ar = CUISINE_AR.dishes[d.id];
            return (
              <li key={d.id} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-card">
                {d.image ? (
                  <SightImage
                    image={d.image}
                    alt={isAr ? d.nameAr : d.nameEn}
                    sizes="(min-width:1024px) 33vw, 50vw"
                    className="aspect-[16/10]"
                  />
                ) : (
                  <div className="flex aspect-[16/10] items-center justify-center bg-card" aria-hidden>
                    <span className="font-arabic text-4xl font-bold text-sea" lang="ar" dir="rtl">
                      {d.nameAr}
                    </span>
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-extrabold text-ink">{isAr ? d.nameAr : d.nameEn}</h3>
                    <Heat level={d.spiciness} isAr={isAr} />
                  </div>
                  <p className="mt-1 text-xs font-medium text-muted">{isAr && ar ? ar.origin : d.originEn}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{isAr && ar ? ar.description : d.descriptionEn}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="bg-olive text-white" aria-labelledby="tea-h">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1fr_1.2fr] lg:px-8">
          <div>
            <h2 id="tea-h" className="font-display text-3xl font-extrabold text-white sm:text-5xl">
              {isAr ? CUISINE_AR.teaTitle : cuisine.tea.title}
            </h2>
          </div>
          <div>
            <p className="text-base leading-relaxed text-white/90 sm:text-lg">
              {isAr ? CUISINE_AR.teaBody : cuisine.tea.body}
            </p>
            <ol className="mt-7 grid grid-cols-3 gap-2.5 text-center sm:gap-3">
              {(isAr ? CUISINE_AR.teaSteps : ['Bold', 'Softer', 'Mint or nuts']).map((g, i) => (
                <li key={g} className="rounded-2xl bg-white/10 p-3.5 sm:p-4">
                  <span className="block font-display text-2xl font-extrabold tabular-nums sm:text-3xl">{i + 1}</span>
                  <span className="mt-1 block text-xs text-white/85">{g}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8" aria-labelledby="eat-h">
        <SectionHeading
          id="eat-h"
          title={isAr ? 'أربعة أنواع من الموائد' : 'Four kinds of table'}
          lede={
            isAr
              ? 'لا ندرج أسماء مطاعم محددة دون التأكد المستمر من عملها؛ غالباً ما يأخذك مرشدك المحلي إلى أطيب مائدة طازجة في كل مدينة.'
              : "We don't list individual restaurants until we've confirmed they're open. Your guide's own lunch spot is usually better than anything online."
          }
        />
        <ul className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:mt-10 sm:grid-cols-2">
          {whereToEat.map((w) => (
            <li key={w.label} className="bg-white p-5 sm:p-6">
              <p className="text-xs font-medium text-muted">{w.type}</p>
              <h3 className="mt-1 font-display text-xl font-extrabold text-ink sm:text-2xl">{w.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[15px]">{w.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="etiquette" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-6 sm:px-6 lg:px-8" aria-labelledby="etiquette-h">
        <SectionHeading id="etiquette-h" title={isAr ? 'ست عادات تفتح لك الأبواب' : 'Six customs that open doors'} />
        <ol className="mt-8 grid gap-x-8 gap-y-6 sm:mt-10 md:grid-cols-2 lg:grid-cols-3">
          {etiquette.map((e, i) => (
            <li key={e.title} className="border-t border-line pt-4">
              <span className="font-display text-lg font-extrabold tabular-nums text-sea">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-1.5 font-display text-xl font-bold text-ink">{e.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{e.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}

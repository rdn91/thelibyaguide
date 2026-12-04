'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useSite } from '@/components/layout/Providers';
import { TRAVEL_FAQS } from '@/lib/arContent';
import { cn } from '@/lib/utils';

export default function TravelFaq({ className }: { className?: string }) {
  const { lang } = useSite();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className={cn('mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8', className)} aria-labelledby="faq-h">
      <div className="max-w-2xl">
        <h2
          id="faq-h"
          className="font-display text-[1.75rem] font-extrabold leading-[1.08] tracking-[-0.028em] text-ink sm:text-4xl"
        >
          {lang === 'ar' ? 'أسئلة شائعة حول السفر إلى ليبيا' : 'Common questions about visiting Libya'}
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[15px]">
          {lang === 'ar'
            ? 'إجابات مباشرة حول الأمان، وهل تستحق ليبيا الزيارة، وكيفية استخراج التأشيرة الإلكترونية.'
            : 'Straight answers on safety, whether Libya is worth visiting, e-Visa sponsorship, and best seasons.'}
        </p>
      </div>

      <dl className="mt-8 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white shadow-card">
        {TRAVEL_FAQS.map((item, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={item.qEn}>
              <dt>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-start transition-colors hover:bg-card/40 sm:px-6 sm:py-5"
                >
                  <span className="font-display text-base font-extrabold leading-snug text-ink sm:text-lg">
                    {lang === 'ar' ? item.qAr : item.qEn}
                  </span>
                  <ChevronDown
                    className={cn('size-5 shrink-0 text-muted transition-transform duration-200', isOpen && 'rotate-180 text-sea')}
                    aria-hidden
                  />
                </button>
              </dt>
              {isOpen && (
                <dd className="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6 sm:pb-6 sm:text-[15px]">
                  {lang === 'ar' ? item.aAr : item.aEn}
                </dd>
              )}
            </div>
          );
        })}
      </dl>
    </section>
  );
}

'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ShieldAlert, Stamp } from 'lucide-react';
import { useSite } from '@/components/layout/Providers';
import { Select } from '@/components/ui/Input';
import { logistics } from '@/lib/utils';

/** Compact passport quick-check placed cleanly in the planning section below the hero. */
export default function QuickCheck() {
  const { t } = useSite();
  const id = useId();
  const [passportId, setPassportId] = useState('');
  const passport = logistics.passports.find((p) => p.id === passportId);
  const advisory = logistics.advisories.find((a) => a.id === passport?.advisory);

  return (
    <div className="rounded-2xl border border-line bg-white p-5 shadow-card sm:rounded-3xl sm:p-7">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
        <div className="max-w-md">
          <label htmlFor={id} className="block font-display text-xl font-extrabold text-ink sm:text-2xl">
            {t.quick.title}
          </label>
          <p className="mt-1 text-sm text-muted">{t.quick.sub}</p>
        </div>

        <div className="flex flex-1 flex-col gap-2.5 sm:flex-row lg:max-w-xl">
          <Select id={id} value={passportId} onChange={(e) => setPassportId(e.target.value)} className="h-12 flex-1">
            <option value="">{t.quick.placeholder}</option>
            {logistics.passports.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </Select>
          <Link
            href={passport ? `/logistics?passport=${passport.id}#checker` : '/logistics#checker'}
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-sea px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0c3354]"
          >
            {t.quick.cta} <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
          </Link>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {passport && (
          <motion.div
            key={passport.id}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
            aria-live="polite"
          >
            <dl className="mt-5 grid gap-4 border-t border-line pt-5 text-sm sm:grid-cols-2">
              <div className="flex gap-3">
                <Stamp className="mt-0.5 size-4 shrink-0 text-sea" aria-hidden />
                <div>
                  <dt className="font-semibold text-ink">{t.quick.visaPath}</dt>
                  <dd className="mt-0.5 text-muted">
                    {passport.blocked ? t.quick.visaBlocked : t.quick.visaSponsored}
                  </dd>
                </div>
              </div>
              <div className="flex gap-3">
                <ShieldAlert className="mt-0.5 size-4 shrink-0 text-closed" aria-hidden />
                <div>
                  <dt className="font-semibold text-ink">{t.quick.govSays}</dt>
                  <dd className="mt-0.5 text-muted">{advisory ? advisory.rating : t.quick.checkMinistry}</dd>
                </div>
              </div>
            </dl>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useDeferredValue, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';
import { useSite } from '@/components/layout/Providers';
import { SearchInput } from '@/components/ui/Input';
import SightCard from './SightCard';
import type { Access, Category, Region, Sight } from '@/lib/types';
import { ACCESS_LABELS, CATEGORY_LABELS, REGION_LABELS, cn } from '@/lib/utils';

type Filters = { region: Region | 'all'; category: Category | 'all'; access: Access | 'all' };

export function Chips<T extends string>({
  label,
  value,
  options,
  onChange,
  allLabel,
}: {
  label: string;
  value: T | 'all';
  options: { id: T; label: string; count: number }[];
  onChange: (v: T | 'all') => void;
  allLabel: string;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-xs font-semibold text-muted">{label}</legend>
      <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible">
        {[{ id: 'all' as const, label: allLabel, count: -1 }, ...options].map((o) => {
          const active = value === o.id;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(o.id as T | 'all')}
              disabled={o.count === 0}
              className={cn(
                'min-h-9 shrink-0 cursor-pointer rounded-full border px-3.5 text-sm font-medium transition-colors active:scale-[0.97]',
                active ? 'border-sea bg-sea text-white' : 'border-line bg-white text-ink hover:border-ink/40',
                o.count === 0 && 'cursor-not-allowed opacity-40',
              )}
            >
              {o.label}
              {o.count >= 0 && <span className={cn('ms-1.5 tabular-nums', active ? 'text-white/75' : 'text-muted')}>{o.count}</span>}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function DestinationFilterGrid({ sights }: { sights: Sight[] }) {
  const { t, lang } = useSite();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const pick = <T extends string>(key: keyof Filters, labels: Record<T, unknown>): T | 'all' => {
    const v = params.get(key);
    return v && Object.hasOwn(labels, v) ? (v as T) : 'all';
  };
  const filters: Filters = {
    region: pick('region', REGION_LABELS),
    category: pick('category', CATEGORY_LABELS),
    access: pick('access', ACCESS_LABELS),
  };

  const setFilter = (key: keyof Filters, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value === 'all') next.delete(key);
    else next.set(key, value);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const matches = (s: Sight, f: Filters, q: string) =>
    (f.region === 'all' || s.region === f.region) &&
    (f.category === 'all' || s.category === f.category) &&
    (f.access === 'all' || s.access === f.access) &&
    (!q || `${s.nameEn} ${s.nameAr} ${s.city} ${s.cityAr} ${s.era ?? ''}`.toLowerCase().includes(q));

  const q = deferredQuery.trim().toLowerCase();
  const results = useMemo(() => sights.filter((s) => matches(s, filters, q)), [sights, filters.region, filters.category, filters.access, q]); // eslint-disable-line react-hooks/exhaustive-deps

  const count = (key: keyof Filters, id: string) =>
    sights.filter((s) => matches(s, { ...filters, [key]: id } as Filters, q)).length;

  const activeFilterCount =
    (filters.region !== 'all' ? 1 : 0) + (filters.category !== 'all' ? 1 : 0) + (filters.access !== 'all' ? 1 : 0);
  const anyActive = activeFilterCount > 0 || !!q;

  return (
    <div>
      {/* Compact search + collapsible mobile filters so mobile visitors see destination cards immediately */}
      <div className="-mx-4 border-y border-line bg-ground/95 px-4 py-3.5 backdrop-blur-md sm:-mx-6 sm:px-6 lg:sticky lg:top-16 lg:z-30 lg:-mx-8 lg:border-t-0 lg:px-8 lg:py-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 lg:w-[22rem]">
            <SearchInput
              aria-label={t.filters.search}
              placeholder={t.filters.search}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1"
            />
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              aria-expanded={mobileFiltersOpen}
              className={cn(
                'inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-sm font-semibold transition-colors lg:hidden',
                mobileFiltersOpen || activeFilterCount > 0
                  ? 'border-sea bg-sea text-white'
                  : 'border-line-strong bg-white text-ink',
              )}
            >
              <SlidersHorizontal className="size-4" aria-hidden />
              <span>{t.filters.toggleFilters}</span>
              {activeFilterCount > 0 && (
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-white text-xs font-bold text-sea">
                  {activeFilterCount}
                </span>
              )}
              <ChevronDown
                className={cn('size-4 transition-transform', mobileFiltersOpen && 'rotate-180')}
                aria-hidden
              />
            </button>
          </div>

          <p className="text-sm text-muted lg:text-end" aria-live="polite">
            <span className="font-semibold tabular-nums text-ink">{results.length}</span> {t.filters.results}
            {anyActive && (
              <button
                type="button"
                className="ms-3 cursor-pointer font-semibold text-sea underline-offset-2 hover:underline"
                onClick={() => {
                  setQuery('');
                  router.replace(pathname, { scroll: false });
                }}
              >
                {t.filters.clear}
              </button>
            )}
          </p>
        </div>

        <div className={cn('mt-4 grid gap-4 lg:grid-cols-[1.4fr_1.6fr_1fr]', !mobileFiltersOpen && 'hidden lg:grid')}>
          <Chips
            label={t.filters.region}
            value={filters.region}
            allLabel={t.filters.all}
            onChange={(v) => setFilter('region', v)}
            options={(Object.keys(REGION_LABELS) as Region[]).map((id) => ({ id, label: REGION_LABELS[id][lang], count: count('region', id) }))}
          />
          <Chips
            label={t.filters.category}
            value={filters.category}
            allLabel={t.filters.all}
            onChange={(v) => setFilter('category', v)}
            options={(Object.keys(CATEGORY_LABELS) as Category[]).map((id) => ({ id, label: CATEGORY_LABELS[id][lang], count: count('category', id) }))}
          />
          <Chips
            label={t.filters.access}
            value={filters.access}
            allLabel={t.filters.all}
            onChange={(v) => setFilter('access', v)}
            options={(Object.keys(ACCESS_LABELS) as Access[]).map((id) => ({ id, label: ACCESS_LABELS[id][lang], count: count('access', id) }))}
          />
        </div>
      </div>

      {results.length === 0 ? (
        <p className="py-20 text-center text-muted">{t.filters.empty}</p>
      ) : (
        <motion.ul layout className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
          <AnimatePresence initial={false} mode="popLayout">
            {results.map((s, i) => (
              <motion.li
                key={s.slug}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <SightCard sight={s} preload={i < 2} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}

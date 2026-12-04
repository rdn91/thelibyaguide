'use client';

import Link from 'next/link';
import { ArrowRight, Compass, Languages, Mail, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useSite } from './Providers';
import { CONTACT_EMAIL } from '@/lib/i18n';
import { formatDate, logistics } from '@/lib/utils';

export default function Footer() {
  const { t, lang, setLang } = useSite();

  const columns = [
    {
      title: t.footer.colExplore,
      links: [
        { href: '/destinations', label: t.footer.links.allSights },
        { href: '/destinations?category=classical', label: t.footer.links.classical },
        { href: '/destinations?category=desert', label: t.footer.links.sahara },
        { href: '/destinations?category=mountains', label: t.footer.links.mountains },
        { href: '/destinations?category=coastal', label: t.footer.links.coastal },
      ],
    },
    {
      title: t.footer.colPlan,
      links: [
        { href: '/is-libya-safe', label: t.footer.links.safety },
        { href: '/logistics', label: t.footer.links.visa },
        { href: '/logistics#checker', label: t.footer.links.checker },
        { href: '/logistics#corridor', label: t.footer.links.corridor },
      ],
    },
    {
      title: t.footer.colCulture,
      links: [
        { href: '/taste-culture', label: t.footer.links.cuisine },
        { href: '/taste-culture#etiquette', label: t.footer.links.etiquette },
        { href: '/credits', label: t.footer.links.credits },
        { href: '/contact', label: t.footer.links.contact },
      ],
    },
  ];

  return (
    <footer className="mt-16 border-t border-inverse/10 bg-dark text-inverse sm:mt-24">
      {/* Top editorial contact strip */}
      <div className="border-b border-inverse/10 bg-[#111b25]">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 sm:px-6 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-extrabold leading-snug text-white sm:text-3xl">
              {t.footer.ctaTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-inverse/75">{t.footer.ctaBody}</p>
          </div>
          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-ink transition-colors hover:bg-ground"
            >
              {t.footer.ctaButton}
              <ArrowRight className="size-4 rtl:rotate-180" aria-hidden />
            </Link>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-inverse/25 bg-inverse/5 px-5 text-sm font-medium text-inverse transition-colors hover:border-white hover:bg-inverse/10"
            >
              <Mail className="size-4 text-inverse/80" aria-hidden />
              <span dir="ltr">{CONTACT_EMAIL}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main sitemap grid */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_repeat(3,1fr)] lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block" aria-label={t.brand}>
              <BrandLogo lang={lang} surface="dark" size="lg" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-inverse/75">{t.footer.mission}</p>

            <div className="mt-5 flex flex-wrap gap-2 text-xs text-inverse/75">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-inverse/15 bg-inverse/5 px-3 py-1.5">
                <Compass className="size-3.5 text-inverse/70" aria-hidden />
                5 UNESCO Sites
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-inverse/15 bg-inverse/5 px-3 py-1.5">
                <ShieldCheck className="size-3.5 text-inverse/70" aria-hidden />
                {t.footer.reviewLabel}: <bdi>{formatDate(logistics.lastEditorialReview)}</bdi>
              </span>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-bold text-white">{col.title}</h3>
              <ul className="mt-3.5 space-y-2">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="inline-block py-1 text-sm text-inverse/75 transition-colors hover:text-white hover:underline hover:underline-offset-4"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-inverse/15 pt-6 text-xs text-inverse/65 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>
              {t.footer.reviewLabel}: <bdi>{formatDate(logistics.lastEditorialReview)}</bdi>. {t.footer.statusNote}
            </p>
            <p>
              {t.footer.photosCredit}{' '}
              <Link href="/credits" className="text-inverse/85 underline underline-offset-2 hover:text-white">
                {t.footer.commons}
              </Link>
              . {t.footer.mapCredit}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="inline-flex min-h-10 cursor-pointer items-center justify-center gap-1.5 self-start rounded-full border border-inverse/25 bg-inverse/5 px-4 text-xs font-semibold text-inverse transition-colors hover:border-white hover:text-white sm:self-auto"
            lang={lang === 'en' ? 'ar' : 'en'}
          >
            <Languages className="size-3.5" aria-hidden />
            {t.lang}
          </button>
        </div>
      </div>
    </footer>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Languages, Mail, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useSite } from './Providers';
import { CONTACT_EMAIL } from '@/lib/i18n';
import { cn } from '@/lib/utils';

type NavKey = 'destinations' | 'reality' | 'logistics' | 'taste' | 'contact';

const LINKS: { key: NavKey; href: string }[] = [
  { key: 'destinations', href: '/destinations' },
  { key: 'reality', href: '/is-libya-safe' },
  { key: 'logistics', href: '/logistics' },
  { key: 'taste', href: '/taste-culture' },
  { key: 'contact', href: '/contact' },
];

export default function Header() {
  const { t, lang, setLang } = useSite();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    const wide = window.matchMedia('(min-width: 64rem)');
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', close);
    const trigger = menuButton.current;
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', close);
      trigger?.focus();
    };
  }, [open]);

  // Close drawer automatically whenever route changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  const toggleLang = () => setLang(lang === 'en' ? 'ar' : 'en');

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line/80 bg-ground/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex shrink-0 items-center focus-visible:outline-none"
            aria-label={t.brand}
          >
            <BrandLogo lang={lang} surface="light" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {LINKS.map((l) => {
              const active = pathname === l.href || pathname.startsWith(`${l.href}/`);
              return (
                <Link
                  key={l.key}
                  href={l.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-colors',
                    active ? 'font-semibold text-sea' : 'text-muted hover:bg-card/70 hover:text-ink',
                  )}
                >
                  {t.nav[l.key]}
                  {active && <span className="absolute inset-x-3.5 -bottom-[13px] h-0.5 rounded-full bg-sea" />}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-line-strong bg-white px-3 text-xs font-semibold text-ink shadow-xs transition-colors hover:border-sea hover:text-sea active:scale-[0.97] sm:px-3.5 sm:text-sm"
              lang={lang === 'en' ? 'ar' : 'en'}
              aria-label={lang === 'en' ? 'Switch website language to Arabic' : 'Switch website language to English'}
            >
              <Languages className="size-4 text-sea" aria-hidden />
              <span className={lang === 'en' ? 'font-arabic' : 'font-sans'}>{t.lang}</span>
            </button>

            <button
              ref={menuButton}
              type="button"
              className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-white text-ink shadow-xs transition-colors hover:border-ink hover:bg-card lg:hidden"
              aria-label={t.nav.openMenu}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen(true)}
            >
              <Menu className="size-5" aria-hidden />
            </button>
          </div>
        </div>
      </header>

      {/* Rendered outside <header> so backdrop-blur never traps position:fixed to 64px */}
      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-[100] lg:hidden">
            <motion.button
              type="button"
              aria-label={t.nav.closeMenu}
              className="fixed inset-0 bg-dark/60 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
            />
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile navigation"
              role="dialog"
              aria-modal="true"
              className="fixed inset-y-0 end-0 z-10 flex h-dvh w-[min(22rem,86vw)] flex-col overflow-y-auto bg-white px-5 pb-6 pt-4 shadow-2xl"
              initial={{ x: lang === 'ar' ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: lang === 'ar' ? '-100%' : '100%' }}
              transition={{ type: 'tween', ease: [0.22, 1, 0.36, 1], duration: 0.28 }}
            >
              <div className="flex items-center justify-between border-b border-line pb-4">
                <Link href="/" onClick={() => setOpen(false)} aria-label={t.brand}>
                  <BrandLogo lang={lang} surface="light" size="sm" />
                </Link>
                <button
                  type="button"
                  autoFocus
                  className="inline-flex size-10 cursor-pointer items-center justify-center rounded-full border border-line bg-ground text-ink hover:bg-card"
                  aria-label={t.nav.closeMenu}
                  onClick={() => setOpen(false)}
                >
                  <X className="size-5" aria-hidden />
                </button>
              </div>

              <ul className="mt-5 space-y-1.5">
                {LINKS.map((l) => {
                  const active = pathname === l.href || pathname.startsWith(`${l.href}/`);
                  return (
                    <li key={l.key}>
                      <Link
                        href={l.href}
                        onClick={() => setOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={cn(
                          'flex items-center justify-between rounded-xl px-4 py-3.5 text-lg font-bold transition-colors',
                          lang === 'ar' ? 'font-arabic' : 'font-display',
                          active ? 'bg-sea text-white' : 'text-ink hover:bg-card',
                        )}
                      >
                        <span>{t.nav[l.key]}</span>
                        <ArrowRight
                          className={cn('size-4 rtl:rotate-180', active ? 'text-white/90' : 'text-muted')}
                          aria-hidden
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-auto space-y-3 border-t border-line pt-5">
                <button
                  type="button"
                  onClick={() => {
                    toggleLang();
                    setOpen(false);
                  }}
                  className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-ink/20 bg-ground px-4 text-sm font-semibold text-ink transition-colors hover:border-sea hover:text-sea"
                  lang={lang === 'en' ? 'ar' : 'en'}
                >
                  <Languages className="size-4 text-sea" aria-hidden />
                  {t.lang}
                </button>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex min-h-10 items-center justify-center gap-2 text-xs font-medium text-muted hover:text-sea"
                >
                  <Mail className="size-3.5" aria-hidden />
                  <span dir="ltr">{CONTACT_EMAIL}</span>
                </a>
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

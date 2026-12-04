'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { Lang } from '@/lib/types';
import { getDict, type Dict } from '@/lib/i18n';

interface SiteContext {
  lang: Lang;
  t: Dict;
  setLang: (lang: Lang) => void;
}

const Ctx = createContext<SiteContext | null>(null);

function readLang(): Lang | null {
  try {
    const v = localStorage.getItem('tlg.lang');
    return v === 'en' || v === 'ar' ? v : null;
  } catch {
    return null;
  }
}

function writeLang(value: Lang) {
  try {
    localStorage.setItem('tlg.lang', value);
  } catch {
    // Storage unavailable (private mode); preference won't persist across reloads.
  }
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    // Restoring saved language after hydration keeps SSR and initial client markup identical.
    const saved = readLang();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved) setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    writeLang(l);
  }, []);

  const value = useMemo(() => ({ lang, t: getDict(lang), setLang }), [lang, setLang]);

  return (
    <Ctx.Provider value={value}>
      {/* "user": framer-motion drops transform and layout animations when the OS asks for reduced motion. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </Ctx.Provider>
  );
}

export function useSite(): SiteContext {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useSite must be used inside <Providers>');
  return ctx;
}

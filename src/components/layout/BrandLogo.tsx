'use client';

import { cn } from '@/lib/utils';

export function BrandLogo({
  lang,
  surface = 'light',
  size = 'md',
}: {
  lang: 'en' | 'ar';
  surface?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}) {
  const isDark = surface === 'dark';

  if (lang === 'ar') {
    return (
      <span
        className={cn(
          'inline-block font-arabic font-extrabold leading-none tracking-normal',
          size === 'lg' ? 'text-2xl sm:text-[26px]' : size === 'sm' ? 'text-base' : 'text-lg sm:text-xl',
          isDark ? 'text-white' : 'text-ink',
        )}
      >
        دليل ليبيا
      </span>
    );
  }

  return (
    <span
      className={cn(
        'inline-block font-display font-black leading-none tracking-[-0.025em]',
        size === 'lg' ? 'text-2xl sm:text-[26px]' : size === 'sm' ? 'text-lg' : 'text-xl sm:text-[22px]',
        isDark ? 'text-white' : 'text-ink',
      )}
    >
      The Libya Guide
    </span>
  );
}

'use client';

import { Plane, Route, Stamp, Waypoints } from 'lucide-react';
import { useSite } from '@/components/layout/Providers';
import { Badge, type Tone } from '@/components/ui/Badge';
import { STATUS_BOARD_AR } from '@/lib/arContent';
import type { StatusItem, StatusLevel } from '@/lib/types';
import { cn, formatDate } from '@/lib/utils';

const STATUS: Record<StatusLevel, { en: string; ar: string; tone: Tone }> = {
  operating: { en: 'Operating', ar: 'يعمل', tone: 'open' },
  check: { en: 'Check before travel', ar: 'تحقق قبل السفر', tone: 'permit' },
  closed: { en: 'Closed', ar: 'مغلق', tone: 'closed' },
};

const ICONS = { airport: Plane, border: Waypoints, road: Route, visa: Stamp };

export default function StatusBoard({ items, dark = false }: { items: StatusItem[]; dark?: boolean }) {
  const { lang } = useSite();

  return (
    <div>
      <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          const Icon = ICONS[item.kind];
          const s = STATUS[item.status];
          const ar = STATUS_BOARD_AR[item.id];
          return (
            <li key={item.id} className={cn('flex flex-col gap-3 p-5', dark ? 'bg-dark text-inverse' : 'bg-white')}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      'inline-flex size-9 shrink-0 items-center justify-center rounded-full',
                      dark ? 'bg-inverse/10' : 'bg-card',
                    )}
                  >
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <div>
                    <p className="text-sm font-semibold leading-tight">{lang === 'ar' && ar ? ar.name : item.name}</p>
                    <p className={cn('font-mono text-[11px] tracking-wider', dark ? 'text-inverse/60' : 'text-muted')} dir="ltr">
                      {item.code}
                    </p>
                  </div>
                </div>
                <Badge tone={s.tone} dot>
                  {lang === 'ar' ? s.ar : s.en}
                </Badge>
              </div>
              <p className={cn('text-sm leading-relaxed', dark ? 'text-inverse/75' : 'text-muted')}>
                {lang === 'ar' && ar ? ar.note : item.note}
              </p>
              <p className={cn('mt-auto text-[11px]', dark ? 'text-inverse/55' : 'text-muted')}>
                {item.lastVerified
                  ? lang === 'ar'
                    ? `تمت المراجعة في ${formatDate(item.lastVerified)}`
                    : `Verified ${formatDate(item.lastVerified)}`
                  : lang === 'ar'
                    ? 'بانتظار مراجعة المحررين'
                    : 'Awaiting editor verification'}
              </p>
            </li>
          );
        })}
      </ul>
      <p className={cn('mt-3 text-xs', dark ? 'text-inverse/60' : 'text-muted')}>
        {lang === 'ar'
          ? 'حالات يحددها المحررون وليست بثاً حياً. تأكد من وضع كل معبر ومطار مع منظم رحلاتك قبل السفر بـ 48 ساعة.'
          : 'Editor-set statuses, not a live data feed. Confirm every entry point with your operator 48 hours before travel.'}
      </p>
    </div>
  );
}

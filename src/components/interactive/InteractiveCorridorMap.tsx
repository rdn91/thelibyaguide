'use client';

import { useEffect, useRef, useState } from 'react';
import type { LayerGroup, Map as LeafletMap } from 'leaflet';
import { RotateCcw } from 'lucide-react';
import { useSite } from '@/components/layout/Providers';
import type { CorridorRoute, Sight } from '@/lib/types';
import { cn } from '@/lib/utils';

type Layer = 'A' | 'B' | 'air' | 'sights';

const STYLE: Record<CorridorRoute['tier'], { color: string; weight: number; dashArray?: string }> = {
  A: { color: '#2d6a4f', weight: 5 },
  B: { color: '#d97706', weight: 4, dashArray: '10 8' },
  air: { color: '#104068', weight: 2.5, dashArray: '3 8' },
};

const INITIAL_CENTER: [number, number] = [28.6, 16.2];
const INITIAL_ZOOM = 5;

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

export default function InteractiveCorridorMap({
  routes,
  sights,
  className,
}: {
  routes: CorridorRoute[];
  sights: Sight[];
  className?: string;
}) {
  const { t, lang } = useSite();
  const el = useRef<HTMLDivElement>(null);
  const layers = useRef<Partial<Record<Layer, LayerGroup>>>({});
  const map = useRef<LeafletMap | null>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState<Record<Layer, boolean>>({ A: true, B: true, air: true, sights: true });

  const legend: { key: Layer; label: string; swatch: string }[] = [
    { key: 'A', label: t.map.corridorA, swatch: 'bg-open' },
    { key: 'B', label: t.map.corridorB, swatch: 'bg-permit' },
    { key: 'air', label: t.map.air, swatch: 'bg-sea' },
    { key: 'sights', label: t.map.sights, swatch: 'bg-ochre' },
  ];

  useEffect(() => {
    let cancelled = false;
    let observer: ResizeObserver | null = null;
    let timer: ReturnType<typeof setTimeout> | null = null;

    (async () => {
      const mod = await import('leaflet');
      const L = mod.default ?? mod;
      if (cancelled || !el.current || map.current) return;

      const m = L.map(el.current, {
        center: INITIAL_CENTER,
        zoom: INITIAL_ZOOM,
        minZoom: 4,
        maxZoom: 12,
        scrollWheelZoom: false,
        attributionControl: true,
      });

      const esriStreet = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: 'Tiles &copy; Esri &mdash; Source: Esri, HERE, Garmin, USGS, Intermap, INCREMENT P, NRCAN',
          maxZoom: 18,
        },
      );
      esriStreet.addTo(m);

      // Fallback to Esri World Topo if World Street Map is unreachable.
      let switchedFallback = false;
      esriStreet.on('tileerror', () => {
        if (switchedFallback || cancelled || !map.current) return;
        switchedFallback = true;
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
          attribution: 'Tiles &copy; Esri',
          maxZoom: 18,
        }).addTo(m);
      });

      for (const tier of ['A', 'B', 'air'] as const) {
        const g = L.layerGroup();
        routes
          .filter((r) => r.tier === tier)
          .forEach((r) =>
            L.polyline(r.points, { ...STYLE[tier], opacity: 0.92, lineCap: 'round' })
              .bindTooltip(r.label, { sticky: true })
              .addTo(g),
          );
        g.addTo(m);
        layers.current[tier] = g;
      }

      const sg = L.layerGroup();
      sights.forEach((s) => {
        const displayName = lang === 'ar' ? s.nameAr : s.nameEn;
        const displayCity = lang === 'ar' ? s.cityAr : s.city;
        L.circleMarker([s.coordinates.lat, s.coordinates.lng], {
          radius: 7,
          color: '#ffffff',
          weight: 2,
          fillColor: s.access === 'expedition' ? '#d97706' : '#c58940',
          fillOpacity: 1,
        })
          .bindPopup(
            `<div style="min-width:170px">` +
              `<p style="font-weight:700;margin:0 0 3px;font-size:13px;color:#111820">${escapeHtml(displayName)}</p>` +
              `<p style="margin:0 0 8px;color:#636b74;font-size:12px">${escapeHtml(displayCity)} · ${
                s.access === 'expedition' ? 'Escorted expedition' : 'Day trip from a city'
              }</p>` +
              `<a href="/destinations/${encodeURIComponent(s.slug)}" style="display:inline-block;color:#104068;font-weight:700;font-size:12px;text-decoration:underline">${escapeHtml(t.map.openGuide)}</a>` +
              `</div>`,
          )
          .addTo(sg);
      });
      sg.addTo(m);
      layers.current.sights = sg;
      map.current = m;
      setReady(true);

      // Ensure tiles and viewport size calculate cleanly after CSS layout settles.
      timer = setTimeout(() => {
        m.invalidateSize();
      }, 150);

      if (typeof ResizeObserver !== 'undefined' && el.current) {
        observer = new ResizeObserver(() => {
          m.invalidateSize();
        });
        observer.observe(el.current);
      }
    })();

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
      observer?.disconnect();
      map.current?.remove();
      map.current = null;
      layers.current = {};
      setReady(false);
    };
  }, [routes, sights, lang, t.map.openGuide]);

  const toggle = (k: Layer) => {
    setVisible((v) => {
      const next = { ...v, [k]: !v[k] };
      const g = layers.current[k];
      if (g && map.current) {
        if (next[k]) g.addTo(map.current);
        else g.remove();
      }
      return next;
    });
  };

  const resetView = () => {
    map.current?.setView(INITIAL_CENTER, INITIAL_ZOOM, { animate: true });
  };

  return (
    <div className={cn('overflow-hidden rounded-2xl border border-line bg-card shadow-card', className)}>
      <div className="relative">
        <div
          ref={el}
          dir="ltr"
          className="h-[360px] w-full sm:h-[460px] lg:h-[520px]"
          role="region"
          aria-label="Map of Libya showing escorted tourist corridors and the 30 sights"
        />
        {!ready && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-card/85 text-sm font-medium text-muted">
            {t.map.loading}
          </div>
        )}
        {ready && (
          <button
            type="button"
            onClick={resetView}
            className="absolute end-3 top-3 z-[400] inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-line bg-white/95 px-3 text-xs font-semibold text-ink shadow-sm backdrop-blur transition-colors hover:border-sea hover:text-sea"
          >
            <RotateCcw className="size-3.5" aria-hidden />
            {t.map.resetView}
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-line bg-white p-3 sm:p-4" role="group" aria-label="Map layers">
        {legend.map((l) => (
          <button
            key={l.key}
            type="button"
            aria-pressed={visible[l.key]}
            onClick={() => toggle(l.key)}
            className={cn(
              'inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors active:scale-[0.97]',
              visible[l.key] ? 'border-ink/20 bg-ground text-ink' : 'border-line bg-white text-muted line-through opacity-65',
            )}
          >
            <span className={cn('size-2.5 rounded-full', l.swatch)} aria-hidden />
            {l.label}
          </button>
        ))}
        <p className="ms-auto self-center text-[11px] text-muted">{t.map.disclaimer}</p>
      </div>
    </div>
  );
}

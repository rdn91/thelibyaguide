import type { Metadata } from 'next';
import Link from 'next/link';
import { Activity, ArrowUpRight, BarChart3, CheckCircle2, Globe, Search, ShieldCheck, Zap } from 'lucide-react';
import { SectionHeading } from '@/components/ui/Card';
import { formatDate, logistics, sights } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Owner Analytics & SEO Health',
  description: 'Private site health, SEO checklist, and Vercel Analytics dashboard hub for The Libya Guide.',
  robots: { index: false, follow: false },
};

const EXTERNAL_TOOLS = [
  {
    name: 'Vercel Web Analytics & Speed Insights',
    desc: 'Live pageviews, unique visitors, referrers, countries, devices, and Core Web Vitals (free on Vercel Hobby tier).',
    href: 'https://vercel.com/dashboard',
    cta: 'Open Vercel Dashboard',
    icon: BarChart3,
  },
  {
    name: 'Google Search Console',
    desc: 'See exact Google search queries ("is Libya safe", "should I travel to Libya"), clicks, impressions, and submit sitemap.xml.',
    href: 'https://search.google.com/search-console',
    cta: 'Open Search Console',
    icon: Search,
  },
  {
    name: 'Bing Webmaster Tools',
    desc: 'Submit your sitemap for Bing, DuckDuckGo, Yahoo, and AI search engines (ChatGPT / Copilot web search).',
    href: 'https://www.bing.com/webmasters',
    cta: 'Open Bing Webmasters',
    icon: Globe,
  },
  {
    name: 'Google Rich Results & PageSpeed Test',
    desc: 'Validate your FAQPage, TouristAttraction, and ItemList structured data plus mobile LCP/CLS scores.',
    href: 'https://search.google.com/test/rich-results',
    cta: 'Test Rich Results',
    icon: Zap,
  },
];

export default function AnalyticsPage() {
  const totalPhotos = sights.reduce((sum, s) => sum + (s.image ? 1 : 0) + (s.gallery?.length ?? 0), 0);
  const unescoCount = sights.filter((s) => s.unesco).length;

  const stats = [
    { label: 'Custom destination pages', value: `${sights.length}` },
    { label: 'Verified destination photos', value: `${totalPhotos}` },
    { label: 'UNESCO World Heritage sites', value: `${unescoCount}` },
    { label: 'Last editorial review', value: formatDate(logistics.lastEditorialReview) },
  ];

  const checks = [
    { label: '@vercel/analytics installed & mounted in RootLayout', detail: 'Active automatically once enabled in Vercel Dashboard → Analytics tab.' },
    { label: '@vercel/speed-insights installed & mounted in RootLayout', detail: 'Tracks real-user LCP, INP, and CLS Core Web Vitals on Vercel.' },
    { label: 'XML Sitemap (/sitemap.xml) & Robots (/robots.txt)', detail: 'Auto-generated with priorities for all 30 destination pages and core hubs.' },
    { label: 'Structured Data (JSON-LD) active across site', detail: 'Organization, WebSite, FAQPage, ItemList, Article, BreadcrumbList, and 30× TouristAttraction.' },
    { label: 'Dynamic OpenGraph & Twitter Cards + Libyan Flag Icons', detail: 'icon.svg, apple-icon, manifest.webmanifest, opengraph-image, and twitter-image live.' },
    { label: 'Full Bilingual EN / AR (RTL) coverage', detail: 'Every public page switches cleanly between English and Arabic.' },
    { label: 'Security & Crawl Headers configured in next.config.ts', detail: 'X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy.' },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SectionHeading
          as="h1"
          title="Analytics & SEO Hub"
          lede="Unlisted owner dashboard (blocked from search engines via noindex). Your live traffic lives inside Vercel Web Analytics once deployed."
        />
        <span className="inline-flex items-center gap-2 rounded-full border border-open/30 bg-open-soft px-3.5 py-1.5 text-xs font-bold text-open">
          <Activity className="size-3.5" aria-hidden />
          Vercel Analytics + Speed Insights Wired
        </span>
      </div>

      {/* Site inventory metrics */}
      <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-line bg-white p-5 shadow-card">
            <dt className="text-xs font-medium text-muted">{s.label}</dt>
            <dd className="mt-1.5 font-display text-2xl font-extrabold text-ink sm:text-3xl">{s.value}</dd>
          </div>
        ))}
      </dl>

      {/* External analytics & search consoles */}
      <section className="mt-10" aria-labelledby="dashboards-h">
        <h2 id="dashboards-h" className="font-display text-2xl font-extrabold text-ink">
          Your Live Traffic &amp; Search Dashboards
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Because this site is statically deployed on Vercel Free (Hobby) tier, Vercel collects zero-cookie visitor
          metrics automatically at the edge — view them directly in your Vercel &amp; Google dashboards below.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {EXTERNAL_TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <a
                key={tool.name}
                href={tool.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-2xl border border-line bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-sea hover:shadow-lift sm:p-6"
              >
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-sea-soft text-sea">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-xl font-extrabold text-ink group-hover:text-sea">
                  {tool.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{tool.desc}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-sea">
                  {tool.cta} <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </a>
            );
          })}
        </div>
      </section>

      {/* Pre-launch Technical SEO Verification Checklist */}
      <section className="mt-12 rounded-2xl border border-line bg-white p-5 shadow-card sm:rounded-3xl sm:p-8" aria-labelledby="seo-checks-h">
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="size-5 text-open" aria-hidden />
          <h2 id="seo-checks-h" className="font-display text-2xl font-extrabold text-ink">
            Built-in SEO &amp; Analytics Status
          </h2>
        </div>
        <ul className="mt-5 divide-y divide-line">
          {checks.map((c) => (
            <li key={c.label} className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-open" aria-hidden />
              <div>
                <p className="text-sm font-bold text-ink">{c.label}</p>
                <p className="mt-0.5 text-xs text-muted">{c.detail}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5 text-xs font-semibold">
          <Link href="/sitemap.xml" className="rounded-full border border-line bg-ground px-3.5 py-2 text-ink hover:border-sea hover:text-sea">
            Inspect /sitemap.xml
          </Link>
          <Link href="/robots.txt" className="rounded-full border border-line bg-ground px-3.5 py-2 text-ink hover:border-sea hover:text-sea">
            Inspect /robots.txt
          </Link>
          <Link href="/manifest.webmanifest" className="rounded-full border border-line bg-ground px-3.5 py-2 text-ink hover:border-sea hover:text-sea">
            Inspect /manifest.webmanifest
          </Link>
          <Link href="/opengraph-image" className="rounded-full border border-line bg-ground px-3.5 py-2 text-ink hover:border-sea hover:text-sea">
            Preview /opengraph-image
          </Link>
        </div>
      </section>

      {/* Quick reminder */}
      <div className="mt-8 rounded-2xl bg-card/70 p-5 text-sm leading-relaxed text-muted">
        <strong className="text-ink">Next manual steps:</strong> See{' '}
        <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-ink">LAUNCH_AND_SEO_GUIDE.md</code> in
        your repository root for the exact step-by-step instructions to deploy on Vercel, connect your custom domain,
        flip on Vercel Analytics, and verify Google Search Console.
      </div>
    </div>
  );
}

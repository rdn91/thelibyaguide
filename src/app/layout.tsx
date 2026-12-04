import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Sans_Arabic, Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';
import Providers from '@/components/layout/Providers';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { JsonLd } from '@/components/seo/JsonLd';
import { CONTACT_EMAIL } from '@/lib/i18n';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plex-arabic',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://thelibyaguide.com'),
  title: {
    default: 'The Libya Guide — Should You Visit Libya? 30 Sites, Safety & e-Visa',
    template: '%s · The Libya Guide',
  },
  description:
    'Should you travel to Libya? Is Libya safe and worth visiting? Explore 30 custom destination guides (Leptis Magna, Sabratha, Cyrene, Tadrart Acacus, Ghadames), 145 photos, e-Visa logistics, and honest travel advisory context.',
  keywords: [
    'Libya',
    'Libya travel guide',
    'should I travel to Libya',
    'is Libya safe',
    'is Libya safe to visit',
    'is Libya nice',
    'visit Libya',
    'Libya tourism',
    'things to do in Libya',
    'Leptis Magna',
    'Sabratha',
    'Cyrene Libya',
    'Tadrart Acacus',
    'Ghadames',
    'Libya tourist e-Visa',
    'UNESCO sites in Libya',
    'دليل ليبيا',
    'السياحة في ليبيا',
  ],
  authors: [{ name: 'The Libya Guide Editorial Desk', url: 'https://thelibyaguide.com/contact' }],
  creator: 'The Libya Guide',
  publisher: 'The Libya Guide',
  category: 'travel',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['ar_LY'],
    siteName: 'The Libya Guide',
    title: 'The Libya Guide — Ancient Libya, up close',
    description:
      'Should you travel to Libya? 30 custom destination guides, 145 verified photos, honest safety analysis, and tourist e-Visa logistics.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Libya Guide — Ancient Libya, up close',
    description:
      'Leptis Magna, Cyrene, Sabratha & the Sahara — 30 destination guides, honest safety analysis, and e-Visa logistics.',
  },
};

const SITE_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://thelibyaguide.com/#org',
      name: 'The Libya Guide',
      alternateName: 'دليل ليبيا',
      url: 'https://thelibyaguide.com',
      logo: 'https://thelibyaguide.com/icon.svg',
      email: `mailto:${CONTACT_EMAIL}`,
      description: "An independent editorial tourist & heritage guide to Libya. It doesn't sell tours.",
    },
    {
      '@type': 'WebSite',
      '@id': 'https://thelibyaguide.com/#website',
      name: 'The Libya Guide',
      alternateName: 'دليل ليبيا',
      url: 'https://thelibyaguide.com',
      inLanguage: ['en', 'ar'],
      publisher: { '@id': 'https://thelibyaguide.com/#org' },
    },
  ],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#104068',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${playfair.variable} ${jakarta.variable} ${plexArabic.variable}`}>
      <body className="flex min-h-dvh flex-col overflow-x-clip">
        <JsonLd data={SITE_JSON_LD} />
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-sea focus:px-4 focus:py-2 focus:text-inverse"
          >
            Skip to content
          </a>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
        {process.env.VERCEL && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}

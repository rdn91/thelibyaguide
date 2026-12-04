# The Libya Guide · دليل ليبيا

An open-source, independent bilingual (**English / العربية**) tourist and heritage guide to Libya — built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4.

> **Editorial independence:** The Libya Guide does not sell tours, take operator commissions, or hide travel risks. Western government advisories are quoted with dates and linked directly to their official pages alongside transparent ground context.

---

## What's Inside

- **30 Custom Destination Pages (`/destinations/[slug]`)** — Covering Libya's 5 UNESCO World Heritage Sites (Leptis Magna, Sabratha, Cyrene, Ghadames, Tadrart Acacus) plus 25 classical, Saharan, mountain, and coastal landmarks across Tripolitania, Cyrenaica, Fezzan, and the Nafusa Mountains.
- **145 Verified Open-Licence Photographs** — Multi-photo galleries with a fullscreen lightbox on every destination page, plus 7 Libyan culinary photographs, all credited to their Wikimedia Commons photographers in `/credits`.
- **Wikipedia References** — Curated excerpts and verified direct links to Wikipedia articles for historical context on all 30 destinations.
- **Full Bilingual Support (English & Arabic RTL)** — Instant one-tap switching between English (`LTR`) and Arabic (`RTL`) across navigation, homepage, destination guides, Reality Index, visa checker, interactive map, cuisine, contact, and footer.
- **The Reality Index (`/is-libya-safe`)** — US State Department, UK FCDO, and Global Affairs Canada advisories placed side-by-side with how licensed escorted corridors operate and what travellers can verify independently.
- **Visa & Logistics (`/logistics`)** — Operator-sponsored e-Visa (`evisa.gov.ly`) walkthrough, interactive 4-step **"Can I Visit?"** readiness checker, airport/border status board, and an interactive **Leaflet** Guided Corridor Map (Esri basemaps, keyless).
- **Taste & Culture (`/taste-culture`)** — Seven signature Libyan dishes (`bazeen`, `couscous`, `mbakbka`, `sharba libiya`, `asida`, `brik`, `ghoriba`), the three-glass tea ritual, and visitor etiquette.
- **Production SEO & Vercel Analytics Ready** — Static Site Generation (47 prerendered routes), dynamic `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, Libyan flag `icon.svg` & `apple-icon`, dynamic OpenGraph/Twitter preview cards, structured JSON-LD (`Organization`, `WebSite`, `FAQPage`, `ItemList`, `Article`, `BreadcrumbList`, 30× `TouristAttraction`), and `@vercel/analytics` + `@vercel/speed-insights`.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack, Static Site Generation) |
| UI & Styling | React 19, TypeScript 5, Tailwind CSS v4, Framer Motion, Lucide Icons |
| Interactive Map | [Leaflet](https://leafletjs.com) + keyless Esri World Street / Topo basemaps |
| Content Layer | Static version-controlled JSON & TypeScript data in `src/data/` (zero database required) |
| Analytics & Hosting | `@vercel/analytics`, `@vercel/speed-insights` (Vercel Free Hobby Tier ready) |

---

## Quick Start (Local Development)

Requires **Node.js 20+**.

```bash
git clone https://github.com/rdn91/thelibyaguide.git
cd thelibyaguide
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

```bash
npm run dev    # Start local Next.js dev server
npm run lint   # Run ESLint across the codebase
npm run build  # Type-check & prerender all static production pages
npm run start  # Serve the production build locally
```

---

## Project Structure

```text
├── public/images/
│   ├── sights/              # Cover photos & multi-photo galleries (145 images)
│   └── cuisine/             # Libyan dish photographs (7 images)
├── src/
│   ├── app/                 # Next.js App Router pages, SEO metadata, icons, OG, sitemap
│   │   ├── destinations/    # Filterable index & 30 SSG custom destination pages
│   │   ├── is-libya-safe/   # Reality Index & travel advisory analysis
│   │   ├── logistics/       # e-Visa steps, readiness checker, corridor map, status board
│   │   ├── taste-culture/   # Libyan cuisine, tea ritual & etiquette
│   │   ├── contact/         # Editorial desk, travel info & visitor help
│   │   ├── credits/         # Complete Wikimedia Commons photographer attribution table
│   │   └── analytics/       # Unlisted (noindex) owner SEO & Vercel Analytics hub
│   ├── components/
│   │   ├── interactive/     # HeroSlider, SightGallery, CorridorMap, CanIVisitChecker, TravelFaq
│   │   ├── layout/          # Header, Footer, BrandLogo, Providers (EN/AR context)
│   │   ├── pages/           # Bilingual client views for each route
│   │   ├── seo/             # JSON-LD structured data helper
│   │   └── ui/              # Shared Button, Badge, Card, Input, Modal, SightImage
│   ├── data/
│   │   ├── sights.json          # 30 destinations, coordinates, highlights, galleries, Wikipedia refs
│   │   ├── profilesWest.ts      # Bespoke stories, stats, itineraries & tips (Tripolitania & Nafusa)
│   │   ├── profilesEastSouth.ts # Bespoke stories, stats, itineraries & tips (Cyrenaica & Fezzan)
│   │   ├── logistics.json       # Travel advisories, status board, corridors, visa steps
│   │   └── cuisine.json         # Dishes, tea ritual, dining types, etiquette
│   └── lib/
│       ├── i18n.ts          # Core UI EN/AR translations
│       ├── arContent.ts     # Full Arabic translations for data sections & FAQs
│       ├── types.ts         # TypeScript interfaces
│       └── utils.ts         # Helpers & typed data exports
├── LAUNCH_AND_SEO_GUIDE.md  # Step-by-step deployment, Vercel Analytics & Google Search Console guide
├── CONTRIBUTING.md          # How to contribute facts, photos, Arabic reviews, or code
└── LICENSE                  # MIT License (code)
```

---

## Contributing

Contributions are warmly welcomed — whether you are a developer, historian, Arabic editor, photographer, or recent visitor with factual updates.

See **[CONTRIBUTING.md](CONTRIBUTING.md)** for full guidelines on:
- Reporting outdated airport, border, museum, or advisory facts
- Submitting openly licensed original photography of Libya (especially rarer sites like Villa Silin, Wadi Kaam, and Farwa Island)
- Improving Arabic copy & dialectal accuracy
- Opening clean code & UI pull requests

You can also reach the editorial desk directly at **radwandoufan@gmail.com** or via `/contact`.

---

## Deployment & SEO

See **[LAUNCH_AND_SEO_GUIDE.md](LAUNCH_AND_SEO_GUIDE.md)** for step-by-step instructions to deploy on Vercel's free Hobby tier, connect a custom domain, enable Vercel Web Analytics & Speed Insights, and submit your sitemap to Google Search Console and Bing Webmaster Tools.

---

## Licensing & Attribution

- **Source Code:** Licensed under the **[MIT License](LICENSE)**.
- **Photography & Media:** Photographs in `public/images/` are sourced from Wikimedia Commons under their respective open licences (`CC BY`, `CC BY-SA`, `CC0`, or Public Domain) and remain the copyright of their original photographers. Every photograph's author, licence, and source URL is credited in `src/data/sights.json`, `src/data/cuisine.json`, and on `/credits`.
- **Wikipedia Excerpts:** Historical summaries adapted from Wikipedia are licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) and link back to their original articles.
- **Map Basemaps:** Interactive map tiles © Esri & contributors.

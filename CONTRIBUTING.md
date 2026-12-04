# Contributing to The Libya Guide

Thank you for helping make **The Libya Guide (دليل ليبيا)** the most accurate, honest, and useful open-source travel and heritage resource on Libya!

Because this project is an **independent editorial guide** (not a tour agency), accuracy, neutral sourcing, and open licensing matter above everything else.

---

## Ways You Can Contribute

### 1. Factual Updates & Corrections (No Coding Required)
Things on the ground change — airport schedules, border crossings, museum reopenings, and government advisories.
- Open a **Fact Correction** issue using the GitHub issue template, **or**
- Email the editorial desk directly at **radwandoufan@gmail.com**.
- Please include a **primary source link** (official government advisory, airport notice, UNESCO update, or verifiable date).

### 2. Original Photography (Open Licences Only)
We especially welcome original, high-resolution photographs of Libyan heritage sites and landscapes (for example: **Villa Silin**, **Wadi Kaam**, **Farwa Island**, **Al-Atrun**, and museum galleries).
- **Important:** Only submit photographs **you took yourself** (released under `CC BY 4.0` or `CC BY-SA 4.0`) or images already verified on **Wikimedia Commons** under an open licence (`CC BY`, `CC BY-SA`, `CC0`, `Public Domain`). Never submit copyrighted images scraped from Instagram, news outlets, or stock agencies.
- Every photo added to `src/data/sights.json` or `src/data/cuisine.json` **must** include:
  - `author` (photographer name or Commons handle)
  - `license` & `licenseUrl`
  - `sourceUrl` (Wikimedia Commons URL or attribution link)
  - `caption` (accurate description of what is shown)

### 3. Arabic Copy & Cultural Accuracy
We maintain full bilingual parity between English and Arabic:
- UI labels live in `src/lib/i18n.ts`
- Long-form Arabic editorial translations & FAQs live in `src/lib/arContent.ts`
- Destination names, summaries, and highlights live in `src/data/sights.json`
- Native Arabic speakers reviewing phrasing, Libyan place-name spelling, and RTL typography are hugely appreciated.

### 4. Verified Post-2023 Traveller Reports
If you have visited Libya since 2023 and want to help future travellers with an honest, non-promotional account (dates, route, what went smoothly, what was difficult), reach out via **radwandoufan@gmail.com** or open an issue. We publish accounts only after confirming dates and route details.

### 5. Code, Accessibility & Performance Improvements
1. **Fork** the repository and create a branch from `main`:
   ```bash
   git checkout -b fix/your-change-name
   ```
2. **Install & run locally**:
   ```bash
   npm install
   npm run dev
   ```
3. **Verify before opening a PR** — all checks must pass with zero errors:
   ```bash
   npm run lint
   npm run build
   ```
4. **Test both Desktop & Mobile + Both Languages (`English` & `العربية`)** to make sure nothing overflows horizontally or breaks in RTL layout.
5. **Open a Pull Request** against `main` describing what changed, why, and screenshots for any visual updates.

---

## Editorial Rules to Keep in Mind

- **No commercial promotion:** We do not rank, endorse, or insert affiliate links for specific tour operators or hotels.
- **No downplaying risks:** Always quote Western travel advisories faithfully alongside factual context — never claim travel risk is zero.
- **Respect heritage preservation:** Never encourage climbing ruins, touching carved marble/rock art, or entering restricted/closed zones.

---

## Questions?

Open a GitHub Discussion/Issue or email **radwandoufan@gmail.com**.

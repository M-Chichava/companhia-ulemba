# Decisions and Blockers

## Decisions

**D-01 — English URLs.** The brief listed Portuguese routes, but the client instructed that all
routes be in English. The Portuguese paths redirect (client-side in `src/routes/paths.ts`, and 301
in `public/.htaccess`).

**D-02 — Focus is construction materials supply, not construction/civil engineering.** Client
correction during implementation. The former "Construction" page is now "Construction Materials"
(`/construction-materials`); services became material categories, supply services and an ordering
process. Business sectors (services, trading, logistics) come from the company profile.

**D-03 — Draft content model.** Proposed copy (material categories, mission, values, process…)
carries `status: 'draft'`. Drafts render only in development or in a build with
`VITE_SHOW_DRAFTS=true` (for client review). The visible "por confirmar" badge was removed at the client's request, so drafts look identical to published content in development.
Production builds hide them, satisfying "do not invent company information".

**D-04 — Language in app state, not in the URL.** PT-MZ is the default; the choice is stored in
`localStorage`. Trade-off: search engines index the Portuguese version only. If EN indexing becomes
important, move to `/en/...` prefixed routes with `hreflang`.

**D-05 — TypeScript pinned to ~6.0.** `typescript-eslint` does not support TypeScript 7 yet
(peer range `<6.1`). Revisit when it does.

**D-06 — Metadata via React 19.** `<title>`, `<meta>` and `<link rel=canonical>` are rendered in
page components; React 19 hoists them into `<head>`. No helmet library needed.

**D-07 — Contact form via a JSON endpoint.** No backend is allowed, so the form posts JSON to
`VITE_CONTACT_FORM_ENDPOINT` (Formspree-compatible). Without it, the form shows a "being configured"
notice, the submit button is disabled, and nothing is faked. Spam protection: honeypot field +
minimum 3 s fill time (Formspree adds its own filtering).

**D-08 — Sitemap and robots generated at build** from `ROUTES` + `VITE_SITE_URL`
(`vite.config.ts`), so they never drift from the real pages.

**D-09 — Build-time prerendering (adopted).** `npm run build` runs `scripts/prerender.mjs`, which
opens every route in headless Chrome and saves the rendered HTML (`about.html`, `contact.html`…,
`404.html`). Crawlers and link-preview bots that do not run JavaScript get full content and
per-page metadata, and direct links return HTTP 200 instead of a 404 fallback. The browser app
still renders with `createRoot`; `main.tsx` removes the prerendered head tags first to avoid
duplicates. Needs Chrome/Edge (`CHROME_PATH` or a standard path; GitHub runners have it) — without
one the step is skipped and the site works as a plain SPA. Language stays in app state (D-04), so
only the Portuguese version is prerendered/indexed.

**D-10 — Imagery.** No photos were provided. `ImageFrame` shows a labelled blueprint placeholder;
the hero uses an animated SVG structure instead of a photo. Real photos go in `/public/images`.

**D-11 — Animations.** "Futuristic" (client) balanced with "subtle" (brief): blueprint grid, SVG
line drawing, scan lines, scroll reveals, hover traces. All disabled under
`prefers-reduced-motion`.

**D-12 — Google Maps** uses the exact head-office coordinates (no API key); an address search placed the pin in the wrong part of Maputo.

**D-13 — Google Analytics with opt-in consent.** GA4 (gtag.js) loads only after the visitor clicks
"Aceitar" on a bilingual banner; "Recusar" keeps it off and deletes GA cookies, and a footer link
reopens the choice. Advertising signals are always denied. Page views are sent on every route
change (single-page app). Nothing loads and no banner shows unless `VITE_GA_MEASUREMENT_ID` is set,
and headless browsers (prerendering) are never tracked. Opt-in is the conservative choice for
Mozambican and EU visitors alike.

**D-14 — Cookie dialog by category, plus Privacy and Cookie Policy pages.** The first visit opens a
modal (Configurar / Rejeitar / Aceitar cookies) that links to `/cookie-policy` and
`/privacy-policy`; the policy pages themselves never show it, so they can be read first. Settings
are per category: strictly necessary (always on: language, theme, the choice itself), statistics
(Google Analytics) and external content (the Google Maps embed, which sets Google cookies — the
Contact page shows a "Carregar mapa" placeholder until allowed). The choice is stored as JSON in
`ulemba.cookie-consent`; the first-release key `ulemba.analytics-consent` is removed, so earlier
visitors are asked once more. Policy text lives in `src/data/legal.ts`, describes only what the
site actually does and must be reviewed by a legal adviser.

**D-15 — Company profile (2026-12-14) is the source of truth.** The institutional profile replaced
the earlier wording: the main activity is producing and supplying concrete blocks and pavers at
the Quissico yard (Zavala, Inhambane), and the other business areas are bakery, rent-a-car and
import/export (the former "Logistics" and "Services" areas were removed). Mission, vision, six
values, history, the Administration's message, organisational structure, client segments, QHSE
and supply conditions are published from it. The draft "8 material categories" were replaced by the
two products. Delivery, prices and coverage are stated as "confirmed case by case", as the profile
says. The profile PDF itself stays `draft` on `/documents` because it still contains
"A confirmar pela Administração" and "[inserir …]" placeholders.

**D-16 — Corporate features without a backend.** Gallery, news, tenders, job openings and documents
are data files in `src/data` (`gallery.ts`, `news.ts`, `tenders.ts`, `careers.ts`, `documents.ts`,
`partnerships.ts`) rendered by static pages, so they are prerendered and need no server. Job
applications and tender questions open the visitor's email client (`mailto:`), with the
reference in the subject; there are no CV uploads. Tenders switch from open to closed and job
openings disappear after their deadline, evaluated in Maputo time in the browser (the
prerendered HTML reflects the build date). Videos are self-hosted MP4s, avoiding YouTube's
third-party cookies. Each list has a `[Exemplo]` draft entry for previewing the layout in
development only. Navigation groups the pages into dropdowns (Empresa, Actividades,
Oportunidades).

## Blockers / pending from client

- Hosting type and access (Apache/cPanel assumed for `.htaccess`), production domain.
- Form service account (Formspree or similar) → `VITE_CONTACT_FORM_ENDPOINT`.
- Google Analytics ID and consent requirements (T107).
- See CONTENT_REQUIRED.md for content.

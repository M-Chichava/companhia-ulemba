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

**D-09 — Prerendering evaluated, not adopted yet (T106).** Google renders client-side React, and
every page sets its own metadata. Social-media crawlers (Facebook/LinkedIn/WhatsApp) do not run JS
and will see the fallback metadata from `index.html` (company-wide title/description + OG image).
If per-page link previews matter, add build-time prerendering (e.g. `vite-prerender-plugin`) once
hosting is known.

**D-10 — Imagery.** No photos were provided. `ImageFrame` shows a labelled blueprint placeholder;
the hero uses an animated SVG structure instead of a photo. Real photos go in `/public/images`.

**D-11 — Animations.** "Futuristic" (client) balanced with "subtle" (brief): blueprint grid, SVG
line drawing, scan lines, scroll reveals, hover traces. All disabled under
`prefers-reduced-motion`.

**D-12 — Google Maps** uses the exact head-office coordinates (no API key); an address search placed the pin in the wrong part of Maputo.

## Blockers / pending from client

- Hosting type and access (Apache/cPanel assumed for `.htaccess`), production domain.
- Form service account (Formspree or similar) → `VITE_CONTACT_FORM_ENDPOINT`.
- Google Analytics ID and consent requirements (T107).
- See CONTENT_REQUIRED.md for content.

# Companhia Ulemba — Website

Corporate website for **Companhia Ulemba Sociedade Unipessoal, Lda** (construction materials
supply, services and logistics — Maputo, Mozambique). Bilingual: Portuguese (Mozambique, default)
and English.

Stack: React 19 · TypeScript · Vite · Tailwind CSS 4 · React Router 7 · React Hook Form + Zod ·
Lucide icons. No backend, database or admin panel — all content lives in source files.

## Getting started

Requires Node.js 22+.

```bash
npm install
cp .env.example .env   # then edit values
npm run dev            # http://localhost:5173
```

| Script                       | Purpose                                  |
| ---------------------------- | ---------------------------------------- |
| `npm run dev`                | Development server (shows draft content) |
| `npm run build`              | Type-check and build to `dist/`          |
| `npm run preview`            | Serve the production build locally       |
| `npm run lint` / `typecheck` | ESLint / TypeScript checks               |
| `npm run format`             | Prettier                                 |
| `npm run check`              | Typecheck + lint + build                 |

### Environment variables (`.env.example`)

| Variable                        | Purpose                                                                                                  |
| ------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `VITE_SITE_URL`                 | Public URL (no trailing slash). Enables canonical URLs, absolute OG image and `sitemap.xml`.             |
| `VITE_CONTACT_FORM_ENDPOINT`    | JSON form endpoint, e.g. Formspree `https://formspree.io/f/xxxx`. Empty → form shows "being configured". |
| `VITE_SHOW_DRAFTS`              | `true` only for a client-review build. Never in production.                                              |
| `VITE_BASE_PATH`                | Sub-path when not at the domain root (e.g. `/companhia-ulemba/` on GitHub Pages).                        |
| `VITE_GA_MEASUREMENT_ID`        | Google Analytics 4 ID (`G-…`). Empty = no analytics, no cookie banner.                                   |
| `VITE_GOOGLE_SITE_VERIFICATION` | Google Search Console HTML-tag code.                                                                     |

These are public (bundled into the browser). Never put secrets in them.

## Architecture

```
src/
  config/       site settings, navigation, SEO, languages, social, UI translations
  data/         company content: company, contacts, business-areas, materials, projects
  components/
    ui/         design-system primitives (Button, Section, FeatureCard, ImageFrame, Modal, form…)
    layout/     Header, Footer, PageBanner, Breadcrumbs, FloatingActions
    sections/   page sections (home, projects, contact, CTA, empty state)
    common/     Seo, OrganizationSchema, LanguageProvider, LanguageSwitcher, PageLoader
  hooks/        useLanguage
  layouts/      MainLayout (header, footer, skip link, scroll restoration)
  pages/        one folder per route (lazy-loaded except Home)
  routes/       router and route paths (+ legacy PT redirects)
  services/     contact form submission
  types/        content and i18n types
  utils/        helpers (content visibility, dates, opening hours…)
assets-src/     original client photos (not published)
public/         static files: icons, logos, processed images, .htaccess
```

- **i18n**: every content string is `{ pt, en }`. UI strings are in `config/translations.ts`;
  components use `useLanguage()` → `t(key)` and `localize(value)`.
- **Draft content**: items with `status: 'draft'` appear only in dev / review builds (no visual marker).
  See DECISIONS.md D-03.
- **SEO**: `<Seo page="…">` sets title, description, canonical and OG tags per page; sitemap and
  robots are generated at build (`vite.config.ts`).
- **Design tokens**: `src/index.css` (`@theme`) — copper palette from the logo, ink neutrals,
  animations. All motion respects `prefers-reduced-motion`.

## SEO and indexing

- **Prerendering**: `npm run build` saves every page as static HTML (see DECISIONS.md D-09), so
  search engines and link previews (WhatsApp, LinkedIn, Facebook) see real content and per-page
  titles/descriptions. `npm run build:spa` skips it.
- **Per page**: unique title, description, canonical URL, robots, Open Graph and Twitter tags
  (`src/config/seo.ts`).
- **Structured data**: local business (address, map pin, hours, contacts) and website on the home
  page; breadcrumbs on internal pages.
- **sitemap.xml / robots.txt**: generated at build from the routes and `VITE_SITE_URL`.
- **Google Search Console**: add the site as a _URL-prefix_ property, choose _HTML tag_, copy the
  `content` value into `VITE_GOOGLE_SITE_VERIFICATION` (repository variable for GitHub Pages),
  redeploy, click _Verify_, then submit `sitemap.xml`. For the business to appear on Google Maps,
  also create a **Google Business Profile** with the same name, address and phone.

## Google Analytics

- GA4 property **Ulemba**, measurement ID `G-86XLYK3S8W` (default in `src/config/site.ts`;
  override with `VITE_GA_MEASUREMENT_ID`).
- Visitors see a consent banner; nothing loads until they accept (DECISIONS.md D-13).
- The site sends a `page_view` on every page change itself. In GA4 → Admin → Data streams →
  Ulemba → Enhanced measurement → Page views → _Show advanced settings_, **untick "Page changes
  based on browser history events"** to avoid counting page changes twice.
- Optional Google Tag Manager: set `VITE_GTM_ID` (e.g. `GTM-54WMQT85`); GTM is then loaded instead
  of GA4 and the GA4 Google tag must be configured and published inside the container. Pages push
  a `virtual_page_view` dataLayer event on each navigation.

## Updating content

No component changes are needed for content updates.

| To change…                                                           | Edit                         |
| -------------------------------------------------------------------- | ---------------------------- |
| Phone, emails, WhatsApp, address, yard, hours, map                   | `src/data/contacts.ts`       |
| About text, message, history, MVV, structure, clients, legal details | `src/data/company.ts`        |
| Business areas (add one = append an object)                          | `src/data/business-areas.ts` |
| Products, capacity, supply services and conditions, ordering process | `src/data/materials.ts`      |
| Gallery photos and videos                                            | `src/data/gallery.ts`        |
| Projects and project categories                                      | `src/data/projects.ts`       |
| News                                                                 | `src/data/news.ts`           |
| Partnership areas                                                    | `src/data/partnerships.ts`   |
| Tenders                                                              | `src/data/tenders.ts`        |
| Job openings, application email                                      | `src/data/careers.ts`        |
| Downloadable documents (profile, certificates, licences)             | `src/data/documents.ts`      |
| Page titles and meta descriptions                                    | `src/config/seo.ts`          |
| Menu structure                                                       | `src/config/navigation.ts`   |
| Buttons, labels, headings                                            | `src/config/translations.ts` |
| LinkedIn                                                             | `src/config/social.ts`       |

**Publishing a draft**: change `status: 'draft'` to `status: 'published'`.

**Adding a project**: put photos in `public/images/projects/<project-id>/` (WebP, ~1600 px wide),
then add an entry to `projects` in `src/data/projects.ts`. Only `id`, `status`, `title`,
`description`, `category` and `projectStatus` are required — leave out anything unconfirmed. Delete
the two `[Exemplo]` entries.

**Adding news, a tender or a job opening**: copy the `[Exemplo]` entry in the file, fill it in,
set `status: 'published'`, and delete the example. Dates are `YYYY-MM-DD`. Tenders show as closed
and job openings disappear after their `deadline` (Maputo time). Applications and tender questions
are sent by email; there is no upload form.

**Adding a document**: put the PDF in `public/files/` (tender documents in `public/files/tenders/`)
and add an entry in `src/data/documents.ts`. Do not name a folder in `public/` after a page
(e.g. `public/documents/`): it would clash with the page's URL.

**Adding a video**: put an MP4 (H.264, ideally under ~15 MB) and a WebP still image in
`public/videos/`, then add an entry to `galleryVideos` in `src/data/gallery.ts`.

**Adding photos**: keep originals in `assets-src/images/`, export web versions as WebP
(≤1600 px wide, quality ~80) to `public/images/site/`, and reference them with bilingual `alt` text.
Gallery photos go in `public/images/site/gallery/` with their pixel `width` and `height` (the
mosaic uses them to size each tile; mark one or two standout photos `large: true`).

## Deployment

The build output (`dist/`) is a static site and can be hosted anywhere.

1. Create `.env.production` with the real `VITE_SITE_URL` and `VITE_CONTACT_FORM_ENDPOINT`.
2. `npm run check`
3. Upload the **contents** of `dist/` to the web root.

**Apache / cPanel**: `dist/.htaccess` (from `public/.htaccess`) handles HTTPS redirect, SPA
fallback, legacy URL redirects, security headers and caching. If the form service is not Formspree,
add its domain to `connect-src` in the Content-Security-Policy.

**GitHub Pages**: `.github/workflows/deploy.yml` builds and publishes on every push to the
dedicated `pages` branch (pushes to `main` do not deploy). To publish the current `main`:
`git push origin main:pages`. The workflow can also be run by hand from the Actions tab.

**Nginx**: use `try_files $uri /index.html;` and port the headers from `.htaccess`.
**Netlify / Vercel / Cloudflare Pages**: configure a SPA rewrite of `/*` to `/index.html`.

Do not deploy to production or change DNS without the client's approval.

### Post-deployment checklist

- [ ] HTTPS works and HTTP redirects to HTTPS
- [ ] Every page loads directly by URL (e.g. `/contact`) and on refresh
- [ ] `/projectos` etc. redirect to the English URLs
- [ ] `/sitemap.xml` and `/robots.txt` show the production domain
- [ ] Contact form sends a real message (check the inbox)
- [ ] WhatsApp and LinkedIn links open correctly
- [ ] Link preview looks right (e.g. paste the URL in WhatsApp)
- [ ] Submit the sitemap in Google Search Console
- [ ] Run Lighthouse on the production URL

## Maintenance

- `npm outdated` monthly; update minor versions, test with `npm run check`.
- TypeScript is pinned to `~6.0` until `typescript-eslint` supports TS 7 (DECISIONS.md D-05).
- Keep `CONTENT_REQUIRED.md` up to date as content arrives.

## Handover checklist

- [x] Source code, lint/type-check/build passing
- [x] Content files documented (above)
- [x] PROJECT_CONTEXT.md, DECISIONS.md, TASKS.md, CONTENT_REQUIRED.md
- [ ] Client content confirmed and drafts published (CONTENT_REQUIRED.md)
- [ ] Form service account created and endpoint configured
- [ ] Production domain and hosting access
- [ ] Deployed and post-deployment checklist completed

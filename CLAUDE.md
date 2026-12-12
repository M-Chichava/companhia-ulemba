# CLAUDE.md

Guidance for AI agents working on this repository. Read PROJECT_CONTEXT.md and DECISIONS.md first.

## Rules

- **Never invent company facts** (services, clients, certifications, statistics, projects).
  Proposed copy must use `status: 'draft'`. Track missing info in CONTENT_REQUIRED.md.
- The company's focus is **construction materials supply** (not construction/civil engineering).
- All public routes are **English**; Portuguese legacy paths redirect (`src/routes/paths.ts`,
  `public/.htaccess`).
- Default language is Portuguese (Mozambique) — use Mozambican spelling (projecto, contacto,
  actividade, infra-estruturas).
- Every user-facing string needs `pt` and `en`: content in `src/data`, UI in
  `src/config/translations.ts`. Content changes must not require component changes.
- Do not deploy or change DNS without explicit approval. No secrets in `VITE_*` variables.

## Conventions

- Imports via `@/` alias. Type-only imports use `import type`.
- Styling: Tailwind 4 utilities + tokens in `src/index.css`. Square edges, copper accents, `ink`
  neutrals. Use canonical v4 classes (`bg-linear-to-r`, `aspect-4/3`).
- Reuse `components/ui` primitives (Button, Section, SectionHeading, FeatureCard, ImageFrame, Reveal).
- Animations must degrade under `prefers-reduced-motion`.
- Images: WebP in `public/images/site/`, originals in `assets-src/images/`, bilingual alt text.

## Checks

Run `npm run check` (typecheck + lint + build) after each change set; format with `npm run format`.

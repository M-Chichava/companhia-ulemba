# Tasks

Legend: `[x]` done and validated · `[~]` partially done / waiting on client · `[ ]` pending

## EPIC 01 — Project Setup

- [x] T001 — Inspect the existing repository and identify available assets
- [x] T002 — Initialize the React, TypeScript and Vite project
- [x] T003 — Configure Tailwind CSS
- [x] T004 — Configure ESLint and Prettier
- [x] T005 — Configure path aliases (`@/` → `src/`)
- [x] T006 — Define a scalable folder structure
- [x] T007 — Configure React Router
- [x] T008 — Create environment variable templates (`.env.example`)
- [x] T009 — Create the initial README

## EPIC 02 — Design System

- [x] T010 — Analyse the existing corporate logo
- [x] T011 — Extract the corporate colour palette (copper scale from logo pixels)
- [x] T012 — Define typography and spacing standards (Space Grotesk / Inter / JetBrains Mono)
- [x] T013 — Define responsive breakpoints
- [x] T014 — Create reusable buttons
- [x] T015 — Create reusable cards
- [x] T016 — Create reusable section headings
- [x] T017 — Create reusable form components
- [x] T018 — Create image gallery components
- [x] T019 — Define hover, focus and transition states

## EPIC 03 — Global Layout

- [x] T020 — Implement the corporate header
- [x] T021 — Implement desktop navigation
- [x] T022 — Implement mobile navigation
- [x] T023 — Implement sticky navigation
- [x] T024 — Implement the corporate footer
- [x] T025 — Implement breadcrumbs for internal pages
- [x] T026 — Implement reusable page banners
- [x] T027 — Implement floating WhatsApp contact button
- [x] T028 — Implement LinkedIn external link
- [x] T029 — Implement scroll-to-top behaviour
- [x] T030 — Implement the 404 page

## EPIC 04 — Home Page (`/`)

- [x] T031 — Create the hero section
- [x] T032 — Implement corporate headline and introduction
- [x] T033 — Add primary and secondary call-to-action buttons
- [x] T034 — Create company overview section
- [x] T035 — Create featured business areas section
- [x] T036 — Create featured materials section (was: construction services — see D-02)
- [x] T037 — Create featured projects section (empty state until projects are provided)
- [x] T038 — Create corporate values and differentiators section (draft content)
- [x] T039 — Create contact call-to-action section

## EPIC 05 — About Us (`/about`)

- [x] T040 — Create company introduction section
- [~] T041 — Create company history section — placeholder until history is provided
- [x] T042 — Create mission, vision and values section (draft content)
- [x] T043 — Create corporate commitments section (draft content)
- [x] T044 — Create quality, health and safety section (draft content)
- [x] T045 — Create corporate objectives section (draft content)
- [x] T046 — Add relevant corporate imagery (client photos, processed)

## EPIC 06 — Business Areas (`/business-areas`)

- [x] T047 — Create business areas overview
- [x] T048 — Define the business area TypeScript model
- [x] T049 — Implement reusable business area cards
- [x] T050 — Highlight construction materials supply as the primary business area
- [x] T051 — Implement configuration-driven business area rendering
- [x] T052 — Support future business areas without layout changes
- [x] T053 — Implement business area contact calls to action

## EPIC 07 — Construction Materials (`/construction-materials`, was Construction Services)

- [x] T054 — Create hero/banner section
- [x] T055 — Create supply overview
- [x] T056 — Define the catalogue item data model
- [x] T057 — Implement material category cards
- [x] T058 — Create descriptions (draft — awaiting client confirmation)
- [x] T059 — Create ordering process section (was: construction methodology)
- [x] T060 — Create quality and reliability section
- [x] T061 — Display relevant projects
- [x] T062 — Implement request quotation call to action
- [x] T063 — Photo gallery with lightbox (client photos)

## EPIC 08 — Projects Portfolio (`/projects`)

- [x] T064 — Define the project TypeScript model
- [x] T065 — Create a centralized project configuration file
- [x] T066 — Implement project portfolio grid
- [x] T067 — Implement project category filters
- [x] T068 — Implement project status filters
- [x] T069 — Implement project image gallery
- [x] T070 — Implement project details modal
- [x] T071 — Implement image lightbox
- [x] T072 — Implement empty states
- [x] T073 — Implement featured project selection
- [ ] T074 — Add real projects (none provided yet; two `[Exemplo]` drafts for preview only)

## EPIC 09 — Contact Page (`/contact`)

- [x] T075 — Create corporate contact information section
- [x] T076 — Display telephone and email contacts
- [x] T077 — Display company address
- [x] T078 — Integrate Google Maps (exact pin + directions button)
- [x] T079 — Implement contact form
- [x] T080 — Implement quotation request option within the contact form
- [x] T081 — Implement form validation using Zod
- [x] T082 — Implement loading, success and error states
- [~] T083 — Integrate a hosting-compatible email service — code ready; endpoint not configured
- [x] T084 — Implement spam protection (honeypot + minimum fill time)
- [x] T085 — Implement WhatsApp contact integration
- [x] T086 — Implement LinkedIn contact integration
- [x] T087 — Opening hours with live open/closed badge (Maputo time)

## EPIC 10 — Content Management Structure

- [x] T088 — Create centralized company configuration (`data/company.ts`)
- [x] T089 — Create business areas configuration (`data/business-areas.ts`)
- [x] T090 — Create materials configuration (`data/materials.ts`)
- [x] T091 — Create projects configuration (`data/projects.ts`)
- [x] T092 — Create contact information configuration (`data/contacts.ts`)
- [x] T093 — Create social media configuration (`config/social.ts`)
- [x] T094 — Create navigation configuration (`config/navigation.ts`)
- [x] T095 — Create SEO metadata configuration (`config/seo.ts`)
- [x] T096 — Document how to update website content (README → Updating content)

## EPIC 11 — SEO and Performance

- [x] T097 — Configure unique page titles
- [x] T098 — Configure page meta descriptions
- [~] T099 — Configure canonical URLs — active once `VITE_SITE_URL` is set
- [x] T100 — Configure Open Graph metadata
- [x] T101 — Configure social media preview images (`og-image.png`)
- [~] T102 — Generate sitemap.xml — generated at build once `VITE_SITE_URL` is set
- [x] T103 — Generate robots.txt (at build)
- [x] T104 — Implement structured data (HomeAndConstructionBusiness + WebSite + BreadcrumbList)
- [x] T105 — Configure favicon and application icons
- [x] T106 — Optimize images using WebP
- [x] T107 — Implement lazy loading for non-critical images
- [x] T108 — Implement route-level code splitting
- [x] T109 — Prerender all pages at build time (DECISIONS.md D-09)
- [x] T110 — Configure Google Analytics (GA4 G-86XLYK3S8W, opt-in consent banner)
- [x] T110a — Cookie dialog with per-category settings; Privacy Policy and Cookie Policy pages (D-14)

## EPIC 12 — Accessibility and Quality Assurance

- [x] T111 — Validate semantic HTML (landmarks, headings, lists)
- [~] T112 — Validate colour contrast — palette chosen for AA; no automated audit run
- [x] T113 — Implement keyboard navigation (skip link, focus styles, native dialogs)
- [x] T114 — Validate accessible form labels
- [x] T115 — Validate image alternative text
- [x] T116 — Respect reduced-motion preferences
- [x] T117 — Test mobile responsiveness (360/390 px screenshots)
- [ ] T118 — Test tablet responsiveness
- [x] T119 — Test desktop responsiveness (1280/1440 px screenshots)
- [x] T120 — Test navigation and routing (all routes, redirects, 404)
- [~] T121 — Test contact form validation and submission — submission untestable until configured
- [ ] T122 — Test external links
- [ ] T123 — Test browser compatibility (tested in Chrome only)
- [x] T124 — Resolve console errors and warnings (none in Chrome)
- [ ] T125 — Execute Lighthouse audits
- [x] T126 — Execute TypeScript and lint checks
- [x] T127 — Validate the production build

## EPIC 13 — Deployment and Documentation

- [ ] T128 — Analyse existing hosting capabilities — hosting details needed
- [ ] T129 — Configure production environment (`.env.production`)
- [x] T130 — Configure SPA route fallback (`public/.htaccess` for Apache)
- [x] T131 — Generate production build
- [x] T132 — Prepare deployment instructions (README)
- [x] T133 — Configure security headers where supported (`.htaccess`)
- [ ] T134 — Validate HTTPS configuration
- [ ] T135 — Validate production domain configuration
- [ ] T136 — Perform post-deployment smoke tests
- [x] T137 — Document project architecture
- [x] T138 — Document content update procedures
- [x] T139 — Document maintenance procedures
- [x] T140 — Prepare final handover checklist (README)

## EPIC 14 — Corporate features without a backend (client list, 2026-12-14)

- [x] T141 — Publish confirmed content from the company profile (MVV, history, activities, products)
- [x] T142 — Message from the Administration (About)
- [x] T143 — Organisational structure (About)
- [x] T144 — Clients and partners section: segments now, logos when authorised (About)
- [x] T145 — Business areas: blocks and pavers, bakery, rent-a-car, import and export
- [x] T146 — Products page: blocks, pavers, nominal capacity, supply conditions
- [x] T147 — Gallery page: 15 photos, category filter, mosaic, lightbox, video support
- [x] T148 — News page (data-driven, shareable `?item=` links) and home teaser
- [x] T149 — Opportunities and partnerships page
- [x] T150 — Tenders page (public/private, open/closed by deadline, documents, email queries)
- [x] T151 — Careers page (openings, apply by email, spontaneous applications)
- [x] T152 — Documents page: company details, profile PDF, certificates and licences
- [~] T153 — Company profile PDF download — wired up; `draft` until a final PDF without
  placeholders is supplied
- [x] T154 — Grouped dropdown navigation (desktop) and grouped mobile menu
- [ ] T155 — Real news, tenders, job openings, videos, partner logos (waiting on client)

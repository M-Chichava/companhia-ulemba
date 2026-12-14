# Content Required from the Client

Items marked **draft** already have proposed text on the site (visible in development with a
no visual marker, hidden in production). Confirm, edit or reject each, then set
`status: 'published'`. File references are relative to `src/`.

## Received ✔

- Legal name, NUIT, Registo Comercial, head office, email, phone, WhatsApp (`data/contacts.ts`,
  `data/company.ts`)
- Opening hours, head-office coordinates, logo, LinkedIn
- **Company profile (2026-12-14)**, now published on the site: date of incorporation,
  administrator, production yard, sales email, institutional presentation, message from the
  Administration, history, mission, vision, six values, activities, products, production
  capacity, supply conditions, quality/safety, organisational structure, client segments
- 14 gallery photos (2026-12-14) — `data/gallery.ts`

## To confirm (conflicts or gaps in the profile)

- [ ] **Opening hours**: the site shows Monday–Saturday 07:30 – 18:30; the profile says
      08:00 – 16:00. Are these office hours vs yard hours? (`data/contacts.ts`)
- [ ] **Head office**: the profile says "A confirmar pela Administração" (the site keeps Bairro do
      Zimpeto, Av. de Moçambique Km 12, Nº 128 R/C)
- [ ] Is `comercial@companhiaulemba.co.mz` already active? (shown on Contact and footer)
- [ ] Sole shareholder ("Sócio único") — "A confirmar" in the profile; not shown
- [ ] Bakery, rent-a-car, import/export are published as business areas, as listed in the profile;
      the profile notes their registration/licences must be confirmed
- [ ] Photos for the bakery, rent-a-car and import/export areas (optional)

## Company information

- [ ] Final **company profile PDF** without placeholders → then set the `company-profile` entry in
      `data/documents.ts` to `published` (it is already in `public/files/`)
- [ ] Detailed timeline: yard installation, investments, milestones (profile §4)
- [ ] Corporate commitments (3) — **draft**
- [ ] Corporate objectives "Diversificar" and "Excelência operacional" — **draft**
- [ ] Partnership areas (resellers, contractors, suppliers, institutions) — **draft**
      (`data/partnerships.ts`)
- [ ] Names/logos of reference clients and partners, **with their authorisation**
      (`data/company.ts` → `partners`)
- [ ] Certificates, licences, test reports — only with the documents themselves (`data/documents.ts`)

## Products — `data/materials.ts`

- [ ] Technical table for blocks: types, dimensions, strength, finishes, applications
- [ ] Pavers: models, shapes, thicknesses, colours; paver production capacity (if applicable)
- [ ] Delivery coverage area, transport and payment conditions (currently "confirmed case by case")

## Projects — `data/projects.ts`

For each project supplied: name, location, year, product supplied (blocks/pavers), quantity (if
disclosable), photos and permission to publish the client's name. The two `[Exemplo]` entries are
demo data and must be removed.

## News, tenders, careers, videos

- [ ] News items (date, title, summary, text, photo) — `data/news.ts`
- [ ] Tenders (reference, public/private, title, summary, dates, PDF) — `data/tenders.ts`
- [ ] Job openings (reference, title, location, type, deadline, description) — `data/careers.ts`
- [ ] Which email receives applications? (currently `companhiaulemba@gmail.com`)
- [ ] Videos (MP4 + still image) — `data/gallery.ts` → `galleryVideos`
- Remove the `[Exemplo]` drafts in each file once real entries exist.

## Images — `public/images/`

- [ ] Original logo in vector format (SVG/AI/PDF) for sharper icons
- Format: JPG or PNG at ≥1600 px wide; we convert to WebP.

## Technical

- [ ] Production domain → `VITE_SITE_URL`
- [ ] Hosting access and type
- [ ] Form service account → `VITE_CONTACT_FORM_ENDPOINT`
- [x] Google Analytics ID + cookie-consent decision
- [ ] Legal review of the Privacy Policy and Cookie Policy (`src/data/legal.ts`): legal basis
      cited (Constitution; Law 3/2017, Electronic Transactions), retention periods, and the form
      service named once it is chosen. The policy should also cover CVs received by email
      (recruitment) and tender correspondence. Update `LEGAL_UPDATED_AT` after any change.

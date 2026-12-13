# Content Required from the Client

Items marked **draft** already have proposed text on the site (visible in development with a
no visual marker, hidden in production). Confirm, edit or reject each, then set
`status: 'published'`. File references are relative to `src/`.

## Received ✔

- Legal name, NUIT, Registo Comercial, head office, email, phone, WhatsApp (`data/contacts.ts`,
  `data/company.ts`)
- "Sobre nós" opening paragraph and share capital
- Opening hours: Monday to Saturday, 07:30 – 18:30
- Head-office coordinates (map pin and directions)
- Logo, LinkedIn

## Company information

- [ ] **Rest of the "Sobre nós" text** — the profile was cut off after "a empresa é detida e…"
- [ ] **Company history** (founding year, milestones) — `data/company.ts` → `history`
- [ ] Mission — **draft**
- [ ] Vision — **draft**
- [ ] Values (4) — **draft**
- [ ] Differentiators (3) — **draft**
- [ ] Corporate commitments (3) — **draft**
- [ ] Quality, health & safety statements (3) — **draft**
- [ ] Corporate objectives (3) — **draft**

- [ ] Any certifications/licences to display (none shown until provided)

## Business areas — `data/business-areas.ts`

- [ ] Confirm wording for Construction Materials Supply (primary), Logistics and Services
- [ ] Specific services offered under Logistics and Services

## Construction materials — `data/materials.ts`

- [ ] Material categories actually supplied (8 proposed) — **draft**
- [ ] Supply services: on-site delivery, quotes from a materials list, B2B supply — **draft**
- [ ] Ordering process (5 steps) — **draft**
- [ ] Quality commitments (3) — **draft**
- [ ] Delivery coverage area (Maputo only? province? national?)
- [ ] Brands / suppliers that may be named (optional)

## Projects — `data/projects.ts`

For each project supplied: title, short description, category, location, status, dates (optional),
cover photo and gallery photos, and permission to publish. The two `[Exemplo]` entries are demo data
and must be removed.

## Images — `public/images/`

- [ ] Company / warehouse / delivery photos (About, Home overview)
- [ ] Material photos per category
- [ ] Project photos
- Format: JPG or PNG at ≥1600 px wide; we convert to WebP.
- [ ] Original logo in vector format (SVG/AI/PDF) for sharper icons

## Technical

- [ ] Production domain → `VITE_SITE_URL`
- [ ] Hosting access and type
- [ ] Form service account → `VITE_CONTACT_FORM_ENDPOINT`
- [x] Google Analytics ID + cookie-consent decision
- [ ] Legal review of the Privacy Policy and Cookie Policy (`src/data/legal.ts`): legal basis
      cited (Constitution; Law 3/2017, Electronic Transactions), retention periods, and the form
      service named once it is chosen. Update `LEGAL_UPDATED_AT` after any change.

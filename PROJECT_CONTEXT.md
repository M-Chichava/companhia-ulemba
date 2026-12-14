# Project Context — Companhia Ulemba Website

## Company

**Companhia Ulemba, Sociedade Unipessoal, Lda.** — a Mozambican company incorporated on
7 January 2022 (share capital 1.000.000,00 MT), administrator Ardito Luís Ulemba.

**Main activity: production and supply of concrete blocks and pavers** at its yard in Quissico,
Zavala District, Inhambane Province (nominal capacity up to 8,000 blocks/day). Other activities:
bakery, rent-a-car, import and export. (The original brief said "construction and civil
engineering", then "services, trading and logistics"; see DECISIONS.md D-02 and D-15.)

Source of truth: the company profile, `public/files/companhia-ulemba-perfil-institucional.pdf`
(received 2026-12-14).

| Field             | Value (source: company profile)                                               |
| ----------------- | ----------------------------------------------------------------------------- |
| NUIT              | 401367101                                                                     |
| Registo Comercial | 101678695                                                                     |
| Head office       | Bairro do Zimpeto, Avenida de Moçambique, Km 12, Nº 128 R/C, Cidade de Maputo |
| Founded           | 07 January 2022                                                               |
| Administrator     | Ardito Luís Ulemba                                                            |
| Production yard   | Vila de Quissico, Distrito de Zavala, Província de Inhambane                  |
| Email             | companhiaulemba@gmail.com                                                     |
| Sales email       | comercial@companhiaulemba.co.mz                                               |
| Phone / WhatsApp  | +258 87 707 5450                                                              |
| Hours             | Monday–Saturday, 07:30 – 18:30 (the profile says 08:00 – 16:00: to confirm)   |
| LinkedIn          | https://www.linkedin.com/in/companhia-ulemba-4354543a0/                       |

## Goal

A modern, responsive, bilingual (PT-MZ default / EN) corporate website that communicates
credibility and operational capacity, and lets future business areas be added without structural
changes.

## Constraints

- No admin panel, backend, database, authentication or user registration.
- No hardcoded secrets — only public `VITE_*` variables.
- Domain and hosting provided by the client (details not yet known).
- Do **not** invent company information, certifications, clients, statistics or projects.
  Unconfirmed content is marked `status: 'draft'` and is never shown in production.
- All content editable through files in `src/data` and `src/config`.
- No production deployment or DNS change without explicit approval.

## Stack

React 19 · TypeScript 6 · Vite 8 · Tailwind CSS 4 · React Router 7 · Lucide React ·
React Hook Form + Zod · ESLint 10 + Prettier.

## Pages

| Page                   | Route                     | Notes                                                                     |
| ---------------------- | ------------------------- | ------------------------------------------------------------------------- |
| Home                   | `/`                       | Hero, overview, business areas, materials, projects, differentiators, CTA |
| About                  | `/about`                  | Intro, Administration message, history, MVV, structure, clients, QHSE     |
| Business Areas         | `/business-areas`         | Config-driven; materials supply highlighted                               |
| Construction Materials | `/construction-materials` | Categories, services, ordering process, quality, projects, quote CTA      |
| Projects               | `/projects`               | Filters (category/status), modal, gallery, lightbox, empty states         |
| Gallery                | `/gallery`                | Photo mosaic with category filter + lightbox; self-hosted videos          |
| News                   | `/news`                   | Cards; `?item=<id>` opens the article in a modal                          |
| Opportunities          | `/opportunities`          | Partnerships intro, partnership areas, links to tenders/careers           |
| Tenders                | `/tenders`                | Public/private tenders, open/closed by deadline, documents, email queries |
| Careers                | `/careers`                | Openings (apply by email), spontaneous applications                       |
| Documents              | `/documents`              | Company details, profile PDF, certificates, licences                      |
| Contact                | `/contact`                | Contacts, quote/contact form, WhatsApp, LinkedIn, map                     |
| 404                    | `*`                       |                                                                           |

Portuguese URLs from the brief (`/sobre-nos`, `/areas-de-negocio`, `/construcao-civil`,
`/projectos`, `/contactos`, `/galeria`, `/noticias`, `/oportunidades`, `/concursos`, `/recrutamento`,
`/documentos`) redirect to the English routes.

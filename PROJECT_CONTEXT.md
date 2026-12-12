# Project Context — Companhia Ulemba Website

## Company

**Companhia Ulemba Sociedade Unipessoal, Lda** — a 100% Mozambican company, legally incorporated
and headquartered in Maputo City, operating in services, trading and logistics. Share capital:
1.000.000,00 MT.

**Strategic focus: supply of construction materials.** (The original brief said "construction and
civil engineering"; the client corrected this — see DECISIONS.md D-02.)

| Field             | Value (source: company profile)                                               |
| ----------------- | ----------------------------------------------------------------------------- |
| NUIT              | 401367101                                                                     |
| Registo Comercial | 101678695                                                                     |
| Head office       | Bairro do Zimpeto, Avenida de Moçambique, Km 12, Nº 128 R/C, Cidade de Maputo |
| Email             | companhiaulemba@gmail.com                                                     |
| Phone / WhatsApp  | +258 87 707 5450                                                              |
| Hours             | Monday–Saturday, 07:30 – 18:30 (Maputo time)                                  |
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
| About                  | `/about`                  | Intro, history, mission/vision/values, commitments, QHSE, objectives      |
| Business Areas         | `/business-areas`         | Config-driven; materials supply highlighted                               |
| Construction Materials | `/construction-materials` | Categories, services, ordering process, quality, projects, quote CTA      |
| Projects               | `/projects`               | Filters (category/status), modal, gallery, lightbox, empty states         |
| Contact                | `/contact`                | Contacts, quote/contact form, WhatsApp, LinkedIn, map                     |
| 404                    | `*`                       |                                                                           |

Portuguese URLs from the brief (`/sobre-nos`, `/areas-de-negocio`, `/construcao-civil`,
`/projectos`, `/contactos`) redirect to the English routes.

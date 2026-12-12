import type { Project, ProjectCategory, ProjectStatus } from '@/types/content';
import type { Localized } from '@/types/i18n';

/** Filter categories. A project's `category` must match one of these ids. */
export const projectCategories: ProjectCategory[] = [
  { id: 'buildings', label: { pt: 'Edifícios', en: 'Buildings' } },
  { id: 'infrastructure', label: { pt: 'Infra-estruturas', en: 'Infrastructure' } },
  { id: 'rehabilitation', label: { pt: 'Reabilitação', en: 'Rehabilitation' } },
];

export const projectStatusLabels: Record<ProjectStatus, Localized> = {
  planned: { pt: 'Planeado', en: 'Planned' },
  ongoing: { pt: 'Em curso', en: 'Ongoing' },
  completed: { pt: 'Concluído', en: 'Completed' },
};

/**
 * Portfolio of projects supplied by the company. No real projects have been provided yet.
 *
 * The two `[Exemplo]` entries below are DEMO data (status `draft`) used only
 * to preview the portfolio, filters, modal and lightbox in development. They
 * never appear in production. Replace them with real projects:
 *  - put images in /public/images/projects/<project-id>/ (WebP, ~1600px wide)
 *  - leave unconfirmed fields (dates, location…) out — they are optional
 *  - set `status: 'published'` once the client approves the entry
 */
export const projects: Project[] = [
  {
    id: 'example-building',
    status: 'draft',
    featured: true,
    category: 'buildings',
    projectStatus: 'ongoing',
    title: { pt: '[Exemplo] Edifício de demonstração', en: '[Example] Demo building' },
    description: {
      pt: 'Entrada de demonstração para pré-visualizar o portfólio. Substituir por um projecto real.',
      en: 'Demo entry to preview the portfolio. Replace with a real project.',
    },
    location: { pt: 'Localização por confirmar', en: 'Location to be confirmed' },
    cover: {
      src: '/images/placeholders/blueprint-building.svg',
      alt: { pt: 'Imagem ilustrativa (placeholder)', en: 'Illustrative image (placeholder)' },
    },
    gallery: [
      {
        src: '/images/placeholders/blueprint-building.svg',
        alt: { pt: 'Imagem ilustrativa 1', en: 'Illustrative image 1' },
      },
      {
        src: '/images/placeholders/blueprint-section.svg',
        alt: { pt: 'Imagem ilustrativa 2', en: 'Illustrative image 2' },
      },
      {
        src: '/images/placeholders/blueprint-bridge.svg',
        alt: { pt: 'Imagem ilustrativa 3', en: 'Illustrative image 3' },
      },
    ],
  },
  {
    id: 'example-infrastructure',
    status: 'draft',
    featured: true,
    category: 'infrastructure',
    projectStatus: 'completed',
    title: { pt: '[Exemplo] Infra-estrutura de demonstração', en: '[Example] Demo infrastructure' },
    description: {
      pt: 'Entrada de demonstração para pré-visualizar o portfólio. Substituir por um projecto real.',
      en: 'Demo entry to preview the portfolio. Replace with a real project.',
    },
    cover: {
      src: '/images/placeholders/blueprint-bridge.svg',
      alt: { pt: 'Imagem ilustrativa (placeholder)', en: 'Illustrative image (placeholder)' },
    },
    gallery: [
      {
        src: '/images/placeholders/blueprint-bridge.svg',
        alt: { pt: 'Imagem ilustrativa 1', en: 'Illustrative image 1' },
      },
      {
        src: '/images/placeholders/blueprint-section.svg',
        alt: { pt: 'Imagem ilustrativa 2', en: 'Illustrative image 2' },
      },
    ],
  },
];

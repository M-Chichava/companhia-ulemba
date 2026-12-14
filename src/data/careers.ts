import type { JobOpening } from '@/types/content';
import { contacts } from './contacts';

/**
 * Recruitment (/careers). Applications are sent by email: there is no upload form,
 * because the site has no backend. Change `email` to a dedicated address if needed.
 */
export const recruitment: { email: string | null; acceptsSpontaneous: boolean } = {
  email: contacts.email,
  /** Show the "spontaneous application" block. */
  acceptsSpontaneous: true,
};

/**
 * Job openings. An opening is hidden after its `deadline` (inclusive, Maputo time).
 * None have been supplied yet. The `[Exemplo]` entry is DEMO data (status `draft`),
 * shown in development only.
 */
export const jobOpenings: JobOpening[] = [
  {
    id: 'example-job',
    status: 'draft',
    reference: 'RH/2026/001',
    title: { pt: '[Exemplo] Operador de produção', en: '[Example] Production operator' },
    location: { pt: 'Quissico, Zavala', en: 'Quissico, Zavala' },
    employmentType: { pt: 'Tempo inteiro', en: 'Full time' },
    summary: {
      pt: 'Entrada de demonstração para pré-visualizar a página de recrutamento. Substituir por uma vaga real.',
      en: 'Demo entry to preview the careers page. Replace with a real opening.',
    },
    responsibilities: {
      pt: ['Primeira responsabilidade.', 'Segunda responsabilidade.'],
      en: ['First responsibility.', 'Second responsibility.'],
    },
    requirements: {
      pt: ['Primeiro requisito.', 'Segundo requisito.'],
      en: ['First requirement.', 'Second requirement.'],
    },
    deadline: '2027-01-31',
  },
];

import type { Tender } from '@/types/content';

/**
 * Public and private tenders / calls for proposals (/tenders). A tender shows as
 * open until its `deadline` (inclusive, Maputo time) and as closed afterwards.
 * Tender documents: PDF in /public/files/tenders/.
 *
 * None have been supplied yet. The `[Exemplo]` entry is DEMO data (status `draft`),
 * shown in development only.
 */
export const tenders: Tender[] = [
  {
    id: 'example-tender',
    status: 'draft',
    reference: 'CU/2026/001',
    kind: 'private',
    title: {
      pt: '[Exemplo] Fornecimento de matéria-prima',
      en: '[Example] Supply of raw materials',
    },
    summary: {
      pt: 'Entrada de demonstração para pré-visualizar a página de concursos. Substituir por um concurso real.',
      en: 'Demo entry to preview the tenders page. Replace with a real tender.',
    },
    publishedDate: '2026-12-01',
    deadline: '2027-01-15',
  },
];

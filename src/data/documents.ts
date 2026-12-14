import type { CorporateDocument, DocumentCategory } from '@/types/content';
import type { Localized } from '@/types/i18n';

/** Display order and labels of the document groups on /documents. */
export const documentCategories: { id: DocumentCategory; label: Localized }[] = [
  { id: 'profile', label: { pt: 'Perfil institucional', en: 'Company profile' } },
  { id: 'certificate', label: { pt: 'Certificados', en: 'Certificates' } },
  { id: 'licence', label: { pt: 'Licenças e alvarás', en: 'Licences and permits' } },
  {
    id: 'institutional',
    label: { pt: 'Documentos institucionais', en: 'Institutional documents' },
  },
];

/**
 * Downloadable documents (/documents). Files go in /public/files/.
 * List a certificate or licence only when the client supplies the document itself
 * (company profile §9): never announce one without proof.
 */
export const documents: CorporateDocument[] = [
  {
    id: 'company-profile',
    // Draft: the current PDF still has "A confirmar pela Administração" and "[inserir …]"
    // placeholders. Publish once the client sends the final version.
    status: 'draft',
    category: 'profile',
    title: { pt: 'Perfil Institucional', en: 'Company Profile' },
    description: {
      pt: 'Identificação, actividades, produtos, capacidade de produção e contactos da Companhia Ulemba (em português).',
      en: 'Companhia Ulemba identification, activities, products, production capacity and contacts (in Portuguese).',
    },
    file: '/files/companhia-ulemba-perfil-institucional.pdf',
    size: '1 MB',
  },
];

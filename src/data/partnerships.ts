import { Building2, Factory, Landmark, Store } from 'lucide-react';
import type { Statement, TextBlock } from '@/types/content';

/** Opening statement of the partnerships page (company profile §11). */
export const partnershipIntro: Statement = {
  status: 'published',
  text: {
    pt: 'A Companhia Ulemba valoriza relações comerciais baseadas na confiança, na comunicação clara, no cumprimento dos compromissos e na cooperação de longo prazo, com clientes, fornecedores, colaboradores e parceiros.',
    en: 'Companhia Ulemba values business relationships built on trust, clear communication, keeping commitments and long-term cooperation, with clients, suppliers, employees and partners.',
  },
};

/** Kinds of partnership. ⚠ Proposed — confirm with the client which ones it is seeking. */
export const partnershipAreas: TextBlock[] = [
  {
    id: 'resellers',
    status: 'draft',
    icon: Store,
    title: { pt: 'Revendedores', en: 'Resellers' },
    description: {
      pt: 'Lojas e revendedores de materiais de construção interessados em comercializar os nossos blocos e pavês.',
      en: 'Building-materials shops and resellers interested in selling our blocks and pavers.',
    },
  },
  {
    id: 'contractors',
    status: 'draft',
    icon: Building2,
    title: { pt: 'Empreiteiros e construtores', en: 'Contractors and builders' },
    description: {
      pt: 'Acordos de fornecimento regular para obras de construção, reabilitação e pavimentação.',
      en: 'Regular supply agreements for construction, rehabilitation and paving works.',
    },
  },
  {
    id: 'suppliers',
    status: 'draft',
    icon: Factory,
    title: { pt: 'Fornecedores', en: 'Suppliers' },
    description: {
      pt: 'Fornecedores de matérias-primas, equipamentos e serviços para o estaleiro.',
      en: 'Suppliers of raw materials, equipment and services for the yard.',
    },
  },
  {
    id: 'institutions',
    status: 'draft',
    icon: Landmark,
    title: { pt: 'Instituições', en: 'Institutions' },
    description: {
      pt: 'Instituições públicas e privadas com necessidades de materiais para construção e pavimentação.',
      en: 'Public and private institutions that need materials for construction and paving.',
    },
  },
];

import { Boxes, BriefcaseBusiness, Truck } from 'lucide-react';
import { ROUTES } from '@/routes/paths';
import type { BusinessArea } from '@/types/content';

/**
 * Business areas, in display order. To add a new area, append an object here —
 * the Home and Business Areas pages render it automatically.
 * Use `status: 'draft'` until the client confirms it.
 */
export const businessAreas: BusinessArea[] = [
  {
    id: 'construction-materials',
    status: 'published',
    primary: true,
    icon: Boxes,
    href: ROUTES.materials,
    image: {
      src: '/images/site/blocks-stack.webp',
      alt: { pt: 'Blocos de cimento empilhados', en: 'Stacked concrete blocks' },
    },
    title: {
      pt: 'Fornecimento de Materiais de Construção',
      en: 'Construction Materials Supply',
    },
    summary: {
      pt: 'A nossa área estratégica principal.',
      en: 'Our main strategic area.',
    },
    description: {
      pt: 'O fornecimento de materiais de construção é o foco estratégico inicial da Companhia Ulemba e a base sobre a qual a empresa vai crescer.',
      en: 'The supply of construction materials is the initial strategic focus of Companhia Ulemba and the foundation on which the company will grow.',
    },
  },
  {
    id: 'logistics',
    status: 'published',
    icon: Truck,
    image: {
      src: '/images/site/transport.webp',
      alt: {
        pt: 'Retroescavadora transportada em camião',
        en: 'Backhoe loader transported on a truck',
      },
    },
    title: { pt: 'Logística', en: 'Logistics' },
    summary: { pt: 'Sector de actividade da empresa.', en: 'One of our business sectors.' },
    description: {
      pt: 'A Companhia Ulemba actua no sector da logística, complementando o fornecimento de materiais.',
      en: 'Companhia Ulemba operates in the logistics sector, complementing its materials supply.',
    },
  },
  {
    id: 'services',
    status: 'published',
    icon: BriefcaseBusiness,
    title: { pt: 'Prestação de Serviços', en: 'Services' },
    summary: { pt: 'Sector de actividade da empresa.', en: 'One of our business sectors.' },
    description: {
      pt: 'A Companhia Ulemba actua no sector de prestação de serviços. Contacte-nos para saber como podemos ajudar.',
      en: 'Companhia Ulemba operates in the services sector. Contact us to find out how we can help.',
    },
  },
];

import { BrickWall, Car, Ship, Wheat } from 'lucide-react';
import { ROUTES } from '@/routes/paths';
import type { BusinessArea } from '@/types/content';

/**
 * Business areas, in display order (source: company profile §6). To add a new area,
 * append an object here — the Home and Business Areas pages render it automatically.
 * Use `status: 'draft'` until the client confirms it.
 */
export const businessAreas: BusinessArea[] = [
  {
    id: 'construction-materials',
    status: 'published',
    primary: true,
    icon: BrickWall,
    href: ROUTES.materials,
    image: {
      src: '/images/site/gallery/blocks-curing-3.webp',
      alt: {
        pt: 'Fiadas de blocos de cimento em cura no estaleiro de Quissico',
        en: 'Rows of concrete blocks curing at the Quissico yard',
      },
    },
    title: {
      pt: 'Materiais de Construção',
      en: 'Construction Materials',
    },
    summary: {
      pt: 'Actividade principal: blocos de cimento e pavês.',
      en: 'Main activity: concrete blocks and pavers.',
    },
    description: {
      pt: 'Produção e comercialização de artefactos de cimento, nomeadamente blocos de cimento e pavês, destinados a obras de construção, vedação, pavimentação e organização de espaços exteriores.',
      en: 'Production and sale of cement products — concrete blocks and pavers — for construction, boundary walls, paving and outdoor areas.',
    },
  },
  {
    id: 'bakery',
    status: 'published',
    icon: Wheat,
    title: { pt: 'Panificação', en: 'Bakery' },
    summary: { pt: 'Outra área de actividade.', en: 'Another area of activity.' },
    description: {
      pt: 'Produção e comercialização de pão e outros produtos de padaria.',
      en: 'Production and sale of bread and other bakery products.',
    },
  },
  {
    id: 'rent-a-car',
    status: 'published',
    icon: Car,
    title: { pt: 'Rent-a-car', en: 'Car Rental' },
    summary: { pt: 'Outra área de actividade.', en: 'Another area of activity.' },
    description: {
      pt: 'Disponibilização de viaturas para aluguer, nos termos e condições do serviço.',
      en: 'Vehicles available for hire, under the terms and conditions of the service.',
    },
  },
  {
    id: 'import-export',
    status: 'published',
    icon: Ship,
    title: { pt: 'Importação e Exportação', en: 'Import and Export' },
    summary: { pt: 'Outra área de actividade.', en: 'Another area of activity.' },
    description: {
      pt: 'Operações de comércio internacional de bens, de acordo com os produtos, autorizações e procedimentos aplicáveis.',
      en: 'International trade in goods, in line with the products, permits and procedures that apply.',
    },
  },
];

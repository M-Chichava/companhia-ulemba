import {
  Boxes,
  BrickWall,
  Building,
  ClipboardCheck,
  ClipboardList,
  Factory,
  FileText,
  Grid3x3,
  Handshake,
  Info,
  Mountain,
  PackageCheck,
  Truck,
} from 'lucide-react';
import type { CatalogueItem, ImageAsset, TextBlock } from '@/types/content';
import type { Localized } from '@/types/i18n';
import { galleryImages } from './gallery';

/**
 * Products (source: company profile §7). Types, sizes, strength and colours are not
 * listed until the client supplies a confirmed technical table (CONTENT_REQUIRED.md).
 */
export const materialCategories: CatalogueItem[] = [
  {
    id: 'concrete-blocks',
    status: 'published',
    featured: true,
    icon: BrickWall,
    title: { pt: 'Blocos de cimento', en: 'Concrete blocks' },
    summary: {
      pt: 'Para construção e vedação.',
      en: 'For building and boundary walls.',
    },
    description: {
      pt: 'Produzimos e fornecemos blocos de cimento destinados a diferentes necessidades de construção. Consulte-nos sobre os tipos e dimensões disponíveis.',
      en: 'We produce and supply concrete blocks for a range of building needs. Ask us about the types and sizes available.',
    },
    image: {
      src: '/images/site/gallery/blocks-curing-2.webp',
      alt: {
        pt: 'Fiadas de blocos de cimento em cura no estaleiro',
        en: 'Rows of concrete blocks curing in the yard',
      },
    },
  },
  {
    id: 'pavers',
    status: 'published',
    featured: true,
    icon: Grid3x3,
    title: { pt: 'Pavês', en: 'Pavers' },
    summary: {
      pt: 'Para pavimentação de espaços exteriores.',
      en: 'For paving outdoor areas.',
    },
    description: {
      pt: 'Produzimos e fornecemos pavês para pavimentação de pátios, passeios, acessos, quintais e outros espaços exteriores. Consulte-nos sobre os modelos e cores disponíveis.',
      en: 'We produce and supply pavers for patios, pavements, driveways, yards and other outdoor areas. Ask us about the models and colours available.',
    },
    image: {
      src: '/images/site/gallery/pavers-stack-3.webp',
      alt: {
        pt: 'Pavês empilhados no estaleiro, prontos para fornecimento',
        en: 'Pavers stacked in the yard, ready for supply',
      },
    },
  },
];

/** Production capacity (profile §7.3): a nominal figure, always shown with its caveat. */
export const productionCapacity: { value: Localized; label: Localized; note: Localized } = {
  value: { pt: 'até 8.000', en: 'up to 8,000' },
  label: { pt: 'blocos por dia', en: 'blocks per day' },
  note: {
    pt: 'Capacidade nominal indicada pela empresa, sujeita à disponibilidade de matéria-prima, equipamentos, energia, mão-de-obra e às condições de produção.',
    en: 'Nominal capacity stated by the company, subject to the availability of raw materials, equipment, power and labour, and to production conditions.',
  },
};

/** How supply works (profile §8). */
export const supplyServices: CatalogueItem[] = [
  {
    id: 'orders',
    status: 'published',
    icon: ClipboardList,
    title: { pt: 'Encomendas à medida', en: 'Orders to specification' },
    summary: { pt: 'Conforme o acordado.', en: 'As agreed.' },
    description: {
      pt: 'Recepção e preparação de encomendas, conforme as especificações acordadas.',
      en: 'Orders taken and prepared to the agreed specifications.',
    },
  },
  {
    id: 'clients',
    status: 'published',
    icon: Building,
    title: { pt: 'Para todo o tipo de cliente', en: 'For every kind of client' },
    summary: { pt: 'Particulares e empresas.', en: 'Individuals and businesses.' },
    description: {
      pt: 'Fornecimento a clientes particulares, empreiteiros, empresas, revendedores e instituições.',
      en: 'Supply to private clients, contractors, companies, resellers and institutions.',
    },
  },
  {
    id: 'information',
    status: 'published',
    icon: Info,
    title: { pt: 'Informação ao cliente', en: 'Clear information' },
    summary: { pt: 'Antes de encomendar.', en: 'Before you order.' },
    description: {
      pt: 'Informação sobre produtos, quantidades disponíveis e condições de aquisição.',
      en: 'Information on products, available quantities and purchase conditions.',
    },
  },
  {
    id: 'volume',
    status: 'published',
    icon: Boxes,
    title: { pt: 'Quantidades acordadas', en: 'Agreed quantities' },
    summary: { pt: 'Conforme capacidade e stock.', en: 'Subject to capacity and stock.' },
    description: {
      pt: 'Fornecimento em quantidades acordadas, sujeito à capacidade de produção e ao stock.',
      en: 'Supply in agreed quantities, subject to production capacity and stock.',
    },
  },
];

/** Commercial conditions note (profile §8), shown with the services. */
export const supplyConditions: Localized = {
  pt: 'O transporte, a entrega na obra, o carregamento, os prazos de fornecimento, as formas de pagamento, os preços e a área geográfica de cobertura são confirmados caso a caso e comunicados ao cliente antes da aceitação da encomenda.',
  en: 'Transport, delivery to site, loading, lead times, payment methods, prices and the area covered are confirmed case by case and communicated to the client before the order is accepted.',
};

/** How an order works (derived from profile §8). */
export const supplyProcess: TextBlock[] = [
  {
    id: 'request',
    status: 'published',
    icon: FileText,
    title: { pt: 'Pedido', en: 'Request' },
    description: {
      pt: 'Indique o produto, as quantidades e o local da obra.',
      en: 'Tell us the product, quantities and site location.',
    },
  },
  {
    id: 'conditions',
    status: 'published',
    icon: Info,
    title: { pt: 'Condições', en: 'Conditions' },
    description: {
      pt: 'Informamos a disponibilidade, o preço, os prazos e as condições de fornecimento.',
      en: 'We confirm availability, price, lead time and supply conditions.',
    },
  },
  {
    id: 'acceptance',
    status: 'published',
    icon: Handshake,
    title: { pt: 'Aceitação', en: 'Acceptance' },
    description: {
      pt: 'A encomenda é aceite depois de acordadas as condições.',
      en: 'The order is accepted once the conditions are agreed.',
    },
  },
  {
    id: 'preparation',
    status: 'published',
    icon: Factory,
    title: { pt: 'Preparação', en: 'Preparation' },
    description: {
      pt: 'Preparamos a encomenda conforme as especificações acordadas.',
      en: 'We prepare the order to the agreed specifications.',
    },
  },
  {
    id: 'supply',
    status: 'published',
    icon: Truck,
    title: { pt: 'Fornecimento', en: 'Supply' },
    description: {
      pt: 'Fornecimento nas condições e no prazo acordados.',
      en: 'Supply on the agreed terms and timeline.',
    },
  },
];

/** Quality of the products supplied (profile §9). */
export const supplyQuality: TextBlock[] = [
  {
    id: 'raw-materials',
    status: 'published',
    icon: Mountain,
    title: { pt: 'Matérias-primas', en: 'Raw materials' },
    description: {
      pt: 'Selecção adequada das matérias-primas utilizadas na produção.',
      en: 'Careful selection of the raw materials used in production.',
    },
  },
  {
    id: 'production-control',
    status: 'published',
    icon: ClipboardCheck,
    title: { pt: 'Controlo da produção', en: 'Production control' },
    description: {
      pt: 'Controlo das etapas de produção e armazenamento correcto dos produtos.',
      en: 'Control of each production stage and correct storage of products.',
    },
  },
  {
    id: 'verification',
    status: 'published',
    icon: PackageCheck,
    title: { pt: 'Verificação', en: 'Verification' },
    description: {
      pt: 'Verificação dos produtos antes do fornecimento.',
      en: 'Products checked before they are supplied.',
    },
  },
];

/** Photos of the company's materials and operation. */
export const materialsMedia: { overview: ImageAsset; gallery: ImageAsset[] } = {
  overview: {
    src: '/images/site/pavers.webp',
    alt: { pt: 'Pavês empilhados prontos para entrega', en: 'Stacked pavers ready for delivery' },
  },
  gallery: galleryImages.filter((image) => image.featured),
};

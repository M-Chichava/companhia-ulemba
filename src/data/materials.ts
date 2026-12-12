import {
  Blocks,
  BrickWall,
  Building,
  CircleCheck,
  ClipboardList,
  FileText,
  Hammer,
  Handshake,
  Layers,
  Mountain,
  PaintBucket,
  PhoneCall,
  Plug,
  Trees,
  Truck,
  Wrench,
} from 'lucide-react';
import type { CatalogueItem, ImageAsset, TextBlock } from '@/types/content';

/**
 * Construction material categories.
 * ⚠ All entries are PROPOSALS (`draft`) — switch to `published` only once the
 * client confirms they supply that category. Drafts never appear in production.
 */
export const materialCategories: CatalogueItem[] = [
  {
    id: 'cement-aggregates',
    status: 'draft',
    featured: true,
    icon: Mountain,
    title: { pt: 'Cimento e agregados', en: 'Cement and aggregates' },
    summary: { pt: 'Cimento, areia, brita e pedra.', en: 'Cement, sand, gravel and stone.' },
    description: {
      pt: 'Materiais de base para betão, argamassas e fundações.',
      en: 'Base materials for concrete, mortar and foundations.',
    },
  },
  {
    id: 'steel',
    status: 'draft',
    featured: true,
    icon: Layers,
    title: { pt: 'Ferro e aço', en: 'Iron and steel' },
    summary: {
      pt: 'Varão, malha electrossoldada e perfis metálicos.',
      en: 'Rebar, welded mesh and steel sections.',
    },
    description: {
      pt: 'Aço para estruturas de betão armado e construção metálica.',
      en: 'Steel for reinforced concrete structures and metal construction.',
    },
  },
  {
    id: 'blocks',
    status: 'draft',
    featured: true,
    icon: BrickWall,
    title: { pt: 'Blocos, tijolos e pavimentos', en: 'Blocks, bricks and paving' },
    summary: {
      pt: 'Blocos de cimento, tijolos e pavês.',
      en: 'Concrete blocks, bricks and pavers.',
    },
    description: {
      pt: 'Elementos de alvenaria e pavimentação para todo o tipo de obra.',
      en: 'Masonry and paving elements for every type of project.',
    },
  },
  {
    id: 'roofing-timber',
    status: 'draft',
    icon: Trees,
    title: { pt: 'Madeira e coberturas', en: 'Timber and roofing' },
    summary: {
      pt: 'Madeira, chapas de cobertura e acessórios.',
      en: 'Timber, roofing sheets and accessories.',
    },
    description: {
      pt: 'Materiais para estruturas de cobertura, cofragem e carpintaria.',
      en: 'Materials for roof structures, formwork and carpentry.',
    },
  },
  {
    id: 'plumbing',
    status: 'draft',
    icon: Wrench,
    title: { pt: 'Canalização e saneamento', en: 'Plumbing and sanitation' },
    summary: {
      pt: 'Tubagens, acessórios e louça sanitária.',
      en: 'Pipes, fittings and sanitary ware.',
    },
    description: {
      pt: 'Soluções para redes de água, esgoto e instalações sanitárias.',
      en: 'Solutions for water supply, drainage and sanitary installations.',
    },
  },
  {
    id: 'electrical',
    status: 'draft',
    icon: Plug,
    title: { pt: 'Material eléctrico', en: 'Electrical supplies' },
    summary: {
      pt: 'Cabos, quadros, tomadas e iluminação.',
      en: 'Cables, distribution boards, sockets and lighting.',
    },
    description: {
      pt: 'Material para instalações eléctricas residenciais e comerciais.',
      en: 'Supplies for residential and commercial electrical installations.',
    },
  },
  {
    id: 'finishes',
    status: 'draft',
    icon: PaintBucket,
    title: { pt: 'Tintas e acabamentos', en: 'Paints and finishes' },
    summary: {
      pt: 'Tintas, revestimentos cerâmicos e impermeabilização.',
      en: 'Paints, ceramic tiles and waterproofing.',
    },
    description: {
      pt: 'Produtos para acabamentos interiores e exteriores.',
      en: 'Products for interior and exterior finishes.',
    },
  },
  {
    id: 'hardware',
    status: 'draft',
    icon: Hammer,
    title: { pt: 'Ferragens e ferramentas', en: 'Hardware and tools' },
    summary: {
      pt: 'Ferragens, fixações, ferramentas e EPI.',
      en: 'Hardware, fasteners, tools and PPE.',
    },
    description: {
      pt: 'Tudo o que a obra precisa no dia-a-dia, incluindo equipamento de protecção individual.',
      en: 'Everything a site needs day to day, including personal protective equipment.',
    },
  },
];

/** Supply services around the materials. ⚠ Proposed — confirm with client. */
export const supplyServices: CatalogueItem[] = [
  {
    id: 'site-delivery',
    status: 'draft',
    icon: Truck,
    title: { pt: 'Entrega em obra', en: 'On-site delivery' },
    summary: { pt: 'Transporte até ao local da obra.', en: 'Transport to your site.' },
    description: {
      pt: 'Entregamos os materiais directamente no local da obra, conforme o planeamento acordado.',
      en: 'We deliver materials directly to your site, according to the agreed schedule.',
    },
  },
  {
    id: 'bill-of-quantities',
    status: 'draft',
    icon: FileText,
    title: { pt: 'Cotação por lista de materiais', en: 'Quotes from your materials list' },
    summary: {
      pt: 'Envie a lista ou o mapa de quantidades.',
      en: 'Send your list or bill of quantities.',
    },
    description: {
      pt: 'Preparamos uma cotação completa a partir da sua lista de materiais ou mapa de quantidades.',
      en: 'We prepare a complete quote from your materials list or bill of quantities.',
    },
  },
  {
    id: 'b2b',
    status: 'draft',
    icon: Building,
    title: { pt: 'Fornecimento a empresas', en: 'Supply to businesses' },
    summary: {
      pt: 'Empreiteiros, promotores e instituições.',
      en: 'Contractors, developers and institutions.',
    },
    description: {
      pt: 'Fornecimento regular e programado para empresas de construção e projectos de maior dimensão.',
      en: 'Regular, scheduled supply for construction companies and larger projects.',
    },
  },
];

/** How an order works. ⚠ Proposed — confirm with client. */
export const supplyProcess: TextBlock[] = [
  {
    id: 'request',
    status: 'draft',
    icon: ClipboardList,
    title: { pt: 'Pedido', en: 'Request' },
    description: {
      pt: 'Envie a lista de materiais, quantidades e local de entrega.',
      en: 'Send your materials list, quantities and delivery location.',
    },
  },
  {
    id: 'quote',
    status: 'draft',
    icon: FileText,
    title: { pt: 'Cotação', en: 'Quote' },
    description: {
      pt: 'Recebe uma cotação detalhada com preços e prazos de entrega.',
      en: 'Receive a detailed quote with prices and delivery times.',
    },
  },
  {
    id: 'confirmation',
    status: 'draft',
    icon: Handshake,
    title: { pt: 'Confirmação', en: 'Confirmation' },
    description: {
      pt: 'Confirmação da encomenda e agendamento da entrega.',
      en: 'Order confirmation and delivery scheduling.',
    },
  },
  {
    id: 'delivery',
    status: 'draft',
    icon: Truck,
    title: { pt: 'Entrega', en: 'Delivery' },
    description: {
      pt: 'Os materiais são entregues no local e na data acordados.',
      en: 'Materials are delivered at the agreed place and date.',
    },
  },
  {
    id: 'follow-up',
    status: 'draft',
    icon: PhoneCall,
    title: { pt: 'Acompanhamento', en: 'Follow-up' },
    description: {
      pt: 'Apoio contínuo para novas encomendas e reposições.',
      en: 'Ongoing support for new orders and restocking.',
    },
  },
];

/** Quality commitments for the materials supplied. ⚠ Proposed — confirm with client. */
export const supplyQuality: TextBlock[] = [
  {
    id: 'materials',
    status: 'draft',
    icon: CircleCheck,
    title: { pt: 'Materiais de qualidade', en: 'Quality materials' },
    description: {
      pt: 'Trabalhamos com fornecedores seleccionados e materiais adequados a cada aplicação.',
      en: 'We work with selected suppliers and materials suited to each application.',
    },
  },
  {
    id: 'handling',
    status: 'draft',
    icon: Blocks,
    title: { pt: 'Armazenamento e transporte', en: 'Storage and transport' },
    description: {
      pt: 'Manuseamento e transporte cuidadosos para que os materiais cheguem em boas condições.',
      en: 'Careful handling and transport so materials arrive in good condition.',
    },
  },
  {
    id: 'reliability',
    status: 'draft',
    icon: Truck,
    title: { pt: 'Cumprimento de prazos', en: 'On-time delivery' },
    description: {
      pt: 'Entregas planeadas de acordo com o ritmo da sua obra.',
      en: 'Deliveries planned around the pace of your project.',
    },
  },
];

/** Photos of the company's materials and operation (processed from the client's originals in assets-src/images). */
export const materialsMedia: { overview: ImageAsset; gallery: ImageAsset[] } = {
  overview: {
    src: '/images/site/pavers.webp',
    alt: { pt: 'Pavês empilhados prontos para entrega', en: 'Stacked pavers ready for delivery' },
  },
  gallery: [
    {
      src: '/images/site/gallery/block-machine.webp',
      alt: { pt: 'Máquina de produção de blocos', en: 'Block-making machine' },
    },
    {
      src: '/images/site/gallery/block-yard.webp',
      alt: {
        pt: 'Blocos de cimento em cura no estaleiro',
        en: 'Concrete blocks curing in the yard',
      },
    },
    {
      src: '/images/site/gallery/blocks-stack.webp',
      alt: { pt: 'Blocos de cimento empilhados', en: 'Stacked concrete blocks' },
    },
    {
      src: '/images/site/gallery/pavers-yard.webp',
      alt: { pt: 'Pavês empilhados no estaleiro', en: 'Pavers stacked in the yard' },
    },
    {
      src: '/images/site/gallery/paver-detail.webp',
      alt: { pt: 'Detalhe de um pavê', en: 'Close-up of a paver' },
    },
    {
      src: '/images/site/gallery/transport.webp',
      alt: { pt: 'Transporte de equipamento em camião', en: 'Equipment transported by truck' },
    },
  ],
};

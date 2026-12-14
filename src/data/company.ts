import {
  Award,
  BadgeCheck,
  Boxes,
  Briefcase,
  Building2,
  Car,
  ClipboardList,
  Factory,
  Handshake,
  HardHat,
  Headset,
  Landmark,
  Leaf,
  Lightbulb,
  Scale,
  ShieldCheck,
  Ship,
  Store,
  User,
  Users,
  Wallet,
  Warehouse,
  Wheat,
} from 'lucide-react';
import type { IconLabel, ImageAsset, Publishable, Statement, TextBlock } from '@/types/content';
import type { Localized } from '@/types/i18n';

/**
 * Corporate content. Source: the company profile ("Perfil Institucional",
 * public/files/companhia-ulemba-perfil-institucional.pdf). Everything with `status: 'draft'` is PROPOSED copy that
 * must be confirmed by the client before it is published — see CONTENT_REQUIRED.md.
 */
export const company: {
  name: string;
  /** Registration details (source: company profile). */
  legal: {
    name: string;
    nuit: string;
    commercialRegistry: string;
    /** Date of incorporation, ISO. */
    founded: string;
    shareCapital: Localized;
  };
  administrator: { name: string; role: Localized };
  tagline: Localized;
  intro: Localized;
  overview: Localized[];
  /** Headline figures for the home page and About. */
  keyFacts: { id: string; value: Localized; label: Localized }[];
  /** Message from the Administration, one entry per paragraph. */
  message: (Statement & { id: string })[];
  /** Company history, one entry per paragraph (null shows a placeholder). */
  history: Localized[] | null;
  mission: Statement;
  vision: Statement;
  values: TextBlock[];
  differentiators: TextBlock[];
  commitments: TextBlock[];
  qualityHealthSafety: TextBlock[];
  objectives: TextBlock[];
  /** Organisational structure: administration, core functions and other activities. */
  structure: { management: IconLabel; functions: IconLabel[]; activities: IconLabel[] };
  /** Who the company serves (profile §11). */
  clientsIntro: Localized;
  clientSegments: IconLabel[];
  /**
   * Reference clients and partners, shown as a logo wall. Add one only with the
   * client's written permission (profile §11). Logos go in /public/images/partners/.
   */
  partners: { id: string; name: string; logo?: ImageAsset; url?: string }[];
  /** Company profile for download, under /public (shown on About once published). */
  profilePdf: Publishable & { file: string };
  images: { overview: ImageAsset | null; about: ImageAsset | null };
} = {
  name: 'Companhia Ulemba',

  legal: {
    name: 'Companhia Ulemba, Sociedade Unipessoal, Lda.',
    nuit: '401367101',
    commercialRegistry: '101678695',
    founded: '2022-01-07',
    shareCapital: { pt: '1.000.000,00 MT', en: 'MZN 1,000,000.00' },
  },

  administrator: {
    name: 'Ardito Luís Ulemba',
    role: { pt: 'Administrador', en: 'Administrator' },
  },

  tagline: {
    pt: 'Servimos com rigor. Entregamos com confiança.',
    en: 'We serve with rigour. We deliver with confidence.',
  },

  intro: {
    pt: 'Empresa moçambicana de produção e fornecimento de blocos de cimento e pavês, com estaleiro em Quissico, Distrito de Zavala.',
    en: 'A Mozambican company producing and supplying concrete blocks and pavers from its yard in Quissico, Zavala District.',
  },

  overview: [
    {
      pt: 'A Companhia Ulemba, Sociedade Unipessoal, Lda. é uma empresa moçambicana, constituída em 07 de Janeiro de 2022, com um capital social de 1.000.000,00 MT, que desenvolve actividades empresariais em diferentes áreas. A sua actividade de maior destaque é a produção e comercialização de materiais de construção, com especial enfoque em blocos de cimento e pavês.',
      en: 'Companhia Ulemba, Sociedade Unipessoal, Lda. is a Mozambican company, incorporated on 7 January 2022 with a share capital of MZN 1,000,000.00, that operates in several business areas. Its leading activity is the production and sale of construction materials, with a particular focus on concrete blocks and pavers.',
    },
    {
      pt: 'A produção é desenvolvida no estaleiro localizado na Vila de Quissico, Distrito de Zavala, Província de Inhambane. Procuramos servir construtores, empreiteiros, revendedores, instituições e clientes particulares, respondendo às necessidades de obras de construção, reabilitação e pavimentação.',
      en: 'Production takes place at our yard in Quissico, Zavala District, Inhambane Province. We aim to serve builders, contractors, resellers, institutions and private clients, meeting the needs of construction, rehabilitation and paving works.',
    },
    {
      pt: 'Para além dos materiais de construção, a Companhia Ulemba actua nas áreas de panificação, rent-a-car e importação e exportação.',
      en: 'Beyond construction materials, Companhia Ulemba is also active in baking, car rental, and import and export.',
    },
  ],

  keyFacts: [
    {
      id: 'founded',
      value: { pt: '2022', en: '2022' },
      label: { pt: 'Ano de constituição', en: 'Year founded' },
    },
    {
      id: 'capacity',
      value: { pt: '8.000', en: '8,000' },
      label: { pt: 'Blocos por dia (capacidade nominal)', en: 'Blocks per day (nominal capacity)' },
    },
    {
      id: 'yard',
      value: { pt: 'Quissico', en: 'Quissico' },
      label: { pt: 'Estaleiro de produção, Zavala', en: 'Production yard, Zavala' },
    },
  ],

  message: [
    {
      id: 'p1',
      status: 'published',
      text: {
        pt: 'Na Companhia Ulemba acreditamos que o crescimento de uma empresa se constrói com trabalho, responsabilidade, disciplina e compromisso com os clientes. É com esse princípio que desenvolvemos a nossa actividade no sector dos materiais de construção, com destaque para a produção e o fornecimento de blocos de cimento e pavês.',
        en: 'At Companhia Ulemba we believe that a company grows through work, responsibility, discipline and commitment to its clients. This is the principle behind our work in the construction materials sector, with a focus on the production and supply of concrete blocks and pavers.',
      },
    },
    {
      id: 'p2',
      status: 'published',
      text: {
        pt: 'A partir do nosso estaleiro em Quissico, no Distrito de Zavala, procuramos contribuir para a realização de projectos de construção e melhoria de infra-estruturas, mantendo uma relação de confiança com clientes, fornecedores, colaboradores e parceiros. Continuaremos empenhados em melhorar os nossos processos, reforçar a capacidade de produção e prestar um serviço cada vez mais organizado e eficiente.',
        en: 'From our yard in Quissico, Zavala District, we seek to contribute to construction projects and better infrastructure, while maintaining a relationship of trust with clients, suppliers, employees and partners. We remain committed to improving our processes, strengthening our production capacity and providing an ever more organised and efficient service.',
      },
    },
    {
      id: 'p3',
      status: 'published',
      text: {
        pt: 'A todos os que depositam a sua confiança na Companhia Ulemba, o nosso agradecimento.',
        en: 'To everyone who places their trust in Companhia Ulemba, thank you.',
      },
    },
  ],

  history: [
    {
      pt: 'Constituída em 07 de Janeiro de 2022, a Companhia Ulemba foi criada com o objectivo de desenvolver iniciativas empresariais e explorar oportunidades de negócio em Moçambique. Ao longo do seu percurso, a empresa esteve ligada à panificação e alargou a sua actuação a outras áreas, incluindo os serviços de rent-a-car, importação e exportação e o sector dos materiais de construção.',
      en: 'Incorporated on 7 January 2022, Companhia Ulemba was created to develop business initiatives and pursue opportunities in Mozambique. Along the way the company has been involved in baking and has extended its activity to other areas, including car rental, import and export, and the construction materials sector.',
    },
    {
      pt: 'Actualmente, a produção e o fornecimento de blocos de cimento e pavês constituem a principal actividade da empresa. A Companhia Ulemba pretende consolidar a actividade do estaleiro de Quissico e ampliar, de forma progressiva e sustentável, a sua capacidade de resposta ao mercado.',
      en: 'Today, the production and supply of concrete blocks and pavers is the company’s main activity. Companhia Ulemba intends to consolidate the work of its Quissico yard and to expand, progressively and sustainably, its capacity to serve the market.',
    },
  ],

  mission: {
    status: 'published',
    text: {
      pt: 'Produzir e fornecer materiais de construção, com destaque para blocos de cimento e pavês, procurando assegurar qualidade, responsabilidade e atendimento adequado às necessidades dos clientes.',
      en: 'To produce and supply construction materials, especially concrete blocks and pavers, ensuring quality, responsibility and service suited to our clients’ needs.',
    },
  },

  vision: {
    status: 'published',
    text: {
      pt: 'Ser uma empresa reconhecida em Zavala e na Província de Inhambane pela confiança, qualidade dos produtos, capacidade de produção e contribuição para o desenvolvimento do sector da construção.',
      en: 'To be a company recognised in Zavala and across Inhambane Province for trust, product quality, production capacity and its contribution to the construction sector.',
    },
  },

  values: [
    {
      id: 'quality',
      status: 'published',
      icon: Award,
      title: { pt: 'Qualidade', en: 'Quality' },
      description: {
        pt: 'Qualidade e melhoria contínua.',
        en: 'Quality and continuous improvement.',
      },
    },
    {
      id: 'ethics',
      status: 'published',
      icon: Scale,
      title: { pt: 'Ética', en: 'Ethics' },
      description: {
        pt: 'Honestidade, transparência e ética nas relações comerciais.',
        en: 'Honesty, transparency and ethics in business relationships.',
      },
    },
    {
      id: 'commitment',
      status: 'published',
      icon: Handshake,
      title: { pt: 'Compromisso', en: 'Commitment' },
      description: {
        pt: 'Compromisso com os clientes e cumprimento dos acordos.',
        en: 'Commitment to our clients and honouring our agreements.',
      },
    },
    {
      id: 'responsibility',
      status: 'published',
      icon: BadgeCheck,
      title: { pt: 'Responsabilidade', en: 'Responsibility' },
      description: {
        pt: 'Responsabilidade, profissionalismo e disciplina.',
        en: 'Responsibility, professionalism and discipline.',
      },
    },
    {
      id: 'respect',
      status: 'published',
      icon: Users,
      title: { pt: 'Respeito', en: 'Respect' },
      description: {
        pt: 'Respeito pelos colaboradores, fornecedores, parceiros e comunidades.',
        en: 'Respect for employees, suppliers, partners and communities.',
      },
    },
    {
      id: 'safety',
      status: 'published',
      icon: HardHat,
      title: { pt: 'Segurança e recursos', en: 'Safety and resources' },
      description: {
        pt: 'Uso responsável dos recursos e atenção à segurança no trabalho.',
        en: 'Responsible use of resources and attention to safety at work.',
      },
    },
  ],

  differentiators: [
    {
      id: 'own-production',
      status: 'published',
      icon: Factory,
      title: { pt: 'Produção própria', en: 'Our own production' },
      description: {
        pt: 'Produzimos os nossos blocos de cimento e pavês no estaleiro de Quissico, no Distrito de Zavala.',
        en: 'We make our own concrete blocks and pavers at our yard in Quissico, Zavala District.',
      },
    },
    {
      id: 'capacity',
      status: 'published',
      icon: Boxes,
      title: { pt: 'Capacidade de produção', en: 'Production capacity' },
      description: {
        pt: 'Capacidade nominal de até 8.000 blocos por dia, sujeita às condições de produção.',
        en: 'Nominal capacity of up to 8,000 blocks a day, subject to production conditions.',
      },
    },
    {
      id: 'orders',
      status: 'published',
      icon: ClipboardList,
      title: { pt: 'Encomendas à medida', en: 'Orders to specification' },
      description: {
        pt: 'Recebemos e preparamos encomendas conforme as especificações acordadas com cada cliente.',
        en: 'We take and prepare orders to the specifications agreed with each client.',
      },
    },
  ],

  commitments: [
    {
      id: 'clients',
      status: 'draft',
      icon: Handshake,
      title: { pt: 'Com os clientes', en: 'To our clients' },
      description: {
        pt: 'Cumprir prazos, preços e especificações acordadas.',
        en: 'Meet agreed deadlines, prices and specifications.',
      },
    },
    {
      id: 'people',
      status: 'draft',
      icon: Users,
      title: { pt: 'Com as pessoas', en: 'To our people' },
      description: {
        pt: 'Garantir condições de trabalho seguras e promover o desenvolvimento profissional.',
        en: 'Ensure safe working conditions and promote professional development.',
      },
    },
    {
      id: 'community',
      status: 'draft',
      icon: Leaf,
      title: { pt: 'Com a comunidade e o ambiente', en: 'To the community and environment' },
      description: {
        pt: 'Reduzir desperdícios e respeitar as comunidades locais.',
        en: 'Reduce waste and respect local communities.',
      },
    },
  ],

  qualityHealthSafety: [
    {
      id: 'quality',
      status: 'published',
      icon: Award,
      title: { pt: 'Qualidade', en: 'Quality' },
      description: {
        pt: 'Processos orientados para a selecção adequada de matérias-primas, o controlo das etapas de produção, o armazenamento correcto e a verificação dos produtos antes do fornecimento.',
        en: 'Processes geared to the right choice of raw materials, control of each production stage, correct storage and checking products before supply.',
      },
    },
    {
      id: 'health-safety',
      status: 'published',
      icon: ShieldCheck,
      title: { pt: 'Segurança no estaleiro', en: 'Safety at the yard' },
      description: {
        pt: 'Procedimentos de segurança no estaleiro, utilização adequada de equipamentos de protecção individual e organização das áreas de trabalho.',
        en: 'Safety procedures at the yard, proper use of personal protective equipment and well-organised work areas.',
      },
    },
    {
      id: 'environment',
      status: 'published',
      icon: Leaf,
      title: { pt: 'Ambiente', en: 'Environment' },
      description: {
        pt: 'Gestão responsável de resíduos e uso responsável dos recursos.',
        en: 'Responsible waste management and use of resources.',
      },
    },
  ],

  objectives: [
    {
      id: 'consolidate',
      status: 'published',
      icon: Factory,
      title: { pt: 'Consolidar o estaleiro', en: 'Consolidate the yard' },
      description: {
        pt: 'Consolidar a actividade do estaleiro de Quissico e ampliar, de forma progressiva e sustentável, a capacidade de resposta ao mercado.',
        en: 'Consolidate the work of the Quissico yard and expand, progressively and sustainably, our capacity to serve the market.',
      },
    },
    {
      id: 'expand',
      status: 'draft',
      icon: Lightbulb,
      title: { pt: 'Diversificar', en: 'Diversify' },
      description: {
        pt: 'Alargar progressivamente a actividade a novas áreas de negócio.',
        en: 'Progressively extend our activity into new business areas.',
      },
    },
    {
      id: 'processes',
      status: 'draft',
      icon: ClipboardList,
      title: { pt: 'Excelência operacional', en: 'Operational excellence' },
      description: {
        pt: 'Implementar processos de gestão de qualidade, saúde e segurança.',
        en: 'Implement quality, health and safety management processes.',
      },
    },
  ],

  structure: {
    management: {
      id: 'management',
      icon: Briefcase,
      title: { pt: 'Sócio único e Administração', en: 'Sole shareholder and Administration' },
    },
    functions: [
      {
        id: 'production',
        icon: Factory,
        title: { pt: 'Produção — blocos de cimento e pavês', en: 'Production — blocks and pavers' },
      },
      {
        id: 'sales',
        icon: Headset,
        title: {
          pt: 'Área Comercial e Atendimento ao Cliente',
          en: 'Sales and Customer Service',
        },
      },
      {
        id: 'supply',
        icon: Warehouse,
        title: {
          pt: 'Aprovisionamento, Armazenamento e Logística',
          en: 'Procurement, Storage and Logistics',
        },
      },
      {
        id: 'finance',
        icon: Wallet,
        title: { pt: 'Administração e Finanças', en: 'Administration and Finance' },
      },
    ],
    activities: [
      { id: 'bakery', icon: Wheat, title: { pt: 'Panificação', en: 'Bakery' } },
      { id: 'rent-a-car', icon: Car, title: { pt: 'Rent-a-car', en: 'Car rental' } },
      {
        id: 'import-export',
        icon: Ship,
        title: { pt: 'Importação e Exportação', en: 'Import and Export' },
      },
    ],
  },

  clientsIntro: {
    pt: 'A Companhia Ulemba dirige a sua oferta a clientes particulares, construtores, empreiteiros, empresas de construção, revendedores de materiais, instituições públicas e privadas e outros agentes económicos que necessitem de materiais para construção e pavimentação.',
    en: 'Companhia Ulemba serves private clients, builders, contractors, construction companies, materials resellers, public and private institutions and any other business that needs materials for construction and paving.',
  },

  clientSegments: [
    { id: 'private', icon: User, title: { pt: 'Clientes particulares', en: 'Private clients' } },
    {
      id: 'builders',
      icon: HardHat,
      title: { pt: 'Construtores e empreiteiros', en: 'Builders and contractors' },
    },
    {
      id: 'construction-companies',
      icon: Building2,
      title: { pt: 'Empresas de construção', en: 'Construction companies' },
    },
    {
      id: 'resellers',
      icon: Store,
      title: { pt: 'Revendedores de materiais', en: 'Materials resellers' },
    },
    {
      id: 'institutions',
      icon: Landmark,
      title: { pt: 'Instituições públicas e privadas', en: 'Public and private institutions' },
    },
  ],

  partners: [],

  profilePdf: {
    // Draft: the current PDF still has "A confirmar pela Administração" and "[inserir …]"
    // placeholders. Publish once the client sends the final version.
    status: 'draft',
    file: '/files/companhia-ulemba-perfil-institucional.pdf',
  },
  images: {
    overview: {
      src: '/images/site/block-yard.webp',
      alt: {
        pt: 'Blocos de cimento em cura no estaleiro da Companhia Ulemba',
        en: 'Concrete blocks curing in the Companhia Ulemba yard',
      },
    },
    about: {
      src: '/images/site/gallery/block-press.webp',
      alt: {
        pt: 'Máquina de produção de blocos no estaleiro de Quissico',
        en: 'Block-making machine at the Quissico yard',
      },
    },
  },
};

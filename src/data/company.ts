import {
  Award,
  Boxes,
  ClipboardList,
  Eye,
  Handshake,
  Leaf,
  Lightbulb,
  ShieldCheck,
  Target,
  Truck,
  Users,
} from 'lucide-react';
import type { ImageAsset, Statement, TextBlock } from '@/types/content';
import type { Localized } from '@/types/i18n';

/**
 * Corporate content. Everything with `status: 'draft'` is PROPOSED copy that
 * must be confirmed by the client before it is published — see CONTENT_REQUIRED.md.
 */
export const company: {
  name: string;
  /** Registration details (source: company profile). */
  legal: { name: string; nuit: string; commercialRegistry: string };
  tagline: Localized;
  intro: Localized;
  overview: Localized[];
  /** Company history — not provided yet (null shows a placeholder). */
  history: Localized[] | null;
  mission: Statement;
  vision: Statement;
  values: TextBlock[];
  differentiators: TextBlock[];
  commitments: TextBlock[];
  qualityHealthSafety: TextBlock[];
  objectives: TextBlock[];
  images: { overview: ImageAsset | null; about: ImageAsset | null };
} = {
  name: 'Companhia Ulemba',

  legal: {
    name: 'Companhia Ulemba Sociedade Unipessoal, Lda',
    nuit: '401367101',
    commercialRegistry: '101678695',
  },

  tagline: {
    pt: 'Servimos com rigor. Entregamos com confiança.',
    en: 'We serve with rigour. We deliver with confidence.',
  },

  intro: {
    pt: 'Empresa 100% moçambicana de prestação de serviços, comércio e logística, sediada em Maputo.',
    en: 'A 100% Mozambican services, trading and logistics company based in Maputo.',
  },

  overview: [
    {
      pt: 'A Companhia Ulemba Sociedade Unipessoal, Lda é uma empresa 100% moçambicana, legalmente constituída e sediada na Cidade de Maputo, que actua no sector de prestação de serviços, comércio e logística, com um capital social de 1.000.000,00 MT (um milhão de meticais).',
      en: 'Companhia Ulemba Sociedade Unipessoal, Lda is a 100% Mozambican company, legally incorporated and headquartered in Maputo City, operating in the services, trading and logistics sector, with a share capital of MZN 1,000,000.00 (one million meticais).',
    },
    {
      pt: 'Numa fase inicial, a nossa actividade concentra-se no fornecimento de materiais de construção.',
      en: 'In its initial phase, our activity is focused on the supply of construction materials.',
    },
    {
      pt: 'Propomo-nos fornecer cada obra com materiais adequados, preços transparentes e entregas pontuais, construindo relações de confiança duradouras com os nossos clientes e parceiros.',
      en: 'We set out to supply every project with the right materials, transparent pricing and punctual deliveries, building lasting relationships of trust with our clients and partners.',
    },
  ],

  history: null,

  mission: {
    status: 'draft',
    text: {
      pt: 'Fornecer materiais de construção com qualidade, preço justo e cumprimento de prazos, contribuindo para o desenvolvimento das comunidades onde actuamos.',
      en: 'To supply construction materials with quality, fair pricing and on-time delivery, contributing to the development of the communities where we operate.',
    },
  },

  vision: {
    status: 'draft',
    text: {
      pt: 'Ser reconhecida como uma empresa moçambicana de referência em serviços, comércio e logística, pela fiabilidade e pela confiança dos seus clientes.',
      en: 'To be recognised as a leading Mozambican services, trading and logistics company, for its reliability and the trust of its clients.',
    },
  },

  values: [
    {
      id: 'integrity',
      status: 'draft',
      icon: Handshake,
      title: { pt: 'Integridade', en: 'Integrity' },
      description: {
        pt: 'Actuamos com ética, transparência e responsabilidade em todas as relações.',
        en: 'We act with ethics, transparency and accountability in every relationship.',
      },
    },
    {
      id: 'reliability',
      status: 'draft',
      icon: Truck,
      title: { pt: 'Fiabilidade', en: 'Reliability' },
      description: {
        pt: 'Cumprimos prazos de entrega e quantidades acordadas.',
        en: 'We meet agreed delivery dates and quantities.',
      },
    },
    {
      id: 'quality',
      status: 'draft',
      icon: Award,
      title: { pt: 'Qualidade', en: 'Quality' },
      description: {
        pt: 'Materiais adequados a cada aplicação, de fornecedores seleccionados.',
        en: 'Materials suited to each application, from selected suppliers.',
      },
    },
    {
      id: 'commitment',
      status: 'draft',
      icon: Target,
      title: { pt: 'Compromisso', en: 'Commitment' },
      description: {
        pt: 'Cumprimos o que prometemos — em prazo, preço e qualidade.',
        en: 'We deliver what we promise — on time, on price and to standard.',
      },
    },
  ],

  differentiators: [
    {
      id: 'range',
      status: 'draft',
      icon: Boxes,
      title: { pt: 'Um só fornecedor', en: 'One supplier' },
      description: {
        pt: 'Diversas categorias de materiais reunidas numa única cotação.',
        en: 'Multiple material categories combined in a single quote.',
      },
    },
    {
      id: 'transparency',
      status: 'draft',
      icon: Eye,
      title: { pt: 'Transparência', en: 'Transparency' },
      description: {
        pt: 'Cotações claras e comunicação regular com o cliente.',
        en: 'Clear quotes and regular communication with the client.',
      },
    },
    {
      id: 'delivery',
      status: 'draft',
      icon: Truck,
      title: { pt: 'Entrega em obra', en: 'Delivered to site' },
      description: {
        pt: 'Materiais entregues no local, ao ritmo da sua obra.',
        en: 'Materials delivered to your site, at the pace of your project.',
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
      status: 'draft',
      icon: Award,
      title: { pt: 'Qualidade', en: 'Quality' },
      description: {
        pt: 'Verificação dos materiais antes de cada entrega.',
        en: 'Materials checked before every delivery.',
      },
    },
    {
      id: 'health-safety',
      status: 'draft',
      icon: ShieldCheck,
      title: { pt: 'Saúde e segurança', en: 'Health and safety' },
      description: {
        pt: 'Procedimentos seguros de carga, transporte e descarga, e formação das equipas.',
        en: 'Safe loading, transport and unloading procedures, and team training.',
      },
    },
    {
      id: 'environment',
      status: 'draft',
      icon: Leaf,
      title: { pt: 'Ambiente', en: 'Environment' },
      description: {
        pt: 'Gestão responsável de embalagens e resíduos, e logística eficiente.',
        en: 'Responsible packaging and waste management, and efficient logistics.',
      },
    },
  ],

  objectives: [
    {
      id: 'consolidate',
      status: 'draft',
      icon: Boxes,
      title: { pt: 'Consolidar o fornecimento', en: 'Consolidate supply' },
      description: {
        pt: 'Afirmar a Companhia Ulemba como fornecedor fiável de materiais de construção.',
        en: 'Establish Companhia Ulemba as a reliable supplier of construction materials.',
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

  images: {
    overview: {
      src: '/images/site/block-yard.webp',
      alt: {
        pt: 'Blocos de cimento em cura no estaleiro da Companhia Ulemba',
        en: 'Concrete blocks curing in the Companhia Ulemba yard',
      },
    },
    about: {
      src: '/images/site/block-machine.webp',
      alt: {
        pt: 'Máquina de produção de blocos em funcionamento',
        en: 'Block-making machine in operation',
      },
    },
  },
};

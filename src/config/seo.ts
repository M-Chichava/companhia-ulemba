import type { RouteKey } from '@/routes/paths';
import type { Localized } from '@/types/i18n';

export interface PageSeo {
  title: Localized;
  description: Localized;
}

/** Unique title and meta description per page. The site name is appended automatically. */
export const PAGE_SEO: Record<RouteKey | 'notFound', PageSeo> = {
  home: {
    title: {
      pt: 'Blocos de Cimento e Pavês',
      en: 'Concrete Blocks and Pavers',
    },
    description: {
      pt: 'Companhia Ulemba: produção e fornecimento de blocos de cimento e pavês no estaleiro de Quissico, Zavala (Inhambane). Peça uma cotação.',
      en: 'Companhia Ulemba produces and supplies concrete blocks and pavers from its yard in Quissico, Zavala (Inhambane, Mozambique). Request a quote.',
    },
  },
  about: {
    title: { pt: 'Sobre Nós', en: 'About Us' },
    description: {
      pt: 'Conheça a Companhia Ulemba: mensagem da Administração, história, missão, visão, valores, estrutura organizacional e clientes.',
      en: 'Get to know Companhia Ulemba: message from the Administration, history, mission, vision, values, organisation and clients.',
    },
  },
  businessAreas: {
    title: { pt: 'Áreas de Negócio', en: 'Business Areas' },
    description: {
      pt: 'As actividades da Companhia Ulemba: materiais de construção (blocos de cimento e pavês), panificação, rent-a-car e importação e exportação.',
      en: 'What Companhia Ulemba does: construction materials (concrete blocks and pavers), bakery, car rental, and import and export.',
    },
  },
  materials: {
    title: { pt: 'Materiais de Construção', en: 'Construction Materials' },
    description: {
      pt: 'Blocos de cimento e pavês produzidos pela Companhia Ulemba em Quissico, Zavala, com capacidade nominal de até 8.000 blocos por dia. Peça uma cotação.',
      en: 'Concrete blocks and pavers made by Companhia Ulemba in Quissico, Zavala, with a nominal capacity of up to 8,000 blocks a day. Request a quote.',
    },
  },
  projects: {
    title: { pt: 'Projectos', en: 'Projects' },
    description: {
      pt: 'Projectos e obras fornecidos pela Companhia Ulemba.',
      en: 'Projects and sites supplied by Companhia Ulemba.',
    },
  },
  gallery: {
    title: { pt: 'Galeria', en: 'Gallery' },
    description: {
      pt: 'Fotografias e vídeos da produção de blocos de cimento e pavês no estaleiro da Companhia Ulemba em Quissico, Zavala.',
      en: 'Photos and videos of concrete block and paver production at the Companhia Ulemba yard in Quissico, Zavala.',
    },
  },
  news: {
    title: { pt: 'Notícias', en: 'News' },
    description: {
      pt: 'Notícias e actualizações empresariais da Companhia Ulemba.',
      en: 'News and business updates from Companhia Ulemba.',
    },
  },
  opportunities: {
    title: { pt: 'Oportunidades e Parcerias', en: 'Opportunities and Partnerships' },
    description: {
      pt: 'Parcerias, concursos e oportunidades de emprego na Companhia Ulemba.',
      en: 'Partnerships, tenders and job opportunities at Companhia Ulemba.',
    },
  },
  tenders: {
    title: { pt: 'Concursos', en: 'Tenders' },
    description: {
      pt: 'Concursos públicos e privados e convites à apresentação de propostas da Companhia Ulemba.',
      en: 'Public and private tenders and calls for proposals from Companhia Ulemba.',
    },
  },
  careers: {
    title: { pt: 'Recrutamento', en: 'Careers' },
    description: {
      pt: 'Vagas de emprego e candidaturas espontâneas na Companhia Ulemba.',
      en: 'Job openings and spontaneous applications at Companhia Ulemba.',
    },
  },
  documents: {
    title: { pt: 'Documentos', en: 'Documents' },
    description: {
      pt: 'Dados da empresa, perfil institucional, certificados, licenças e documentos institucionais da Companhia Ulemba.',
      en: 'Company details, company profile, certificates, licences and institutional documents of Companhia Ulemba.',
    },
  },
  contact: {
    title: { pt: 'Contactos', en: 'Contact' },
    description: {
      pt: 'Contacte a Companhia Ulemba ou peça uma cotação de materiais de construção.',
      en: 'Contact Companhia Ulemba or request a quote for construction materials.',
    },
  },
  privacy: {
    title: { pt: 'Política de Privacidade', en: 'Privacy Policy' },
    description: {
      pt: 'Como a Companhia Ulemba recolhe, utiliza e protege os seus dados pessoais, e como pode exercer os seus direitos.',
      en: 'How Companhia Ulemba collects, uses and protects your personal data, and how you can exercise your rights.',
    },
  },
  cookies: {
    title: { pt: 'Política de Cookies', en: 'Cookie Policy' },
    description: {
      pt: 'Que cookies utiliza o site da Companhia Ulemba, para que servem e como gerir as suas preferências.',
      en: 'Which cookies the Companhia Ulemba website uses, what they are for and how to manage your preferences.',
    },
  },
  notFound: {
    title: { pt: 'Página não encontrada', en: 'Page not found' },
    description: {
      pt: 'A página que procura não existe.',
      en: 'The page you are looking for does not exist.',
    },
  },
};

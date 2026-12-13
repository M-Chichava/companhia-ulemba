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
      pt: 'Serviços, Comércio e Logística',
      en: 'Services, Trading and Logistics',
    },
    description: {
      pt: 'Companhia Ulemba é uma empresa moçambicana de prestação de serviços, comércio e logística, com destaque para o fornecimento de materiais de construção.',
      en: 'Companhia Ulemba is a Mozambican services, trading and logistics company focused on the supply of construction materials.',
    },
  },
  about: {
    title: { pt: 'Sobre Nós', en: 'About Us' },
    description: {
      pt: 'Conheça a Companhia Ulemba: missão, visão, valores e o nosso compromisso com a qualidade, saúde e segurança.',
      en: 'Get to know Companhia Ulemba: our mission, vision, values and commitment to quality, health and safety.',
    },
  },
  businessAreas: {
    title: { pt: 'Áreas de Negócio', en: 'Business Areas' },
    description: {
      pt: 'As áreas de negócio da Companhia Ulemba, com destaque para o fornecimento de materiais de construção.',
      en: 'Companhia Ulemba business areas, led by the supply of construction materials.',
    },
  },
  materials: {
    title: { pt: 'Materiais de Construção', en: 'Construction Materials' },
    description: {
      pt: 'Fornecimento de materiais de construção pela Companhia Ulemba. Peça uma cotação.',
      en: 'Construction materials supplied by Companhia Ulemba. Request a quote.',
    },
  },
  projects: {
    title: { pt: 'Projectos', en: 'Projects' },
    description: {
      pt: 'Projectos e obras fornecidos pela Companhia Ulemba.',
      en: 'Projects and sites supplied by Companhia Ulemba.',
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

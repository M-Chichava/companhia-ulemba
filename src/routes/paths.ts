/** Route paths. All public URLs are in English (see DECISIONS.md). */
export const ROUTES = {
  home: '/',
  about: '/about',
  businessAreas: '/business-areas',
  materials: '/construction-materials',
  projects: '/projects',
  gallery: '/gallery',
  news: '/news',
  opportunities: '/opportunities',
  tenders: '/tenders',
  careers: '/careers',
  documents: '/documents',
  contact: '/contact',
  privacy: '/privacy-policy',
  cookies: '/cookie-policy',
} as const;

export type RouteKey = keyof typeof ROUTES;

/** Portuguese paths, permanently redirected to the English routes. Keep public/.htaccess in step. */
export const LEGACY_REDIRECTS: Record<string, string> = {
  '/sobre-nos': ROUTES.about,
  '/areas-de-negocio': ROUTES.businessAreas,
  '/construcao-civil': ROUTES.materials,
  '/projectos': ROUTES.projects,
  '/galeria': ROUTES.gallery,
  '/noticias': ROUTES.news,
  '/oportunidades': ROUTES.opportunities,
  '/parcerias': ROUTES.opportunities,
  '/concursos': ROUTES.tenders,
  '/recrutamento': ROUTES.careers,
  '/documentos': ROUTES.documents,
  '/contactos': ROUTES.contact,
};

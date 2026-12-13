/** Route paths. All public URLs are in English (see DECISIONS.md). */
export const ROUTES = {
  home: '/',
  about: '/about',
  businessAreas: '/business-areas',
  materials: '/construction-materials',
  projects: '/projects',
  contact: '/contact',
  privacy: '/privacy-policy',
  cookies: '/cookie-policy',
} as const;

export type RouteKey = keyof typeof ROUTES;

/** Portuguese paths from the original brief, permanently redirected to the English routes. */
export const LEGACY_REDIRECTS: Record<string, string> = {
  '/sobre-nos': ROUTES.about,
  '/areas-de-negocio': ROUTES.businessAreas,
  '/construcao-civil': ROUTES.materials,
  '/projectos': ROUTES.projects,
  '/contactos': ROUTES.contact,
};

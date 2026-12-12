import type { TranslationKey } from '@/config/translations';
import { ROUTES, type RouteKey } from '@/routes/paths';

export interface NavItem {
  route: RouteKey;
  to: string;
  labelKey: TranslationKey;
}

/** Main navigation, in display order. Also used by the footer and breadcrumbs. */
export const NAV_ITEMS: NavItem[] = [
  { route: 'home', to: ROUTES.home, labelKey: 'nav.home' },
  { route: 'about', to: ROUTES.about, labelKey: 'nav.about' },
  { route: 'businessAreas', to: ROUTES.businessAreas, labelKey: 'nav.businessAreas' },
  { route: 'materials', to: ROUTES.materials, labelKey: 'nav.materials' },
  { route: 'projects', to: ROUTES.projects, labelKey: 'nav.projects' },
  { route: 'contact', to: ROUTES.contact, labelKey: 'nav.contact' },
];

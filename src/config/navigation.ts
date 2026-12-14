import type { TranslationKey } from '@/config/translations';
import { ROUTES, type RouteKey } from '@/routes/paths';

export interface NavItem {
  route: RouteKey;
  to: string;
  labelKey: TranslationKey;
}

/** A dropdown in the header; a titled group in the mobile menu and footer. */
export interface NavGroup {
  id: string;
  labelKey: TranslationKey;
  children: NavItem[];
}

export type NavEntry = NavItem | NavGroup;

export const isNavGroup = (entry: NavEntry): entry is NavGroup => 'children' in entry;

const item = (route: RouteKey, labelKey: TranslationKey): NavItem => ({
  route,
  to: ROUTES[route],
  labelKey,
});

/** Main navigation, in display order. Also used by the footer. */
export const NAV: NavEntry[] = [
  item('home', 'nav.home'),
  {
    id: 'company',
    labelKey: 'nav.group.company',
    children: [item('about', 'nav.about'), item('documents', 'nav.documents')],
  },
  {
    id: 'activities',
    labelKey: 'nav.group.activities',
    children: [item('businessAreas', 'nav.businessAreas'), item('materials', 'nav.materials')],
  },
  item('projects', 'nav.projects'),
  item('gallery', 'nav.gallery'),
  item('news', 'nav.news'),
  {
    id: 'opportunities',
    labelKey: 'nav.group.opportunities',
    children: [
      item('opportunities', 'nav.opportunities'),
      item('tenders', 'nav.tenders'),
      item('careers', 'nav.careers'),
    ],
  },
  item('contact', 'nav.contact'),
];

/** Every page link in the navigation, flattened. */
export const NAV_ITEMS: NavItem[] = NAV.flatMap((entry) =>
  isNavGroup(entry) ? entry.children : [entry],
);

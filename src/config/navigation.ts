import { isAvailable } from '@/config/availability';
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

/** Every navigation entry, in display order, before pages without content are removed. */
const ALL_NAV: NavEntry[] = [
  item('home', 'nav.home'),
  item('about', 'nav.about'),
  {
    id: 'activities',
    labelKey: 'nav.group.activities',
    children: [item('businessAreas', 'nav.businessAreas'), item('materials', 'nav.materials')],
  },
  item('projects', 'nav.projects'),
  item('gallery', 'nav.gallery'),
  item('contact', 'nav.contact'),
];

/**
 * Main navigation, in display order. Also used by the footer. Pages without content are left
 * out; a group left with a single page becomes a plain link, and an empty group disappears.
 */
export const NAV: NavEntry[] = ALL_NAV.flatMap((entry): NavEntry[] => {
  if (!isNavGroup(entry)) return isAvailable(entry.route) ? [entry] : [];
  const children = entry.children.filter((child) => isAvailable(child.route));
  if (children.length <= 1) return children;
  return [{ ...entry, children }];
});

/** Every page link in the navigation, flattened. */
export const NAV_ITEMS: NavItem[] = NAV.flatMap((entry) =>
  isNavGroup(entry) ? entry.children : [entry],
);

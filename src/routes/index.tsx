import { createBrowserRouter, redirect, type RouteObject } from 'react-router';
import MainLayout from '@/layouts/MainLayout';
import PageLoader from '@/components/common/PageLoader';
import Home from '@/pages/Home';
import { isAvailable } from '@/config/availability';
import { LEGACY_REDIRECTS, ROUTES, type RouteKey } from './paths';

/** Internal pages are code-split; Home is bundled eagerly for the fastest first paint. */
const page = (load: () => Promise<{ default: React.ComponentType }>) => async () => ({
  Component: (await load()).default,
});

const availablePaths = new Set<string>(
  (Object.keys(ROUTES) as RouteKey[]).filter(isAvailable).map((key) => ROUTES[key]),
);

/** Pages without content (see config/availability.ts) are not routed: they render NotFound. */
const contentPage = (route: RouteKey, load: Parameters<typeof page>[0]): RouteObject[] =>
  isAvailable(route) ? [{ path: ROUTES[route], lazy: page(load) }] : [];

const legacyRedirects: RouteObject[] = Object.entries(LEGACY_REDIRECTS)
  .filter(([, to]) => availablePaths.has(to))
  .map(([from, to]) => ({ path: from, loader: () => redirect(to) }));

export const router = createBrowserRouter(
  [
    {
      Component: MainLayout,
      HydrateFallback: PageLoader,
      children: [
        { path: ROUTES.home, Component: Home },
        { path: ROUTES.about, lazy: page(() => import('@/pages/About')) },
        { path: ROUTES.businessAreas, lazy: page(() => import('@/pages/BusinessAreas')) },
        { path: ROUTES.materials, lazy: page(() => import('@/pages/Materials')) },
        ...contentPage('projects', () => import('@/pages/Projects')),
        ...contentPage('gallery', () => import('@/pages/Gallery')),
        { path: ROUTES.contact, lazy: page(() => import('@/pages/Contact')) },
        { path: ROUTES.privacy, lazy: page(() => import('@/pages/PrivacyPolicy')) },
        { path: ROUTES.cookies, lazy: page(() => import('@/pages/CookiePolicy')) },
        ...legacyRedirects,
        { path: '*', lazy: page(() => import('@/pages/NotFound')) },
      ],
    },
  ],
  { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' },
);

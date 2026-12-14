import { galleryImages, galleryVideos } from '@/data/gallery';
import { projects } from '@/data/projects';
import type { RouteKey } from '@/routes/paths';
import { visible } from '@/utils/content';

/**
 * Pages that only make sense with real content. A page whose content is all draft (or empty)
 * is left out of the router, the navigation, the sitemap and every link to it, and appears
 * automatically once its first entry is published. Drafts count in development and in
 * VITE_SHOW_DRAFTS builds, so the pages can still be previewed there.
 */
const contentPages: Partial<Record<RouteKey, boolean>> = {
  projects: visible(projects).length > 0,
  gallery: galleryImages.length > 0 || galleryVideos.length > 0,
};

/** Whether a page has content to show. Pages without a content rule are always available. */
export const isAvailable = (route: RouteKey): boolean => contentPages[route] ?? true;

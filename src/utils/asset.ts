/**
 * Resolve a root-relative public path ("/images/x.webp") against the deploy base path,
 * so the site works both at a domain root and under a sub-path (e.g. GitHub Pages).
 * Content files keep writing plain "/images/..." paths.
 */
export function assetUrl(path: string): string {
  if (!path.startsWith('/')) return path;
  return import.meta.env.BASE_URL.replace(/\/$/, '') + path;
}

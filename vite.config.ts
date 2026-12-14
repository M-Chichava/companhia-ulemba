import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv, runnerImport, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { ROUTES, type RouteKey } from './src/routes/paths.ts';

const alias = { '@': fileURLToPath(new URL('./src', import.meta.url)) };

/**
 * Routes the app actually serves: pages without published content are left out, using the
 * same rule as the app (src/config/availability.ts), evaluated with this build's mode and env.
 */
async function availableRoutes(mode: string): Promise<string[]> {
  // Typed by hand: the node tsconfig cannot follow the app's "@/" imports.
  const { module } = await runnerImport<{ isAvailable: (route: RouteKey) => boolean }>(
    '/src/config/availability.ts',
    { configFile: false, mode, resolve: { alias } },
  );
  return (Object.keys(ROUTES) as RouteKey[])
    .filter((key) => module.isAvailable(key))
    .map((key) => ROUTES[key]);
}

/**
 * Emits sitemap.xml and robots.txt at build time from the route list and
 * VITE_SITE_URL, so they never drift from the app's actual pages.
 */
function seoFiles(siteUrl: string, mode: string): Plugin {
  return {
    name: 'seo-files',
    apply: 'build',
    async generateBundle() {
      const routes = await availableRoutes(mode);
      const base = siteUrl.replace(/\/$/, '');
      if (!base) {
        this.warn('VITE_SITE_URL is not set — sitemap.xml will not be generated.');
      } else {
        const today = new Date().toISOString().slice(0, 10);
        const urls = routes
          .map((path) => `  <url><loc>${base}${path}</loc><lastmod>${today}</lastmod></url>`)
          .join('\n');
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
        });
      }
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${base ? `\nSitemap: ${base}/sitemap.xml\n` : ''}`,
      });
      // Route list for scripts/prerender.mjs (deleted again after prerendering).
      this.emitFile({
        type: 'asset',
        fileName: 'prerender-routes.json',
        source: JSON.stringify(routes),
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');

  return {
    /** Deploy sub-path, e.g. "/companhia-ulemba/" for GitHub Pages (env: VITE_BASE_PATH). */
    base: env.VITE_BASE_PATH || '/',
    plugins: [react(), tailwindcss(), seoFiles(env.VITE_SITE_URL ?? '', mode)],
    resolve: {
      alias,
    },
  };
});

import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { ROUTES } from './src/routes/paths.ts';

/**
 * Emits sitemap.xml and robots.txt at build time from the route list and
 * VITE_SITE_URL, so they never drift from the app's actual pages.
 */
function seoFiles(siteUrl: string): Plugin {
  return {
    name: 'seo-files',
    apply: 'build',
    generateBundle() {
      const base = siteUrl.replace(/\/$/, '');
      if (!base) {
        this.warn('VITE_SITE_URL is not set — sitemap.xml will not be generated.');
      } else {
        const today = new Date().toISOString().slice(0, 10);
        const urls = Object.values(ROUTES)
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
        source: JSON.stringify(Object.values(ROUTES)),
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');

  return {
    /** Deploy sub-path, e.g. "/companhia-ulemba/" for GitHub Pages (env: VITE_BASE_PATH). */
    base: env.VITE_BASE_PATH || '/',
    plugins: [react(), tailwindcss(), seoFiles(env.VITE_SITE_URL ?? '')],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  };
});

/**
 * Prerender every route to static HTML after `vite build`.
 *
 * Serves dist/ locally, opens each route in headless Chrome, and saves the fully
 * rendered document (content + per-page <title>, meta, canonical, Open Graph) as
 *   /            → dist/index.html
 *   /about       → dist/about.html   (GitHub Pages and the .htaccess serve /about from it)
 *   unknown path → dist/404.html     (noindex)
 *
 * The client still renders with createRoot; main.tsx removes the prerendered
 * <head> tags first so they are not duplicated.
 *
 * Chrome: set CHROME_PATH, or a standard install location is used. Without a
 * browser the step is skipped (the site still works as a plain SPA).
 */
import { existsSync, statSync } from 'node:fs';
import { copyFile, readFile, rm, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import { loadEnv } from 'vite';

const DIST = path.resolve('dist');
const env = loadEnv('production', process.cwd(), 'VITE_');
const BASE = (env.VITE_BASE_PATH || '/').replace(/\/?$/, '/');
const PORT = 4321;

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.mp4': 'video/mp4',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
};

const routesFile = path.join(DIST, 'prerender-routes.json');
const routes = JSON.parse(await readFile(routesFile, 'utf8'));
await rm(routesFile);

const chrome = CHROME_CANDIDATES.find((p) => existsSync(p));
if (!chrome) {
  console.warn('[prerender] No Chrome/Edge found (set CHROME_PATH). Skipping; SPA fallback only.');
  await copyFile(path.join(DIST, 'index.html'), path.join(DIST, '404.html'));
  process.exit(0);
}

// Keep the original SPA shell in memory: it is served for every app route.
const shell = await readFile(path.join(DIST, 'index.html'));

const server = createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const rel = url.startsWith(BASE) ? url.slice(BASE.length) : url.slice(1);
  const file = path.join(DIST, rel);
  // Only real files are served as-is; directories and app routes get the SPA shell.
  const isFile = rel && file.startsWith(DIST) && existsSync(file) && statSync(file).isFile();
  if (isFile && !file.endsWith('.html')) {
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] ?? 'application/octet-stream' });
    res.end(await readFile(file));
  } else {
    res.writeHead(200, { 'Content-Type': MIME['.html'] });
    res.end(shell);
  }
});
await new Promise((resolve) => server.listen(PORT, resolve));

const browser = await puppeteer.launch({
  executablePath: chrome,
  headless: true,
  args: process.env.CI ? ['--no-sandbox'] : [],
});
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 900 });
await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);

const targets = [
  ...routes.map((r) => ({ route: r })),
  { route: '/__not-found__', out: '404.html' },
];

try {
  for (const { route, out } of targets) {
    const errors = [];
    const onError = (err) => errors.push(err.message);
    page.on('pageerror', onError);

    await page.goto(`http://localhost:${PORT}${BASE}${route.slice(1)}`, {
      waitUntil: 'networkidle0',
    });
    await page.waitForSelector('#main h1', { timeout: 15000 });

    const html = await page.evaluate(() => {
      const head = document.head;
      // React-rendered metadata replaces the generic fallback from index.html.
      if (head.querySelector('title:not([data-fallback])')) {
        head.querySelectorAll('[data-fallback]').forEach((n) => n.remove());
      }
      head
        .querySelectorAll(
          'title, meta[name="description"], meta[name="robots"], meta[name^="twitter:"], meta[property^="og:"], meta[name="google-site-verification"], link[rel="canonical"]',
        )
        .forEach((n) => n.setAttribute('data-prerender', ''));
      // Theme and language are re-applied on the client.
      document.documentElement.classList.remove('dark');
      document.documentElement.lang = 'pt-MZ';
      return '<!doctype html>\n' + document.documentElement.outerHTML;
    });

    page.off('pageerror', onError);
    if (errors.length) throw new Error(`Errors rendering ${route}:\n${errors.join('\n')}`);

    // Chunk preloads injected at runtime carry this server's origin: make them root-relative.
    const output = html.replaceAll(`http://localhost:${PORT}`, '');
    if (output.includes('localhost')) throw new Error(`Leftover localhost reference in ${route}`);

    const file = out ?? (route === '/' ? 'index.html' : `${route.slice(1)}.html`);
    await writeFile(path.join(DIST, file), output);
    console.log(`[prerender] ${route.padEnd(24)} → dist/${file}`);
  }
} finally {
  await browser.close();
  server.close();
}

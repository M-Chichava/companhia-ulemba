/**
 * Global site configuration. Values marked `env` come from `.env` files
 * (see `.env.example`) so they can differ between local and production.
 */
const env = import.meta.env;

export const site = {
  name: 'Companhia Ulemba',
  /** Public URL without trailing slash, e.g. https://www.example.co.mz (env: VITE_SITE_URL). */
  url: (env.VITE_SITE_URL ?? '').replace(/\/$/, ''),
  /** Social preview image in /public. */
  ogImage: '/og-image.png',
  logo: '/logos/logo.png',
  logoMark: '/logos/logo-mark.webp',
  /**
   * Draft (unconfirmed) content, and the pages that only have drafts, are visible in development
   * by default, or in a build made with VITE_SHOW_DRAFTS=true for client review. Set
   * VITE_SHOW_DRAFTS=false in development to see the site as production shows it. Never enable
   * it in production.
   */
  showDrafts: env.VITE_SHOW_DRAFTS ? env.VITE_SHOW_DRAFTS === 'true' : env.DEV,
  /**
   * Form submission endpoint (env: VITE_CONTACT_FORM_ENDPOINT). Any service
   * that accepts a JSON POST works — e.g. Formspree (https://formspree.io/f/xxxx).
   * When empty, the form shows a "pending configuration" notice and does not submit.
   */
  contactFormEndpoint: env.VITE_CONTACT_FORM_ENDPOINT ?? '',
  /** Google Analytics 4 measurement ID, e.g. G-XXXXXXXXXX (env: VITE_GA_MEASUREMENT_ID). */
  gaMeasurementId: env.VITE_GA_MEASUREMENT_ID || 'G-86XLYK3S8W',
  /**
   * Google Tag Manager container, e.g. GTM-54WMQT85 (env: VITE_GTM_ID). Takes precedence over
   * gaMeasurementId — then configure the GA4 Google tag inside the container. Loaded only after
   * cookie consent.
   */
  gtmId: env.VITE_GTM_ID ?? '',
  /** Google Search Console HTML-tag verification code (env: VITE_GOOGLE_SITE_VERIFICATION). */
  googleSiteVerification: env.VITE_GOOGLE_SITE_VERIFICATION ?? '',
} as const;

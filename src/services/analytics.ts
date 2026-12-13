/**
 * Google Analytics 4 (gtag.js) or Google Tag Manager, loaded only after the visitor
 * accepts statistics cookies (see services/consent.ts).
 */
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** A Google Tag Manager container ("GTM-…") or a GA4 measurement ID ("G-…"). */
export const isTagManager = (id: string) => id.startsWith('GTM-');

export function loadAnalytics(id: string): void {
  if (window.gtag) {
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag.js / GTM consent mode expect the `arguments` object itself.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });

  const script = document.createElement('script');
  script.async = true;
  if (isTagManager(id)) {
    // Tag Manager: tags (e.g. the GA4 Google tag) are configured in the GTM container.
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  } else {
    window.gtag('js', new Date());
    // Page views are sent manually on each route change (single-page app).
    window.gtag('config', id, { send_page_view: false });
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  }
  document.head.appendChild(script);
}

export function trackPageView(id: string): void {
  const page = {
    page_location: window.location.href,
    page_path: window.location.pathname + window.location.search,
    page_title: document.title,
  };
  if (isTagManager(id)) {
    // GA4 "enhanced measurement" already counts history-based page changes; this
    // dataLayer event is available as a Custom Event trigger for other tags.
    window.dataLayer.push({ event: 'virtual_page_view', ...page });
  } else {
    window.gtag?.('event', 'page_view', page);
  }
}

/** Stop collection and remove the GA cookies. */
export function revokeAnalytics(): void {
  window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
  const host = window.location.hostname;
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim();
    if (name === '_ga' || name.startsWith('_ga_')) {
      for (const domain of [host, `.${host}`, '']) {
        document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`;
      }
    }
  }
}

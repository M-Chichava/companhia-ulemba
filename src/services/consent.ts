/**
 * Cookie consent per category, kept in localStorage. Strictly necessary storage
 * (language, theme, this choice) is always on and therefore not part of the state.
 */
export interface ConsentState {
  /** Google Analytics statistics cookies. */
  analytics: boolean;
  /** External content that may set third-party cookies (Google Maps embed). */
  maps: boolean;
}

export type ConsentCategory = keyof ConsentState;

export const CONSENT_STORAGE_KEY = 'ulemba.cookie-consent';
/** Choice format of the first release ("granted" | "denied"); removed on read. */
const LEGACY_KEY = 'ulemba.analytics-consent';

/** Fired to reopen the cookie settings (footer link, policy page). */
export const OPEN_CONSENT_EVENT = 'ulemba:open-consent';
/** Fired after the visitor changes their choice. */
export const CONSENT_CHANGED_EVENT = 'ulemba:consent-changed';

export const ALL_GRANTED: ConsentState = { analytics: true, maps: true };
export const ALL_DENIED: ConsentState = { analytics: false, maps: false };

let cache: { raw: string | null; value: ConsentState | null } = { raw: null, value: null };

/** The stored choice, or null when the visitor has not chosen yet. Stable between changes. */
export function getConsent(): ConsentState | null {
  let raw: string | null;
  try {
    localStorage.removeItem(LEGACY_KEY);
    raw = localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    return cache.value;
  }
  if (raw === cache.raw) return cache.value;
  let value: ConsentState | null = null;
  try {
    const parsed = raw ? (JSON.parse(raw) as Partial<ConsentState>) : null;
    if (parsed && typeof parsed === 'object') {
      value = { analytics: parsed.analytics === true, maps: parsed.maps === true };
    }
  } catch {
    value = null;
  }
  cache = { raw, value };
  return value;
}

export function setConsent(next: ConsentState): void {
  const raw = JSON.stringify(next);
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, raw);
  } catch {
    // Not persisted; kept for this page view only and asked again on the next visit.
  }
  cache = { raw, value: next };
  window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT));
}

/** Grant a single category (e.g. "Load map" on the contact page), keeping the others. */
export function grantCategory(category: ConsentCategory): void {
  setConsent({ ...(getConsent() ?? ALL_DENIED), [category]: true });
}

export const openConsentSettings = () => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));

export function subscribeConsent(onChange: () => void): () => void {
  window.addEventListener(CONSENT_CHANGED_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CONSENT_CHANGED_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

/** Headless browsers (prerendering, automated tests) are never tracked or asked. */
export const isAutomated = () => typeof navigator !== 'undefined' && navigator.webdriver === true;

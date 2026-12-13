import { useSyncExternalStore } from 'react';
import { getConsent, subscribeConsent, type ConsentState } from '@/services/consent';

/** The visitor's cookie choice (null = not chosen yet); null while prerendering. */
export function useConsent(): ConsentState | null {
  return useSyncExternalStore(subscribeConsent, getConsent, () => null);
}

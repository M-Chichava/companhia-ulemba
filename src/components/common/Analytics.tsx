import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { Cookie } from 'lucide-react';
import Button from '@/components/ui/Button';
import { site } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';
import {
  CONSENT_CHANGED_EVENT,
  getConsent,
  isAutomated,
  loadAnalytics,
  OPEN_CONSENT_EVENT,
  setConsent,
  trackPageView,
} from '@/services/analytics';

/**
 * Consent banner + page-view tracking. Renders nothing unless
 * VITE_GTM_ID or VITE_GA_MEASUREMENT_ID is set; Analytics loads only after "Accept".
 */
function Analytics() {
  const id = site.gtmId || site.gaMeasurementId;
  const enabled = Boolean(id) && !isAutomated();
  const { t } = useLanguage();
  const { pathname, search } = useLocation();
  const [consent, setConsentState] = useState(getConsent);
  const [bannerOpen, setBannerOpen] = useState(() => enabled && getConsent() === null);

  useEffect(() => {
    if (!enabled) return;
    const onChange = () => setConsentState(getConsent());
    const onOpen = () => setBannerOpen(true);
    window.addEventListener(CONSENT_CHANGED_EVENT, onChange);
    window.addEventListener(OPEN_CONSENT_EVENT, onOpen);
    return () => {
      window.removeEventListener(CONSENT_CHANGED_EVENT, onChange);
      window.removeEventListener(OPEN_CONSENT_EVENT, onOpen);
    };
  }, [enabled]);

  // Load once consented, then send a page view on every route change.
  useEffect(() => {
    if (!enabled || consent !== 'granted') return;
    loadAnalytics(id);
    trackPageView(id);
  }, [enabled, id, consent, pathname, search]);

  if (!enabled || !bannerOpen) return null;

  const choose = (choice: 'granted' | 'denied') => {
    setConsent(choice);
    setBannerOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-labelledby="consent-title"
      aria-describedby="consent-text"
      className="fixed inset-x-4 bottom-4 z-40 border border-line bg-surface p-5 text-fg-2 shadow-2xl sm:right-auto sm:max-w-md"
    >
      <div className="flex items-start gap-3">
        <Cookie aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
        <div>
          <p id="consent-title" className="font-display font-semibold text-fg">
            {t('consent.title')}
          </p>
          <p id="consent-text" className="mt-1 text-sm text-fg-muted">
            {t('consent.text')}
          </p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap justify-end gap-2">
        <Button variant="outline" onClick={() => choose('denied')}>
          {t('consent.decline')}
        </Button>
        <Button onClick={() => choose('granted')}>{t('consent.accept')}</Button>
      </div>
    </div>
  );
}

export default Analytics;

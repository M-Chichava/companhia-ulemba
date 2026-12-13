import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { site } from '@/config/site';
import { useConsent } from '@/hooks/useConsent';
import { loadAnalytics, revokeAnalytics, trackPageView } from '@/services/analytics';
import { isAutomated } from '@/services/consent';

/**
 * Loads Google Analytics (or Tag Manager) once statistics cookies are accepted and sends
 * a page view on every route change. The choice itself is made in CookieConsent.
 */
function Analytics() {
  const id = site.gtmId || site.gaMeasurementId;
  const consent = useConsent();
  const allowed = Boolean(id) && consent?.analytics === true && !isAutomated();
  const { pathname, search } = useLocation();

  useEffect(() => {
    if (!allowed) return;
    loadAnalytics(id);
    trackPageView(id);
  }, [allowed, id, pathname, search]);

  // Declined (or withdrawn): stop collection and remove the GA cookies.
  const declined = consent?.analytics === false;
  useEffect(() => {
    if (declined) revokeAnalytics();
  }, [declined]);

  return null;
}

export default Analytics;

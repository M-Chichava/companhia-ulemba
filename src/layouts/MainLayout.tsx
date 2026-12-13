import { Outlet, ScrollRestoration, useNavigation } from 'react-router';
import Analytics from '@/components/common/Analytics';
import CookieConsent from '@/components/common/CookieConsent';
import FloatingActions from '@/components/layout/FloatingActions';
import Footer from '@/components/layout/Footer';
import Header from '@/components/layout/Header';
import { useLanguage } from '@/hooks/useLanguage';

function MainLayout() {
  const { t } = useLanguage();
  const loading = useNavigation().state === 'loading';

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only z-50 bg-copper-400 px-4 py-2 font-semibold text-ink-950 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        {t('common.skipToContent')}
      </a>

      {/* Route-change progress bar */}
      <div
        aria-hidden
        className={`fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-linear-to-r from-copper-300 to-copper-600 transition-transform duration-500 ${
          loading ? 'scale-x-75' : 'scale-x-0'
        }`}
      />

      <Header />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      <FloatingActions />
      <Analytics />
      <CookieConsent />
      <ScrollRestoration />
    </div>
  );
}

export default MainLayout;

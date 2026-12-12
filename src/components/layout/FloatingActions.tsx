import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';
import { whatsappUrl } from '@/config/social';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/cn';

/**
 * Bottom-right floating actions: back-to-top (after scrolling) and WhatsApp.
 * The WhatsApp button only renders once a number is set in data/contacts.ts.
 */
function FloatingActions() {
  const { t } = useLanguage();
  const [showTop, setShowTop] = useState(false);
  const whatsapp = whatsappUrl(t('common.whatsappMessage'));

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0 })}
        tabIndex={showTop ? 0 : -1}
        aria-hidden={!showTop}
        className={cn(
          'flex size-11 items-center justify-center border border-white/15 bg-ink-950/90 text-white backdrop-blur transition-all duration-300 hover:border-copper-400 hover:text-copper-300',
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
        )}
      >
        <ArrowUp aria-hidden className="size-5" />
        <span className="sr-only">{t('common.backToTop')}</span>
      </button>

      {whatsapp && (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30 transition-transform duration-300 hover:scale-105"
        >
          <span
            aria-hidden
            className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 motion-safe:animate-ping"
            style={{ animationDuration: '2.5s' }}
          />
          <WhatsAppIcon className="relative size-7" />
          <span className="sr-only">
            {t('common.whatsapp')} {t('common.newTab')}
          </span>
        </a>
      )}
    </div>
  );
}

export default FloatingActions;

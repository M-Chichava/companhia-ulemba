import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowUp, Headset, Mail, MessageSquareText, Phone, X } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/BrandIcons';
import OpenStatusBadge from '@/components/ui/OpenStatusBadge';
import { whatsappUrl } from '@/config/social';
import { contacts } from '@/data/contacts';
import { useLanguage } from '@/hooks/useLanguage';
import { ROUTES } from '@/routes/paths';
import { cn } from '@/utils/cn';

/**
 * Bottom-right floating actions: back-to-top (after scrolling) and the
 * "How can we help?" button, which opens WhatsApp, phone, email and form shortcuts.
 * Each shortcut only renders when its contact detail is set in data/contacts.ts.
 */
function FloatingActions() {
  const { t } = useLanguage();
  const [showTop, setShowTop] = useState(false);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const whatsapp = whatsappUrl(t('common.whatsappMessage'));

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close on outside click or Esc.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div
      ref={rootRef}
      className="fixed right-4 bottom-4 z-30 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6"
    >
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0 })}
        tabIndex={showTop ? 0 : -1}
        aria-hidden={!showTop}
        className={cn(
          'flex size-11 items-center justify-center border border-line-strong bg-band/90 text-fg backdrop-blur transition-all duration-300 hover:border-copper-400 hover:text-accent',
          showTop && !open
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0',
        )}
      >
        <ArrowUp aria-hidden className="size-5" />
        <span className="sr-only">{t('common.backToTop')}</span>
      </button>

      {open && (
        <div
          id="help-panel"
          role="region"
          aria-labelledby="help-title"
          className="motion-safe:animate-rise absolute right-0 bottom-full mb-3 w-[min(20rem,calc(100vw-2rem))] origin-bottom-right border border-line bg-surface text-fg-2 shadow-2xl"
        >
          <div className="dark relative overflow-hidden bg-band px-5 py-4 text-fg">
            <div aria-hidden className="bg-blueprint absolute inset-0 opacity-60" />
            <p id="help-title" className="relative font-display text-lg font-semibold">
              {t('help.title')}
            </p>
            <OpenStatusBadge className="relative mt-2" />
          </div>
          <ul className="divide-y divide-line">
            {whatsapp && (
              <Shortcut
                href={whatsapp}
                newTab
                icon={<WhatsAppIcon className="size-5" />}
                label={t('help.whatsapp')}
                hint={contacts.whatsapp ?? undefined}
                onSelect={close}
              />
            )}
            {contacts.phone && (
              <Shortcut
                href={`tel:${contacts.phone.replace(/\s/g, '')}`}
                icon={<Phone className="size-5" />}
                label={t('help.call')}
                hint={contacts.phone}
                onSelect={close}
              />
            )}
            {contacts.email && (
              <Shortcut
                href={`mailto:${contacts.email}`}
                icon={<Mail className="size-5" />}
                label={t('help.email')}
                hint={contacts.email}
                onSelect={close}
              />
            )}
            <Shortcut
              to={`${ROUTES.contact}#contact-form`}
              icon={<MessageSquareText className="size-5" />}
              label={t('help.form')}
              hint={t('help.formHint')}
              onSelect={close}
            />
          </ul>
        </div>
      )}

      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="help-panel"
        className="group flex items-center gap-3 rounded-full bg-linear-to-r from-copper-500 to-copper-700 py-1.5 pr-6 pl-1.5 text-left text-white shadow-lg shadow-black/30 transition-transform duration-300 hover:scale-[1.03]"
      >
        <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-copper-700">
          {!open && (
            <span
              aria-hidden
              className="absolute inset-0 rounded-full bg-white opacity-50 motion-safe:animate-ping"
              style={{ animationDuration: '2.5s' }}
            />
          )}
          {open ? (
            <X aria-hidden className="relative size-6" />
          ) : (
            <Headset aria-hidden className="relative size-6" />
          )}
        </span>
        <span className="flex flex-col leading-tight">
          <span className="text-sm font-bold">{t('help.title')}</span>
          <span className="text-sm">{t('help.cta')}</span>
        </span>
      </button>
    </div>
  );
}

interface ShortcutProps {
  icon: ReactNode;
  label: string;
  hint?: string;
  onSelect: () => void;
  href?: string;
  to?: string;
  newTab?: boolean;
}

function Shortcut({ icon, label, hint, onSelect, href, to, newTab }: ShortcutProps) {
  const { t } = useLanguage();
  const className =
    'flex items-center gap-4 px-5 py-3.5 transition-colors hover:bg-surface-2 hover:text-accent';
  const content = (
    <>
      <span className="flex size-10 shrink-0 items-center justify-center border border-accent-line text-accent">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block font-semibold text-fg">{label}</span>
        {hint && <span className="block truncate text-sm text-fg-muted">{hint}</span>}
      </span>
      {newTab && <span className="sr-only">{t('common.newTab')}</span>}
    </>
  );

  return (
    <li>
      {to ? (
        <Link to={to} onClick={onSelect} className={className}>
          {content}
        </Link>
      ) : (
        <a
          href={href}
          onClick={onSelect}
          className={className}
          {...(newTab && { target: '_blank', rel: 'noopener noreferrer' })}
        >
          {content}
        </a>
      )}
    </li>
  );
}

export default FloatingActions;

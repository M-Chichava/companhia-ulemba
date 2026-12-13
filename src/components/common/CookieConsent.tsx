import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { ChevronDown, Cookie, X } from 'lucide-react';
import CookieTable from '@/components/common/CookieTable';
import Button from '@/components/ui/Button';
import { cookieCategories } from '@/data/legal';
import { useConsent } from '@/hooks/useConsent';
import { useLanguage } from '@/hooks/useLanguage';
import { ROUTES } from '@/routes/paths';
import {
  ALL_DENIED,
  ALL_GRANTED,
  isAutomated,
  OPEN_CONSENT_EVENT,
  setConsent,
  type ConsentState,
} from '@/services/consent';
import { cn } from '@/utils/cn';

type View = 'summary' | 'settings';

const LEGAL_PAGES: string[] = [ROUTES.privacy, ROUTES.cookies];

/**
 * Cookie dialog. Shown on the first visit (except on the policy pages, so they can be read),
 * and reopened in the settings view from the footer or the policy pages.
 */
function CookieConsent() {
  const consent = useConsent();
  const { pathname } = useLocation();
  const [requested, setRequested] = useState<View | null>(null);
  // Closed without choosing (Esc): not asked again during this page view.
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onOpen = () => setRequested('settings');
    window.addEventListener(OPEN_CONSENT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, onOpen);
  }, []);

  const firstVisit =
    consent === null && !dismissed && !isAutomated() && !LEGAL_PAGES.includes(pathname);
  const view = requested ?? (firstVisit ? 'summary' : null);
  if (!view) return null;

  return (
    <ConsentDialog
      key={view}
      initialView={view}
      current={consent}
      onNavigate={() => setRequested(null)}
      onDone={() => {
        setRequested(null);
        setDismissed(true);
      }}
    />
  );
}

interface ConsentDialogProps {
  initialView: View;
  current: ConsentState | null;
  /** A policy link was followed. */
  onNavigate: () => void;
  /** The dialog closed (choice saved or dismissed). */
  onDone: () => void;
}

function ConsentDialog({ initialView, current, onNavigate, onDone }: ConsentDialogProps) {
  const { t, localize } = useLanguage();
  const ref = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [view, setView] = useState<View>(initialView);
  const [choices, setChoices] = useState<ConsentState>(current ?? ALL_DENIED);
  // A first choice is required; once made, the dialog can be closed freely.
  const dismissible = current !== null;

  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
    // Start reading at the title rather than on the first link.
    titleRef.current?.focus();
    return () => dialog?.close();
  }, []);

  const save = (next: ConsentState) => {
    setConsent(next);
    onDone();
  };

  const policyLink = (to: string, label: string) => (
    <Link
      to={to}
      onClick={onNavigate}
      className="font-semibold text-accent underline-offset-4 hover:underline"
    >
      {label}
    </Link>
  );

  return (
    <dialog
      ref={ref}
      aria-labelledby="consent-title"
      aria-describedby={view === 'summary' ? 'consent-text' : 'consent-settings-text'}
      onCancel={(e) => {
        if (!dismissible) e.preventDefault();
      }}
      onClose={onDone}
      className="m-auto max-h-[90vh] w-[min(46rem,calc(100%-2rem))] overflow-y-auto border border-line bg-surface p-0 text-fg-2 shadow-2xl backdrop:bg-ink-950/60 backdrop:backdrop-blur-[2px]"
    >
      <div className="relative p-6 sm:p-8">
        <span aria-hidden className="absolute top-0 left-0 h-px w-24 bg-copper-500" />
        <span aria-hidden className="absolute top-0 left-0 h-24 w-px bg-copper-500" />

        <div className="flex items-start justify-between gap-4">
          <h2
            id="consent-title"
            ref={titleRef}
            tabIndex={-1}
            className="flex items-center gap-3 text-2xl font-semibold text-fg focus:outline-none"
          >
            <Cookie aria-hidden className="size-6 text-accent" />
            {view === 'summary' ? t('consent.title') : t('consent.configure')}
          </h2>
          {dismissible && (
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="-mt-1 -mr-2 p-2 text-fg-muted transition-colors hover:text-accent"
            >
              <X aria-hidden className="size-5" />
              <span className="sr-only">{t('common.close')}</span>
            </button>
          )}
        </div>

        {view === 'summary' ? (
          <div id="consent-text" className="mt-5 space-y-4 text-sm leading-relaxed sm:text-[15px]">
            <p>{t('consent.text')}</p>
            <p>{t('consent.choice')}</p>
            <p>
              {t('consent.cookiePolicyLead')}{' '}
              {policyLink(ROUTES.cookies, t('consent.cookiePolicyLink'))}.
              <br />
              {t('consent.privacyLead')} {policyLink(ROUTES.privacy, t('consent.privacyLink'))}.
            </p>
          </div>
        ) : (
          <div className="mt-5">
            <p id="consent-settings-text" className="text-sm leading-relaxed sm:text-[15px]">
              {t('consent.settingsText')}{' '}
              {policyLink(ROUTES.cookies, t('consent.cookiePolicyLink'))}.
            </p>
            <ul className="mt-6 space-y-3">
              {cookieCategories.map((category) => {
                const titleId = `consent-cat-${category.id}`;
                const on = category.id === 'necessary' || choices[category.id];
                return (
                  <li key={category.id} className="border border-line bg-surface-2/60 p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-4">
                      <h3 id={titleId} className="font-display font-semibold text-fg">
                        {localize(category.title)}
                      </h3>
                      {category.id === 'necessary' ? (
                        <span className="font-mono text-[11px] tracking-wider whitespace-nowrap text-accent uppercase">
                          {t('consent.alwaysOn')}
                        </span>
                      ) : (
                        <Switch
                          checked={on}
                          labelledBy={titleId}
                          onChange={(value) => {
                            const id = category.id as keyof ConsentState;
                            setChoices((c) => ({ ...c, [id]: value }));
                          }}
                        />
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                      {localize(category.description)}
                    </p>
                    <details className="group mt-3">
                      <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-strong [&::-webkit-details-marker]:hidden">
                        {t('consent.details')} ({category.items.length})
                        <ChevronDown
                          aria-hidden
                          className="size-4 transition-transform group-open:rotate-180"
                        />
                      </summary>
                      <div className="mt-3">
                        <CookieTable items={category.items} compact />
                      </div>
                    </details>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
          {view === 'summary' ? (
            <Button variant="outline" onClick={() => setView('settings')}>
              {t('consent.configure')}
            </Button>
          ) : (
            <Button variant="outline" onClick={() => save(choices)}>
              {t('consent.save')}
            </Button>
          )}
          <div className="flex flex-col-reverse gap-3 sm:flex-row">
            <Button variant="outline" onClick={() => save(ALL_DENIED)}>
              {t('consent.rejectAll')}
            </Button>
            <Button onClick={() => save(ALL_GRANTED)}>{t('consent.acceptAll')}</Button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

function Switch({
  checked,
  labelledBy,
  onChange,
}: {
  checked: boolean;
  labelledBy: string;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelledBy}
      onClick={() => onChange(!checked)}
      className={cn(
        'relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors duration-200',
        checked ? 'border-copper-500 bg-copper-500' : 'border-line-strong bg-surface',
      )}
    >
      <span
        aria-hidden
        className={cn(
          'size-4 rounded-full shadow transition-transform duration-200',
          checked ? 'translate-x-6 bg-white' : 'translate-x-1 bg-fg-subtle',
        )}
      />
    </button>
  );
}

export default CookieConsent;

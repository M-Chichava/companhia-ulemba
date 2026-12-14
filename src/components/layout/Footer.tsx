import { Link } from 'react-router';
import { Clock, Factory, Mail, MapPin, Phone } from 'lucide-react';
import { LinkedInIcon } from '@/components/ui/BrandIcons';
import Container from '@/components/ui/Container';
import OpenStatusBadge from '@/components/ui/OpenStatusBadge';
import Pending from '@/components/ui/Pending';
import { NAV_ITEMS } from '@/config/navigation';
import { site } from '@/config/site';
import { social } from '@/config/social';
import { company } from '@/data/company';
import { contacts } from '@/data/contacts';
import { useLanguage } from '@/hooks/useLanguage';
import { ROUTES } from '@/routes/paths';
import { openConsentSettings } from '@/services/consent';
import { assetUrl } from '@/utils/asset';

const legalLink = 'underline-offset-4 transition-colors hover:text-accent hover:underline';

function Footer() {
  const { t, localize } = useLanguage();

  // `dark` scopes the dark-theme tokens, so the footer stays dark in both modes.
  return (
    <footer className="dark relative overflow-hidden border-t border-line bg-band text-fg-muted">
      <div aria-hidden className="bg-blueprint absolute inset-0 opacity-40" />
      <Container className="relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-4">
            <img src={assetUrl(site.logoMark)} alt="" width={64} height={64} className="size-16" />
            <span className="font-display text-xl tracking-[0.12em] text-fg uppercase">
              Companhia <span className="font-bold text-accent">Ulemba</span>
            </span>
          </div>
          <p className="mt-6 max-w-sm leading-relaxed">{localize(company.intro)}</p>
        </div>

        <nav aria-labelledby="footer-nav" className="lg:col-span-4">
          <h2 id="footer-nav" className="eyebrow text-accent">
            {t('footer.navigation')}
          </h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
            {NAV_ITEMS.map(({ to, labelKey }) => (
              <li key={to}>
                <Link to={to} className="transition-colors hover:text-accent">
                  {t(labelKey)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="eyebrow text-accent">{t('footer.contact')}</h2>
          <ul className="mt-5 space-y-4">
            <li className="flex items-start gap-3">
              <Phone aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
              <span className="sr-only">{t('contact.phone')}: </span>
              {contacts.phone ? (
                <a href={`tel:${contacts.phone.replace(/\s/g, '')}`} className="hover:text-accent">
                  {contacts.phone}
                </a>
              ) : (
                <Pending />
              )}
            </li>
            <li className="flex items-start gap-3">
              <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
              <span className="sr-only">{t('contact.email')}: </span>
              {contacts.email ? (
                <a href={`mailto:${contacts.email}`} className="hover:text-accent">
                  {contacts.email}
                </a>
              ) : (
                <Pending />
              )}
            </li>
            {contacts.commercialEmail && (
              <li className="flex items-start gap-3">
                <Mail aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
                <span className="sr-only">{t('contact.commercialEmail')}: </span>
                <a
                  href={`mailto:${contacts.commercialEmail}`}
                  className="break-all hover:text-accent"
                >
                  {contacts.commercialEmail}
                </a>
              </li>
            )}
            <li className="flex items-start gap-3">
              <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
              <span className="sr-only">{t('contact.address')}: </span>
              {contacts.address ? <span>{localize(contacts.address)}</span> : <Pending />}
            </li>
            {contacts.yard && (
              <li className="flex items-start gap-3">
                <Factory aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
                <span>
                  <span className="sr-only">{t('contact.yard')}: </span>
                  {localize(contacts.yard)}
                </span>
              </li>
            )}
            {contacts.hours && (
              <li className="flex items-start gap-3">
                <Clock aria-hidden className="mt-0.5 size-4 shrink-0 text-accent" />
                <span className="sr-only">{t('contact.hours')}: </span>
                <span className="flex flex-col items-start gap-2">
                  {localize(contacts.hours)}
                  <OpenStatusBadge />
                </span>
              </li>
            )}
          </ul>

          <h2 className="eyebrow mt-8 text-accent">{t('footer.follow')}</h2>
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex size-11 items-center justify-center border border-line-strong transition-colors hover:border-copper-400 hover:text-accent"
          >
            <LinkedInIcon className="size-5" />
            <span className="sr-only">
              {t('common.linkedin')} {t('common.newTab')}
            </span>
          </a>
        </div>
      </Container>

      <div className="relative border-t border-line">
        <Container className="flex flex-col gap-4 py-6 text-sm text-fg-subtle lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <p>
              © {new Date().getFullYear()} {company.legal.name}. {t('footer.rights')}
            </p>
            <p className="font-mono text-xs">
              {t('footer.nuit')}: {company.legal.nuit} · {t('footer.registry')}:{' '}
              {company.legal.commercialRegistry}
            </p>
          </div>
          <nav aria-label={t('footer.legal')}>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              <li>
                <Link to={ROUTES.privacy} className={legalLink}>
                  {t('nav.privacy')}
                </Link>
              </li>
              <li>
                <Link to={ROUTES.cookies} className={legalLink}>
                  {t('nav.cookies')}
                </Link>
              </li>
              <li>
                <button type="button" onClick={openConsentSettings} className={legalLink}>
                  {t('consent.settings')}
                </button>
              </li>
            </ul>
          </nav>
        </Container>
      </div>
    </footer>
  );
}

export default Footer;

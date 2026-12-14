import { useEffect, type ReactNode } from 'react';
import { useLocation, useSearchParams } from 'react-router';
import { Clock, Factory, Mail, MapPin, MapPinned, Navigation, Phone } from 'lucide-react';
import Seo from '@/components/common/Seo';
import PageBanner from '@/components/layout/PageBanner';
import ContactForm from '@/components/sections/contact/ContactForm';
import { LinkedInIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';
import OpenStatusBadge from '@/components/ui/OpenStatusBadge';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Pending from '@/components/ui/Pending';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { social, whatsappUrl } from '@/config/social';
import { contacts } from '@/data/contacts';
import { useConsent } from '@/hooks/useConsent';
import { useLanguage } from '@/hooks/useLanguage';
import { grantCategory } from '@/services/consent';
import { directionsUrl, mapEmbedUrl } from '@/utils/maps';

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <li className="flex gap-4 border-b border-line py-5 first:pt-0">
      <span className="flex size-11 shrink-0 items-center justify-center border border-accent-line text-accent">
        {icon}
      </span>
      <div>
        <p className="eyebrow text-[10px] text-fg-subtle">{label}</p>
        <div className="mt-1 text-lg text-fg">{children}</div>
      </div>
    </li>
  );
}

function Contact() {
  const { t, localize, language } = useLanguage();
  const [params] = useSearchParams();
  const { hash } = useLocation();
  const consent = useConsent();
  const whatsapp = whatsappUrl(t('common.whatsappMessage'));
  const iconClass = 'size-5';

  // Lazy-loaded page: scroll to #contact-form once it exists.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <>
      <Seo page="contact" />
      <PageBanner index="12" title={t('nav.contact')} subtitle={t('contact.banner')} />

      <Section>
        <div className="grid gap-16 lg:grid-cols-[1fr_1.3fr]">
          {/* Contact information */}
          <div>
            <SectionHeading
              index="01"
              eyebrow={t('contact.info.eyebrow')}
              title={t('contact.info.title')}
            />
            <Reveal delay={100}>
              <ul className="mt-10">
                <InfoRow
                  icon={<Phone aria-hidden className={iconClass} />}
                  label={t('contact.phone')}
                >
                  {contacts.phone ? (
                    <a
                      href={`tel:${contacts.phone.replace(/\s/g, '')}`}
                      className="hover:text-accent"
                    >
                      {contacts.phone}
                    </a>
                  ) : (
                    <Pending />
                  )}
                </InfoRow>
                <InfoRow
                  icon={<Mail aria-hidden className={iconClass} />}
                  label={t('contact.email')}
                >
                  {contacts.email ? (
                    <a href={`mailto:${contacts.email}`} className="hover:text-accent">
                      {contacts.email}
                    </a>
                  ) : (
                    <Pending />
                  )}
                </InfoRow>
                {contacts.commercialEmail && (
                  <InfoRow
                    icon={<Mail aria-hidden className={iconClass} />}
                    label={t('contact.commercialEmail')}
                  >
                    <a
                      href={`mailto:${contacts.commercialEmail}`}
                      className="break-all hover:text-accent"
                    >
                      {contacts.commercialEmail}
                    </a>
                  </InfoRow>
                )}
                <InfoRow
                  icon={<MapPin aria-hidden className={iconClass} />}
                  label={t('contact.address')}
                >
                  {contacts.address ? (
                    <span className="flex flex-col items-start gap-2">
                      {localize(contacts.address)}
                      {contacts.geo && (
                        <a
                          href={directionsUrl(contacts.geo)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-strong"
                        >
                          <Navigation aria-hidden className="size-4" />
                          {t('contact.directions')}
                          <span className="sr-only"> {t('common.newTab')}</span>
                        </a>
                      )}
                    </span>
                  ) : (
                    <Pending />
                  )}
                </InfoRow>
                {contacts.yard && (
                  <InfoRow
                    icon={<Factory aria-hidden className={iconClass} />}
                    label={t('contact.yard')}
                  >
                    {localize(contacts.yard)}
                  </InfoRow>
                )}
                <InfoRow
                  icon={<Clock aria-hidden className={iconClass} />}
                  label={t('contact.hours')}
                >
                  {contacts.hours ? (
                    <span className="flex flex-col items-start gap-2">
                      {localize(contacts.hours)}
                      <OpenStatusBadge />
                    </span>
                  ) : (
                    <Pending />
                  )}
                </InfoRow>
                <InfoRow
                  icon={<WhatsAppIcon className={iconClass} />}
                  label={t('contact.whatsapp')}
                >
                  {whatsapp ? (
                    <a
                      href={whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-accent"
                    >
                      {contacts.whatsapp}
                      <span className="sr-only"> {t('common.newTab')}</span>
                    </a>
                  ) : (
                    <Pending />
                  )}
                </InfoRow>
                <InfoRow
                  icon={<LinkedInIcon className={iconClass} />}
                  label={t('contact.linkedin')}
                >
                  <a
                    href={social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-copper-300 underline-offset-4 hover:text-accent"
                  >
                    Companhia Ulemba
                    <span className="sr-only"> {t('common.newTab')}</span>
                  </a>
                </InfoRow>
              </ul>
            </Reveal>
          </div>

          {/* Form */}
          <div id="contact-form" className="scroll-mt-28">
            <SectionHeading
              index="02"
              eyebrow={t('contact.form.eyebrow')}
              title={t('contact.form.title')}
            />
            <Reveal
              delay={100}
              className="relative mt-10 border border-line bg-surface p-6 sm:p-10"
            >
              <span aria-hidden className="absolute top-0 left-0 h-px w-24 bg-copper-500" />
              <span aria-hidden className="absolute top-0 left-0 h-24 w-px bg-copper-500" />
              <ContactForm initialType={params.get('type') === 'quote' ? 'quote' : 'general'} />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Map */}
      <section aria-label={t('contact.map')} className="relative border-t border-line">
        {contacts.geo ? (
          <>
            {consent?.maps ? (
              <iframe
                src={mapEmbedUrl(contacts.geo, language)}
                title={t('contact.map')}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[28rem] w-full grayscale-[40%]"
              />
            ) : (
              // Google Maps sets third-party cookies: load only with consent.
              <div className="bg-blueprint flex h-[28rem] items-start bg-band pt-10 sm:items-center sm:pt-0">
                <Container className="flex justify-center sm:justify-end">
                  <div className="flex max-w-sm flex-col items-center gap-4 text-center text-fg-muted">
                    <MapPinned aria-hidden className="size-8 text-accent" strokeWidth={1.25} />
                    <p className="text-sm">{t('contact.mapConsent.text')}</p>
                    <Button variant="outline" onClick={() => grantCategory('maps')}>
                      {t('contact.mapConsent.load')}
                    </Button>
                  </div>
                </Container>
              </div>
            )}
            {/* Address card over the map */}
            <div className="pointer-events-none absolute inset-x-0 bottom-6 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2">
              <Container>
                <div className="pointer-events-auto max-w-sm border border-line bg-band/95 p-6 text-fg shadow-2xl backdrop-blur">
                  <p className="eyebrow text-[10px] text-accent">{t('contact.address')}</p>
                  {contacts.address && (
                    <p className="mt-2 leading-relaxed text-fg-2">{localize(contacts.address)}</p>
                  )}
                  <Button
                    href={directionsUrl(contacts.geo)}
                    newTab
                    icon={Navigation}
                    className="mt-5 w-full"
                  >
                    {t('contact.directions')}
                  </Button>
                </div>
              </Container>
            </div>
          </>
        ) : (
          <div className="bg-blueprint flex h-72 flex-col items-center justify-center gap-3 bg-band px-4 text-center text-fg-subtle">
            <MapPinned aria-hidden className="size-8 text-accent" strokeWidth={1.25} />
            <p>{t('contact.mapPending')}</p>
          </div>
        )}
      </section>
    </>
  );
}

export default Contact;

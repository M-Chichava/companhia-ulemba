import { ArrowRight } from 'lucide-react';
import { LinkedInIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';
import type { TranslationKey } from '@/config/translations';
import { social, whatsappUrl } from '@/config/social';
import { useLanguage } from '@/hooks/useLanguage';
import { ROUTES } from '@/routes/paths';

interface ContactCtaProps {
  titleKey?: TranslationKey;
  textKey?: TranslationKey;
  /** Main button; defaults to the quote request. */
  action?: { to: string; labelKey: TranslationKey };
}

const QUOTE_ACTION = {
  to: `${ROUTES.contact}?type=quote#contact-form`,
  labelKey: 'common.requestQuote',
} satisfies ContactCtaProps['action'];

/** Closing call-to-action band, reused at the bottom of most pages. */
function ContactCta({
  titleKey = 'cta.title',
  textKey = 'cta.text',
  action = QUOTE_ACTION,
}: ContactCtaProps) {
  const { t } = useLanguage();
  const whatsapp = whatsappUrl(t('common.whatsappMessage'));

  return (
    <section className="relative overflow-hidden bg-copper-900 text-white">
      <div aria-hidden className="bg-blueprint absolute inset-0 opacity-70" />
      <div
        aria-hidden
        className="absolute inset-0 bg-linear-to-r from-copper-950 via-copper-900/80 to-copper-700/60"
      />
      {/* Animated horizontal rails */}
      <div aria-hidden className="absolute inset-x-0 top-8 h-px overflow-hidden bg-copper-300/20">
        <div className="h-px w-40 bg-linear-to-r from-transparent via-copper-200 to-transparent motion-safe:animate-rail" />
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-8 h-px bg-copper-300/20" />

      <Container className="relative flex flex-col gap-10 py-20 lg:flex-row lg:items-center lg:justify-between">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-copper-300">{t('cta.eyebrow')}</p>
          <h2 className="mt-4 text-3xl font-semibold sm:text-4xl lg:text-5xl">{t(titleKey)}</h2>
          <p className="mt-5 text-lg text-copper-100/80">{t(textKey)}</p>
        </Reveal>
        <Reveal delay={150} className="flex flex-wrap gap-4">
          <Button to={action.to} size="lg" icon={ArrowRight}>
            {t(action.labelKey)}
          </Button>
          {whatsapp ? (
            <Button href={whatsapp} newTab size="lg" variant="outlineLight">
              <span className="inline-flex items-center gap-2">
                <WhatsAppIcon className="size-5" />
                {t('contact.whatsapp')}
              </span>
            </Button>
          ) : (
            <Button href={social.linkedin} newTab size="lg" variant="outlineLight">
              <span className="inline-flex items-center gap-2">
                <LinkedInIcon className="size-5" />
                {t('contact.linkedin')}
                <span className="sr-only">{t('common.newTab')}</span>
              </span>
            </Button>
          )}
        </Reveal>
      </Container>
    </section>
  );
}

export default ContactCta;

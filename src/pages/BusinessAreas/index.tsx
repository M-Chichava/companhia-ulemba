import { ArrowRight, Plus } from 'lucide-react';
import Seo from '@/components/common/Seo';
import PageBanner from '@/components/layout/PageBanner';
import ContactCta from '@/components/sections/ContactCta';
import Button from '@/components/ui/Button';
import ImageFrame from '@/components/ui/ImageFrame';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { businessAreas } from '@/data/business-areas';
import { useLanguage } from '@/hooks/useLanguage';
import { ROUTES } from '@/routes/paths';
import type { BusinessArea } from '@/types/content';
import { visible } from '@/utils/content';
import { cn } from '@/utils/cn';

/** Full-width row for one business area; the primary area is visually highlighted. */
function AreaRow({ area, index }: { area: BusinessArea; index: number }) {
  const { t, localize } = useLanguage();
  const Icon = area.icon;

  return (
    <article
      className={cn(
        'group relative grid overflow-hidden border',
        // Areas without a photo use the full width rather than show a placeholder.
        area.image && 'lg:grid-cols-2',
        area.primary ? 'border-copper-300 bg-surface' : 'border-line bg-surface',
      )}
    >
      <span aria-hidden className="corner-frame pointer-events-none absolute inset-0 z-10" />
      {area.image && (
        <ImageFrame image={area.image} className="aspect-video lg:aspect-auto lg:min-h-80" />
      )}
      <div className="flex flex-col p-8 lg:p-12">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs text-fg-subtle">
            {String(index + 1).padStart(2, '0')}
          </span>
          {area.primary && (
            <span className="eyebrow bg-copper-400 px-2 py-1 text-[10px] text-ink-950">
              {t('areas.primary')}
            </span>
          )}
        </div>
        <div className="mt-6 flex items-center gap-4">
          <span className="flex size-12 items-center justify-center border border-accent-line text-accent">
            <Icon aria-hidden className="size-6" strokeWidth={1.5} />
          </span>
          <h3 className="text-2xl font-semibold text-fg sm:text-3xl">{localize(area.title)}</h3>
        </div>
        <p className="mt-3 font-medium text-accent">{localize(area.summary)}</p>
        <p className="mt-4 text-lg leading-relaxed text-fg-muted">{localize(area.description)}</p>
        <div className="mt-auto flex flex-wrap gap-3 pt-8">
          {area.href && (
            <Button to={area.href} icon={ArrowRight}>
              {t('areas.explore')}
            </Button>
          )}
          <Button to={`${ROUTES.contact}#contact-form`} variant="outline">
            {t('common.contactUs')}
          </Button>
        </div>
      </div>
    </article>
  );
}

function BusinessAreas() {
  const { t } = useLanguage();
  // Primary area first, then the configured order.
  const areas = visible(businessAreas).sort((a, b) => Number(!!b.primary) - Number(!!a.primary));

  return (
    <>
      <Seo page="businessAreas" />
      <PageBanner index="02" title={t('nav.businessAreas')} subtitle={t('areas.banner')} />

      <Section tone="muted" labelledBy="areas-overview">
        <SectionHeading
          index="01"
          id="areas-overview"
          eyebrow={t('areas.overview.eyebrow')}
          title={t('areas.overview.title')}
          description={t('areas.overview.text')}
        />

        <ul className="mt-14 space-y-8">
          {areas.map((area, i) => (
            <Reveal as="li" key={area.id} delay={i * 100}>
              <AreaRow area={area} index={i} />
            </Reveal>
          ))}
          <Reveal as="li">
            <div className="flex flex-col items-start gap-4 border border-dashed border-line-strong bg-surface/60 p-8 sm:flex-row sm:items-center">
              <span className="flex size-12 shrink-0 items-center justify-center border border-dashed border-copper-400 text-accent">
                <Plus aria-hidden className="size-6" />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-fg">{t('areas.expansion.title')}</h3>
                <p className="mt-1 text-fg-muted">{t('areas.expansion.text')}</p>
              </div>
            </div>
          </Reveal>
        </ul>
      </Section>

      <ContactCta titleKey="areas.cta.title" textKey="areas.cta.text" />
    </>
  );
}

export default BusinessAreas;

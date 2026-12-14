import { ArrowRight, FolderOpen, Info, PackageSearch } from 'lucide-react';
import Seo from '@/components/common/Seo';
import PageBanner from '@/components/layout/PageBanner';
import ContactCta from '@/components/sections/ContactCta';
import EmptyState from '@/components/sections/EmptyState';
import ProjectList from '@/components/sections/projects/ProjectList';
import Button from '@/components/ui/Button';
import FeatureCard from '@/components/ui/FeatureCard';
import Gallery from '@/components/ui/Gallery';
import ImageFrame from '@/components/ui/ImageFrame';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import {
  materialCategories,
  materialsMedia,
  productionCapacity,
  supplyConditions,
  supplyProcess,
  supplyQuality,
  supplyServices,
} from '@/data/materials';
import { projects } from '@/data/projects';
import { useLanguage } from '@/hooks/useLanguage';
import { ROUTES } from '@/routes/paths';
import { visible } from '@/utils/content';

const pad = (n: number) => String(n).padStart(2, '0');
const QUOTE = `${ROUTES.contact}?type=quote#contact-form`;

function Materials() {
  const { t, localize } = useLanguage();
  const categories = visible(materialCategories);
  const services = visible(supplyServices);
  const steps = visible(supplyProcess);
  const quality = visible(supplyQuality);
  const relatedProjects = visible(projects).slice(0, 3);

  return (
    <>
      <Seo page="materials" />
      <PageBanner index="03" title={t('nav.materials')} subtitle={t('materials.banner')} />

      {/* Overview */}
      <Section labelledBy="supply-title">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="group relative order-last lg:order-first">
            <ImageFrame image={materialsMedia.overview} className="aspect-4/5" />
            <span aria-hidden className="corner-frame pointer-events-none absolute -inset-3" />
          </Reveal>
          <div>
            <SectionHeading
              index="01"
              id="supply-title"
              eyebrow={t('materials.overview.eyebrow')}
              title={t('materials.overview.title')}
              description={t('materials.overview.text')}
            />
            <Reveal delay={150} className="mt-8 border border-line bg-surface-2 p-6">
              <p className="eyebrow text-[10px] text-accent">{t('materials.capacity')}</p>
              <p className="mt-2 font-display text-3xl font-semibold text-fg sm:text-4xl">
                {localize(productionCapacity.value)}{' '}
                <span className="text-lg font-medium text-fg-muted sm:text-xl">
                  {localize(productionCapacity.label)}
                </span>
              </p>
              <p className="mt-3 text-sm leading-relaxed text-fg-subtle">
                {localize(productionCapacity.note)}
              </p>
            </Reveal>
            <Reveal delay={200} className="mt-8">
              <Button to={QUOTE} icon={ArrowRight}>
                {t('common.requestQuote')}
              </Button>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Material categories */}
      <Section tone="muted" labelledBy="categories-title" id="catalogue">
        <SectionHeading
          index="02"
          id="categories-title"
          eyebrow={t('materials.categories.eyebrow')}
          title={t('materials.categories.title')}
        />
        <div className="mt-14">
          {categories.length > 0 ? (
            <ul className="grid gap-6 md:grid-cols-2">
              {categories.map((item, i) => {
                const Icon = item.icon;
                return (
                  <Reveal as="li" key={item.id} delay={(i % 2) * 100}>
                    <article className="group relative flex h-full flex-col border border-line bg-surface transition-colors duration-300 hover:border-copper-300">
                      <span
                        aria-hidden
                        className="corner-frame pointer-events-none absolute inset-0 z-10"
                      />
                      {item.image && (
                        <div className="overflow-hidden">
                          <ImageFrame
                            image={item.image}
                            className="aspect-video transition-transform duration-700 group-hover:scale-105 motion-reduce:group-hover:scale-100"
                          />
                        </div>
                      )}
                      <div className="flex flex-1 flex-col p-7 lg:p-9">
                        <div className="flex items-center justify-between gap-4">
                          <span className="flex size-12 items-center justify-center border border-accent-line text-accent">
                            <Icon aria-hidden className="size-6" strokeWidth={1.5} />
                          </span>
                          <span className="font-mono text-xs text-fg-subtle">{pad(i + 1)}</span>
                        </div>
                        <h3 className="mt-5 text-2xl font-semibold text-fg">
                          {localize(item.title)}
                        </h3>
                        <p className="mt-1 font-medium text-accent">{localize(item.summary)}</p>
                        <p className="mt-3 leading-relaxed text-fg-muted">
                          {localize(item.description)}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </ul>
          ) : (
            <EmptyState
              icon={PackageSearch}
              title={t('materials.categories.title')}
              text={t('materials.categories.empty')}
              action={
                <Button to={QUOTE} icon={ArrowRight}>
                  {t('common.contactUs')}
                </Button>
              }
            />
          )}
        </div>
      </Section>

      {/* Photo gallery */}
      {materialsMedia.gallery.length > 0 && (
        <Section labelledBy="gallery-title">
          <SectionHeading
            index="03"
            id="gallery-title"
            eyebrow={t('materials.gallery.eyebrow')}
            title={t('materials.gallery.title')}
          />
          <Reveal className="mt-14">
            <Gallery images={materialsMedia.gallery} />
          </Reveal>
          <Reveal className="mt-10">
            <Button to={ROUTES.gallery} variant="outline" icon={ArrowRight}>
              {t('materials.gallery.more')}
            </Button>
          </Reveal>
        </Section>
      )}

      {/* Supply services */}
      {services.length > 0 && (
        <Section labelledBy="supply-services-title">
          <SectionHeading
            index="04"
            id="supply-services-title"
            eyebrow={t('materials.services.eyebrow')}
            title={t('materials.services.title')}
          />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((item, i) => (
              <Reveal as="li" key={item.id} delay={i * 100}>
                <FeatureCard
                  icon={item.icon}
                  title={localize(item.title)}
                  description={localize(item.description)}
                />
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-8 flex gap-4 border-l-2 border-copper-400 bg-accent-soft p-6">
            <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-accent" />
            <div>
              <p className="eyebrow text-[10px] text-accent">{t('materials.conditions')}</p>
              <p className="mt-2 leading-relaxed text-fg-2">{localize(supplyConditions)}</p>
            </div>
          </Reveal>
        </Section>
      )}

      {/* Ordering process */}
      {steps.length > 0 && (
        <Section tone="dark" labelledBy="process-title">
          <SectionHeading
            index="05"
            id="process-title"
            tone="dark"
            eyebrow={t('materials.process.eyebrow')}
            title={t('materials.process.title')}
          />
          <Reveal className="relative mt-16">
            {/* Connecting rail (desktop), drawn when revealed */}
            <div aria-hidden className="absolute top-6 right-0 left-0 hidden h-px bg-line lg:block">
              <div className="h-px origin-left bg-linear-to-r from-copper-300 to-copper-600 transition-transform delay-300 duration-2000 ease-out in-data-[reveal=hidden]:scale-x-0" />
            </div>
            <ol className="grid gap-10 lg:grid-cols-5 lg:gap-6">
              {steps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <li key={step.id} className="relative">
                    <span className="relative z-10 flex size-12 items-center justify-center border border-copper-400 bg-band text-accent">
                      {Icon ? <Icon aria-hidden className="size-5" /> : pad(i + 1)}
                    </span>
                    <p className="mt-6 font-mono text-xs text-fg-subtle">{pad(i + 1)}</p>
                    <h3 className="mt-2 text-lg font-semibold text-fg">{localize(step.title)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                      {localize(step.description)}
                    </p>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </Section>
      )}

      {/* Quality */}
      {quality.length > 0 && (
        <Section labelledBy="quality-title">
          <SectionHeading
            index="06"
            id="quality-title"
            eyebrow={t('materials.quality.eyebrow')}
            title={t('materials.quality.title')}
          />
          <ul className="mt-14 grid gap-6 md:grid-cols-3">
            {quality.map((item, i) => (
              <Reveal as="li" key={item.id} delay={i * 100}>
                <FeatureCard
                  icon={item.icon}
                  title={localize(item.title)}
                  description={localize(item.description)}
                />
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      {/* Projects supplied */}
      <Section tone="muted" labelledBy="materials-projects-title">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="07"
            id="materials-projects-title"
            eyebrow={t('materials.projects.eyebrow')}
            title={t('materials.projects.title')}
          />
          {relatedProjects.length > 0 && (
            <Reveal>
              <Button to={ROUTES.projects} variant="outline" icon={ArrowRight}>
                {t('common.viewAll')}
              </Button>
            </Reveal>
          )}
        </div>
        <div className="mt-14">
          {relatedProjects.length > 0 ? (
            <ProjectList projects={relatedProjects} />
          ) : (
            <EmptyState
              icon={FolderOpen}
              title={t('projects.empty.title')}
              text={t('projects.empty.text')}
            />
          )}
        </div>
      </Section>

      <ContactCta titleKey="materials.cta.title" textKey="materials.cta.text" />
    </>
  );
}

export default Materials;

import { ArrowRight, ArrowUpRight, FolderOpen, Plus } from 'lucide-react';
import { Link } from 'react-router';
import Button from '@/components/ui/Button';
import FeatureCard from '@/components/ui/FeatureCard';
import ImageFrame from '@/components/ui/ImageFrame';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import EmptyState from '@/components/sections/EmptyState';
import NewsCard from '@/components/sections/news/NewsCard';
import ProjectList from '@/components/sections/projects/ProjectList';
import Gallery from '@/components/ui/Gallery';
import { businessAreas } from '@/data/business-areas';
import { company } from '@/data/company';
import { galleryImages } from '@/data/gallery';
import { latestNews } from '@/data/news';
import { projects } from '@/data/projects';
import { materialCategories } from '@/data/materials';
import { useLanguage } from '@/hooks/useLanguage';
import { ROUTES } from '@/routes/paths';
import { visible } from '@/utils/content';
import { cn } from '@/utils/cn';

const pad = (n: number) => String(n).padStart(2, '0');

export function CompanyOverview() {
  const { t, localize } = useLanguage();

  return (
    <Section id="overview" labelledBy="overview-title">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            index="01"
            id="overview-title"
            eyebrow={t('home.overview.eyebrow')}
            title={t('home.overview.title')}
          />
          <Reveal delay={100} className="mt-6 space-y-4 text-lg leading-relaxed text-fg-muted">
            {company.overview.map((p, i) => (
              <p key={i}>{localize(p)}</p>
            ))}
          </Reveal>
          <Reveal delay={200} className="mt-8">
            <Button to={ROUTES.about} variant="outline" icon={ArrowRight}>
              {t('common.learnMore')}
            </Button>
          </Reveal>
        </div>

        <Reveal delay={150} className="group relative">
          <ImageFrame image={company.images.overview} className="aspect-4/3" />
          <span aria-hidden className="corner-frame pointer-events-none absolute -inset-3" />
          <div className="absolute -bottom-6 left-6 max-w-xs border border-line bg-band p-5 text-fg shadow-xl sm:-right-6 sm:left-auto">
            <p className="eyebrow text-[10px] text-accent">{t('areas.primary')}</p>
            <p className="mt-2 font-display text-lg font-semibold">
              {localize(businessAreas[0].title)}
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

export function FeaturedAreas() {
  const { t, localize } = useLanguage();
  const areas = visible(businessAreas);

  return (
    <Section tone="dark" labelledBy="areas-title">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          index="02"
          id="areas-title"
          tone="dark"
          eyebrow={t('home.areas.eyebrow')}
          title={t('home.areas.title')}
        />
        <Reveal>
          <Button to={ROUTES.businessAreas} variant="outline" icon={ArrowRight}>
            {t('common.viewAll')}
          </Button>
        </Reveal>
      </div>

      <ul className="mt-14 grid gap-6 lg:grid-cols-3">
        {areas.map((area, i) => (
          <Reveal
            as="li"
            key={area.id}
            delay={i * 100}
            className={cn(area.primary && 'lg:col-span-2')}
          >
            <FeatureCard
              tone="dark"
              icon={area.icon}
              index={pad(i + 1)}
              title={localize(area.title)}
              description={localize(area.description)}
              className={cn(area.primary && 'lg:p-10')}
              footer={
                area.href && (
                  <Link
                    to={area.href}
                    className="inline-flex items-center gap-2 font-semibold text-accent hover:text-accent-strong"
                  >
                    {t('areas.explore')}
                    <ArrowUpRight aria-hidden className="size-4" />
                  </Link>
                )
              }
            />
          </Reveal>
        ))}
        <Reveal as="li" delay={areas.length * 100}>
          <div className="flex h-full flex-col justify-center border border-dashed border-line-strong p-7 text-fg-subtle">
            <Plus aria-hidden className="size-8 text-accent" strokeWidth={1.25} />
            <h3 className="mt-5 text-lg font-semibold text-fg">{t('areas.expansion.title')}</h3>
            <p className="mt-2 text-sm leading-relaxed">{t('areas.expansion.text')}</p>
          </div>
        </Reveal>
      </ul>
    </Section>
  );
}

export function FeaturedMaterials() {
  const { t, localize } = useLanguage();
  const services = visible(materialCategories).filter((s) => s.featured);

  return (
    <Section tone="muted" labelledBy="services-title">
      <SectionHeading
        index="03"
        id="services-title"
        eyebrow={t('home.materials.eyebrow')}
        title={t('home.materials.title')}
        description={services.length === 0 ? t('materials.categories.empty') : undefined}
      />
      {services.length > 0 && (
        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal as="li" key={service.id} delay={i * 100}>
              <FeatureCard
                icon={service.icon}
                index={pad(i + 1)}
                title={localize(service.title)}
                description={localize(service.summary)}
              />
            </Reveal>
          ))}
        </ul>
      )}
      <Reveal className="mt-10">
        <Button to={ROUTES.materials} icon={ArrowRight}>
          {t('home.hero.secondary')}
        </Button>
      </Reveal>
    </Section>
  );
}

export function GalleryTeaser() {
  const { t } = useLanguage();
  const images = galleryImages.filter((image) => image.featured).slice(0, 6);
  if (images.length === 0) return null;

  return (
    <Section labelledBy="gallery-teaser-title">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          index="04"
          id="gallery-teaser-title"
          eyebrow={t('home.gallery.eyebrow')}
          title={t('home.gallery.title')}
        />
        <Reveal>
          <Button to={ROUTES.gallery} variant="outline" icon={ArrowRight}>
            {t('home.gallery.more')}
          </Button>
        </Reveal>
      </div>
      <Reveal className="mt-14">
        <Gallery images={images} />
      </Reveal>
    </Section>
  );
}

export function LatestNews() {
  const { t } = useLanguage();
  const items = latestNews().slice(0, 3);
  if (items.length === 0) return null;

  return (
    <Section labelledBy="news-teaser-title">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          index="06"
          id="news-teaser-title"
          eyebrow={t('home.news.eyebrow')}
          title={t('home.news.title')}
        />
        <Reveal>
          <Button to={ROUTES.news} variant="outline" icon={ArrowRight}>
            {t('common.viewAll')}
          </Button>
        </Reveal>
      </div>
      <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <Reveal as="li" key={item.id} delay={i * 100}>
            <NewsCard item={item} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

export function FeaturedProjects() {
  const { t } = useLanguage();
  const featured = visible(projects)
    .filter((p) => p.featured)
    .slice(0, 3);

  return (
    <Section tone="muted" labelledBy="projects-title">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          index="05"
          id="projects-title"
          eyebrow={t('home.projects.eyebrow')}
          title={t('home.projects.title')}
        />
        {featured.length > 0 && (
          <Reveal>
            <Button to={ROUTES.projects} variant="outline" icon={ArrowRight}>
              {t('common.viewAll')}
            </Button>
          </Reveal>
        )}
      </div>
      <div className="mt-14">
        {featured.length > 0 ? (
          <ProjectList projects={featured} />
        ) : (
          <EmptyState
            icon={FolderOpen}
            title={t('projects.empty.title')}
            text={t('projects.empty.text')}
          />
        )}
      </div>
    </Section>
  );
}

export function Differentiators() {
  const { t, localize } = useLanguage();
  const items = visible(company.differentiators);
  if (items.length === 0) return null;

  return (
    <Section tone="dark" labelledBy="values-title">
      <SectionHeading
        index="07"
        id="values-title"
        tone="dark"
        eyebrow={t('home.values.eyebrow')}
        title={t('home.values.title')}
      />
      <ul className="mt-14 grid gap-6 md:grid-cols-3">
        {items.map((item, i) => (
          <Reveal as="li" key={item.id} delay={i * 120}>
            <FeatureCard
              tone="dark"
              icon={item.icon}
              index={pad(i + 1)}
              title={localize(item.title)}
              description={localize(item.description)}
            />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, BriefcaseBusiness, FileText, Handshake } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Seo from '@/components/common/Seo';
import PageBanner from '@/components/layout/PageBanner';
import ContactCta from '@/components/sections/ContactCta';
import FeatureCard from '@/components/ui/FeatureCard';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { partnershipAreas, partnershipIntro } from '@/data/partnerships';
import { useLanguage } from '@/hooks/useLanguage';
import { ROUTES } from '@/routes/paths';
import { isVisible, visible } from '@/utils/content';

const pad = (n: number) => String(n).padStart(2, '0');

/** Card that links to another page; the whole card is clickable. */
function LinkCard({
  to,
  icon: Icon,
  title,
  text,
  cta,
}: {
  to: string;
  icon: LucideIcon;
  title: string;
  text: string;
  cta: ReactNode;
}) {
  return (
    <article className="group relative flex h-full flex-col border border-line bg-surface p-7 transition-colors duration-300 hover:border-copper-400">
      <span aria-hidden className="corner-frame pointer-events-none absolute inset-0" />
      <span className="flex size-12 items-center justify-center border border-accent-line text-accent transition-colors group-hover:bg-accent-soft">
        <Icon aria-hidden className="size-6" strokeWidth={1.5} />
      </span>
      <h3 className="mt-5 text-xl font-semibold text-fg">
        <Link to={to} className="after:absolute after:inset-0 focus-visible:outline-none">
          {title}
        </Link>
      </h3>
      <p className="mt-3 leading-relaxed text-fg-muted">{text}</p>
      <p className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent">
        {cta}
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </p>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden ring-2 ring-copper-500 group-has-[:focus-visible]:block"
      />
    </article>
  );
}

function Opportunities() {
  const { t, localize } = useLanguage();
  const areas = visible(partnershipAreas);

  const links = [
    {
      to: ROUTES.tenders,
      icon: FileText,
      title: t('nav.tenders'),
      text: t('opportunities.tenders.text'),
    },
    {
      to: ROUTES.careers,
      icon: BriefcaseBusiness,
      title: t('nav.careers'),
      text: t('opportunities.careers.text'),
    },
    {
      to: `${ROUTES.contact}#contact-form`,
      icon: Handshake,
      title: t('opportunities.propose.title'),
      text: t('opportunities.propose.text'),
    },
  ];

  return (
    <>
      <Seo page="opportunities" />
      <PageBanner
        index="08"
        title={t('opportunities.title')}
        subtitle={t('opportunities.banner')}
      />

      <Section labelledBy="partnerships-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <SectionHeading
            index="01"
            id="partnerships-title"
            eyebrow={t('opportunities.intro.eyebrow')}
            title={t('opportunities.intro.title')}
          />
          {isVisible(partnershipIntro) && (
            <Reveal delay={100}>
              <p className="border-l-2 border-copper-400 pl-6 font-display text-xl leading-relaxed text-fg sm:text-2xl">
                {localize(partnershipIntro.text)}
              </p>
            </Reveal>
          )}
        </div>
      </Section>

      {areas.length > 0 && (
        <Section tone="muted" labelledBy="partnership-areas-title">
          <SectionHeading
            index="02"
            id="partnership-areas-title"
            eyebrow={t('opportunities.areas.eyebrow')}
            title={t('opportunities.areas.title')}
          />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((area, i) => (
              <Reveal as="li" key={area.id} delay={i * 100}>
                <FeatureCard
                  icon={area.icon}
                  index={pad(i + 1)}
                  title={localize(area.title)}
                  description={localize(area.description)}
                />
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      <Section labelledBy="more-title">
        <SectionHeading
          index="03"
          id="more-title"
          eyebrow={t('opportunities.more.eyebrow')}
          title={t('opportunities.more.title')}
        />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {links.map((link, i) => (
            <Reveal as="li" key={link.to} delay={i * 100}>
              <LinkCard {...link} cta={t('common.learnMore')} />
            </Reveal>
          ))}
        </ul>
      </Section>

      <ContactCta
        titleKey="opportunities.cta.title"
        textKey="opportunities.cta.text"
        action={{ to: `${ROUTES.contact}#contact-form`, labelKey: 'common.contactUs' }}
      />
    </>
  );
}

export default Opportunities;

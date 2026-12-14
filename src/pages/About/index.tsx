import { Download, Eye, Quote, Target } from 'lucide-react';
import Seo from '@/components/common/Seo';
import PageBanner from '@/components/layout/PageBanner';
import ContactCta from '@/components/sections/ContactCta';
import Button from '@/components/ui/Button';
import FeatureCard from '@/components/ui/FeatureCard';
import ImageFrame from '@/components/ui/ImageFrame';
import Reveal from '@/components/ui/Reveal';
import Section, { type Tone } from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { company } from '@/data/company';
import { contacts } from '@/data/contacts';
import { documents } from '@/data/documents';
import { useLanguage } from '@/hooks/useLanguage';
import type { IconLabel, TextBlock } from '@/types/content';
import { assetUrl } from '@/utils/asset';
import { cn } from '@/utils/cn';
import { isVisible, visible } from '@/utils/content';
import { formatDate } from '@/utils/date';

const pad = (n: number) => String(n).padStart(2, '0');

function BlockGrid({
  id,
  index,
  eyebrow,
  title,
  items,
  tone = 'light',
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  items: TextBlock[];
  tone?: Tone;
}) {
  const { localize } = useLanguage();
  const shown = visible(items);
  if (shown.length === 0) return null;

  return (
    <Section tone={tone} labelledBy={id}>
      <SectionHeading index={index} id={id} tone={tone} eyebrow={eyebrow} title={title} />
      <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((item, i) => (
          <Reveal as="li" key={item.id} delay={i * 100}>
            <FeatureCard
              tone={tone}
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

/** One box of the organisational chart. */
function OrgBox({ unit, primary = false }: { unit: IconLabel; primary?: boolean }) {
  const { localize } = useLanguage();
  const Icon = unit.icon;

  return (
    <div
      className={cn(
        'flex h-full items-center gap-4 border p-5',
        primary ? 'border-copper-400 bg-band text-fg' : 'border-line bg-surface text-fg',
      )}
    >
      <span
        className={cn(
          'flex size-11 shrink-0 items-center justify-center border text-accent',
          primary ? 'border-copper-400' : 'border-accent-line',
        )}
      >
        <Icon aria-hidden className="size-5" strokeWidth={1.5} />
      </span>
      <span className={cn('font-semibold', primary && 'font-display text-lg')}>
        {localize(unit.title)}
      </span>
    </div>
  );
}

function About() {
  const { t, localize, language } = useLanguage();
  const statements = [
    { key: 'mission', label: t('about.mission'), icon: Target, statement: company.mission },
    { key: 'vision', label: t('about.vision'), icon: Eye, statement: company.vision },
  ].filter((s) => isVisible(s.statement));
  const values = visible(company.values);
  const message = visible(company.message);
  const profile = visible(documents).find((d) => d.category === 'profile');
  const partners = company.partners;

  const facts = [
    { label: t('about.facts.founded'), value: formatDate(company.legal.founded, language) },
    { label: t('about.facts.capital'), value: localize(company.legal.shareCapital) },
    contacts.yard && { label: t('about.facts.yard'), value: localize(contacts.yard) },
  ].filter((f): f is { label: string; value: string } => Boolean(f));

  return (
    <>
      <Seo page="about" />
      <PageBanner index="01" title={t('nav.about')} subtitle={t('about.banner')} />

      {/* Introduction */}
      <Section labelledBy="intro-title">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              index="01"
              id="intro-title"
              eyebrow={t('about.intro.eyebrow')}
              title={t('about.intro.title')}
            />
            <Reveal delay={100} className="mt-6 space-y-4 text-lg leading-relaxed text-fg-muted">
              <p className="font-display text-xl text-fg">{localize(company.intro)}</p>
              {company.overview.map((p, i) => (
                <p key={i}>{localize(p)}</p>
              ))}
            </Reveal>
            <Reveal delay={150}>
              <dl className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-3">
                {facts.map(({ label, value }) => (
                  <div key={label} className="bg-surface p-4">
                    <dt className="eyebrow text-[10px] text-fg-subtle">{label}</dt>
                    <dd className="mt-1.5 text-sm font-semibold text-fg">{value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            {profile && (
              <Reveal delay={200} className="mt-8">
                <Button href={assetUrl(profile.file)} newTab variant="outline" icon={Download}>
                  {t('about.profile')}
                </Button>
              </Reveal>
            )}
          </div>
          <Reveal delay={150} className="group relative">
            <ImageFrame image={company.images.about} className="aspect-4/5" />
            <span aria-hidden className="corner-frame pointer-events-none absolute -inset-3" />
          </Reveal>
        </div>
      </Section>

      {/* Message from the Administration */}
      {message.length > 0 && (
        <Section tone="dark" labelledBy="message-title">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
            <SectionHeading
              index="02"
              id="message-title"
              tone="dark"
              eyebrow={t('about.message.eyebrow')}
              title={t('about.message.title')}
            />
            <Reveal delay={100}>
              <figure className="relative border-l-2 border-copper-400 pl-8 sm:pl-10">
                <Quote
                  aria-hidden
                  className="absolute -top-2 -left-5 size-10 bg-band p-1.5 text-accent"
                  strokeWidth={1.5}
                />
                <blockquote className="space-y-5 text-lg leading-relaxed text-fg-2 sm:text-xl">
                  {message.map((p) => (
                    <p key={p.id}>{localize(p.text)}</p>
                  ))}
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span aria-hidden className="h-px w-10 bg-copper-400" />
                  <span>
                    <span className="block font-display text-lg font-semibold text-fg">
                      {company.administrator.name}
                    </span>
                    <span className="eyebrow text-[10px] text-accent">
                      {localize(company.administrator.role)}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </Section>
      )}

      {/* History */}
      {company.history && company.history.length > 0 && (
        <Section tone="muted" labelledBy="history-title">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
            <SectionHeading
              index="03"
              id="history-title"
              eyebrow={t('about.history.eyebrow')}
              title={t('about.history.title')}
            />
            <Reveal delay={100}>
              <ol className="relative space-y-10 border-l border-line pl-8">
                {company.history.map((p, i) => (
                  <li key={i} className="relative">
                    <span
                      aria-hidden
                      className="absolute top-1.5 -left-[2.3rem] size-3 border border-copper-400 bg-surface-2"
                    />
                    <p className="eyebrow text-accent">
                      {i === 0
                        ? `${formatDate(company.legal.founded, language)} · ${t('about.history.founded')}`
                        : t('about.history.today')}
                    </p>
                    <p className="mt-3 text-lg leading-relaxed text-fg-muted">{localize(p)}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Section>
      )}

      {/* Mission, vision and values */}
      {(statements.length > 0 || values.length > 0) && (
        <Section tone="dark" labelledBy="mvv-title">
          <SectionHeading
            index="04"
            id="mvv-title"
            tone="dark"
            eyebrow={t('about.mvv.eyebrow')}
            title={t('about.mvv.title')}
          />
          {statements.length > 0 && (
            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              {statements.map(({ key, label, icon: Icon, statement }, i) => (
                <Reveal key={key} delay={i * 120}>
                  <figure className="group relative h-full border border-line bg-surface/60 p-8 lg:p-10">
                    <span
                      aria-hidden
                      className="corner-frame pointer-events-none absolute inset-0"
                    />
                    <div className="flex items-center gap-3">
                      <Icon aria-hidden className="size-5 text-accent" />
                      <figcaption className="eyebrow text-accent">{label}</figcaption>
                    </div>
                    <blockquote className="mt-6 font-display text-xl leading-relaxed text-fg sm:text-2xl">
                      {localize(statement.text)}
                    </blockquote>
                  </figure>
                </Reveal>
              ))}
            </div>
          )}
          {values.length > 0 && (
            <>
              <h3 className="eyebrow mt-16 text-accent">{t('about.values')}</h3>
              <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {values.map((value, i) => (
                  <Reveal as="li" key={value.id} delay={(i % 3) * 100}>
                    <FeatureCard
                      tone="dark"
                      icon={value.icon}
                      title={localize(value.title)}
                      description={localize(value.description)}
                    />
                  </Reveal>
                ))}
              </ul>
            </>
          )}
        </Section>
      )}

      {/* Organisational structure */}
      <Section labelledBy="structure-title">
        <SectionHeading
          index="05"
          id="structure-title"
          eyebrow={t('about.structure.eyebrow')}
          title={t('about.structure.title')}
        />
        <Reveal className="mt-14">
          <div className="mx-auto max-w-md">
            <OrgBox unit={company.structure.management} primary />
          </div>
          <div aria-hidden className="mx-auto h-8 w-px bg-copper-400" />
          <h3 className="sr-only">{t('about.structure.functions')}</h3>
          <div className="relative">
            {/* Horizontal rail joining the four functional areas (desktop). */}
            <div
              aria-hidden
              className="absolute top-0 right-[12.5%] left-[12.5%] hidden h-px bg-copper-400 lg:block"
            />
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:pt-8">
              {company.structure.functions.map((unit) => (
                <li key={unit.id} className="relative">
                  <span
                    aria-hidden
                    className="absolute -top-8 left-1/2 hidden h-8 w-px bg-copper-400 lg:block"
                  />
                  <OrgBox unit={unit} />
                </li>
              ))}
            </ul>
          </div>
          <h3 className="eyebrow mt-14 text-accent">{t('about.structure.activities')}</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {company.structure.activities.map((unit) => (
              <li key={unit.id}>
                <OrgBox unit={unit} />
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      {/* Clients and partners */}
      <Section tone="muted" labelledBy="clients-title" id="clients">
        <SectionHeading
          index="06"
          id="clients-title"
          eyebrow={t('about.clients.eyebrow')}
          title={t('about.clients.title')}
          description={localize(company.clientsIntro)}
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {company.clientSegments.map((segment, i) => {
            const Icon = segment.icon;
            return (
              <Reveal as="li" key={segment.id} delay={i * 80}>
                <div className="flex h-full flex-col gap-4 border border-line bg-surface p-6">
                  <Icon aria-hidden className="size-7 text-accent" strokeWidth={1.25} />
                  <span className="font-semibold text-fg">{localize(segment.title)}</span>
                </div>
              </Reveal>
            );
          })}
        </ul>
        {partners.length > 0 && (
          <>
            <h3 className="eyebrow mt-16 text-accent">{t('about.partners.title')}</h3>
            <ul className="mt-6 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-5">
              {partners.map((partner) => (
                <li
                  key={partner.id}
                  className="flex min-h-28 items-center justify-center bg-surface p-6 text-center"
                >
                  {partner.logo ? (
                    <img
                      src={assetUrl(partner.logo.src)}
                      alt={partner.name}
                      loading="lazy"
                      className="max-h-14 w-auto object-contain"
                    />
                  ) : (
                    <span className="font-semibold text-fg">{partner.name}</span>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}
      </Section>

      <BlockGrid
        id="commitments-title"
        index="07"
        eyebrow={t('about.commitments.eyebrow')}
        title={t('about.commitments.title')}
        items={company.commitments}
      />
      <BlockGrid
        id="hse-title"
        index="08"
        eyebrow={t('about.hse.eyebrow')}
        title={t('about.hse.title')}
        items={company.qualityHealthSafety}
      />
      <BlockGrid
        id="objectives-title"
        index="09"
        tone="muted"
        eyebrow={t('about.objectives.eyebrow')}
        title={t('about.objectives.title')}
        items={company.objectives}
      />

      <ContactCta />
    </>
  );
}

export default About;

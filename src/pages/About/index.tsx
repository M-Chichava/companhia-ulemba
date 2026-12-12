import { Eye, History, Target } from 'lucide-react';
import Seo from '@/components/common/Seo';
import PageBanner from '@/components/layout/PageBanner';
import ContactCta from '@/components/sections/ContactCta';
import FeatureCard from '@/components/ui/FeatureCard';
import ImageFrame from '@/components/ui/ImageFrame';
import Reveal from '@/components/ui/Reveal';
import Section, { type Tone } from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { company } from '@/data/company';
import { useLanguage } from '@/hooks/useLanguage';
import type { TextBlock } from '@/types/content';
import { isVisible, visible } from '@/utils/content';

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

function About() {
  const { t, localize } = useLanguage();
  const statements = [
    { key: 'mission', label: t('about.mission'), icon: Target, statement: company.mission },
    { key: 'vision', label: t('about.vision'), icon: Eye, statement: company.vision },
  ].filter((s) => isVisible(s.statement));
  const values = visible(company.values);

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
            <Reveal delay={100} className="mt-6 space-y-4 text-lg leading-relaxed text-ink-600">
              <p className="font-display text-xl text-ink-900">{localize(company.intro)}</p>
              {company.overview.map((p, i) => (
                <p key={i}>{localize(p)}</p>
              ))}
            </Reveal>
          </div>
          <Reveal delay={150} className="group relative">
            <ImageFrame image={company.images.about} className="aspect-4/5" />
            <span aria-hidden className="corner-frame pointer-events-none absolute -inset-3" />
          </Reveal>
        </div>
      </Section>

      {/* History */}
      <Section tone="muted" labelledBy="history-title">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeading
            index="02"
            id="history-title"
            eyebrow={t('about.history.eyebrow')}
            title={t('about.history.title')}
          />
          <Reveal delay={100} className="space-y-4 text-lg leading-relaxed text-ink-600">
            {company.history ? (
              company.history.map((p, i) => <p key={i}>{localize(p)}</p>)
            ) : (
              <div className="flex items-start gap-4 border border-dashed border-ink-300 bg-white p-6">
                <History
                  aria-hidden
                  className="mt-1 size-6 shrink-0 text-copper-600"
                  strokeWidth={1.5}
                />
                <p>{t('about.history.pending')}</p>
              </div>
            )}
          </Reveal>
        </div>
      </Section>

      {/* Mission, vision and values */}
      {(statements.length > 0 || values.length > 0) && (
        <Section tone="dark" labelledBy="mvv-title">
          <SectionHeading
            index="03"
            id="mvv-title"
            tone="dark"
            eyebrow={t('about.mvv.eyebrow')}
            title={t('about.mvv.title')}
          />
          {statements.length > 0 && (
            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              {statements.map(({ key, label, icon: Icon, statement }, i) => (
                <Reveal key={key} delay={i * 120}>
                  <figure className="group relative h-full border border-white/10 bg-ink-900/60 p-8 lg:p-10">
                    <span
                      aria-hidden
                      className="corner-frame pointer-events-none absolute inset-0"
                    />
                    <div className="flex items-center gap-3">
                      <Icon aria-hidden className="size-5 text-copper-400" />
                      <figcaption className="eyebrow text-copper-300">{label}</figcaption>
                    </div>
                    <blockquote className="mt-6 font-display text-xl leading-relaxed text-white sm:text-2xl">
                      {localize(statement.text)}
                    </blockquote>
                  </figure>
                </Reveal>
              ))}
            </div>
          )}
          {values.length > 0 && (
            <>
              <h3 className="eyebrow mt-16 text-copper-300">{t('about.values')}</h3>
              <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {values.map((value, i) => (
                  <Reveal as="li" key={value.id} delay={i * 100}>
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

      <BlockGrid
        id="commitments-title"
        index="04"
        eyebrow={t('about.commitments.eyebrow')}
        title={t('about.commitments.title')}
        items={company.commitments}
      />
      <BlockGrid
        id="hse-title"
        index="05"
        tone="muted"
        eyebrow={t('about.hse.eyebrow')}
        title={t('about.hse.title')}
        items={company.qualityHealthSafety}
      />
      <BlockGrid
        id="objectives-title"
        index="06"
        eyebrow={t('about.objectives.eyebrow')}
        title={t('about.objectives.title')}
        items={company.objectives}
      />

      <ContactCta />
    </>
  );
}

export default About;

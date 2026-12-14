import {
  BriefcaseBusiness,
  CalendarClock,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import Seo from '@/components/common/Seo';
import PageBanner from '@/components/layout/PageBanner';
import EmptyState from '@/components/sections/EmptyState';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { jobOpenings, recruitment } from '@/data/careers';
import { useLanguage } from '@/hooks/useLanguage';
import type { JobOpening } from '@/types/content';
import { visible } from '@/utils/content';
import { formatDate, isPastDeadline } from '@/utils/date';
import { mailtoUrl } from '@/utils/mailto';

function BulletList({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="eyebrow text-accent">{title}</h4>
      <ul className="mt-3 space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3 leading-relaxed text-fg-muted">
            <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-copper-400" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Expandable job card (native <details>, so it works without JavaScript). */
function JobCard({ job }: { job: JobOpening }) {
  const { t, localize, language } = useLanguage();
  const title = localize(job.title);
  const responsibilities = job.responsibilities ? localize(job.responsibilities) : [];
  const requirements = job.requirements ? localize(job.requirements) : [];

  return (
    <details className="group border border-line bg-surface open:border-copper-400">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 p-6 sm:p-8 [&::-webkit-details-marker]:hidden">
        <div>
          <p className="font-mono text-xs text-fg-subtle">
            <span className="sr-only">{t('common.reference')}: </span>
            {job.reference}
          </p>
          <h3 className="mt-2 text-xl font-semibold text-fg sm:text-2xl">{title}</h3>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg-muted">
            <li className="flex items-center gap-1.5">
              <MapPin aria-hidden className="size-4 text-accent" />
              <span className="sr-only">{t('careers.location')}: </span>
              {localize(job.location)}
            </li>
            <li className="flex items-center gap-1.5">
              <Clock aria-hidden className="size-4 text-accent" />
              <span className="sr-only">{t('careers.type')}: </span>
              {localize(job.employmentType)}
            </li>
            {job.deadline && (
              <li className="flex items-center gap-1.5">
                <CalendarClock aria-hidden className="size-4 text-accent" />
                {t('careers.deadline')}{' '}
                <time dateTime={job.deadline}>{formatDate(job.deadline, language)}</time>
              </li>
            )}
          </ul>
        </div>
        <span className="flex shrink-0 items-center gap-2 text-sm font-semibold text-accent">
          <span className="hidden sm:inline">{t('careers.details')}</span>
          <ChevronDown
            aria-hidden
            className="size-5 transition-transform duration-300 group-open:rotate-180"
          />
        </span>
      </summary>

      <div className="space-y-8 border-t border-line p-6 sm:p-8">
        <p className="max-w-3xl text-lg leading-relaxed text-fg-2">{localize(job.summary)}</p>
        {(responsibilities.length > 0 || requirements.length > 0) && (
          <div className="grid gap-8 md:grid-cols-2">
            {responsibilities.length > 0 && (
              <BulletList title={t('careers.responsibilities')} items={responsibilities} />
            )}
            {requirements.length > 0 && (
              <BulletList title={t('careers.requirements')} items={requirements} />
            )}
          </div>
        )}
        {recruitment.email && (
          <div className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:gap-6">
            <Button
              href={mailtoUrl(
                recruitment.email,
                `${t('careers.subject')} ${job.reference} — ${title}`,
              )}
              icon={Send}
            >
              {t('careers.apply')}
            </Button>
            <p className="text-sm text-fg-subtle">{t('careers.applyHint')}</p>
          </div>
        )}
      </div>
    </details>
  );
}

function Careers() {
  const { t } = useLanguage();
  const openings = visible(jobOpenings).filter(
    (job) => !job.deadline || !isPastDeadline(job.deadline),
  );

  return (
    <>
      <Seo page="careers" />
      <PageBanner index="10" title={t('nav.careers')} subtitle={t('careers.banner')} />

      <Section tone="muted" labelledBy="openings-title">
        <SectionHeading
          index="01"
          id="openings-title"
          eyebrow={t('careers.openings.eyebrow')}
          title={t('careers.openings.title')}
        />
        <div className="mt-14">
          {openings.length > 0 ? (
            <ul className="space-y-6">
              {openings.map((job, i) => (
                <Reveal as="li" key={job.id} delay={(i % 4) * 80}>
                  <JobCard job={job} />
                </Reveal>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon={BriefcaseBusiness}
              title={t('careers.empty.title')}
              text={t('careers.empty.text')}
            />
          )}
        </div>
      </Section>

      {recruitment.acceptsSpontaneous && recruitment.email && (
        <section
          aria-labelledby="spontaneous-title"
          className="relative overflow-hidden bg-copper-900 text-white"
        >
          <div aria-hidden className="bg-blueprint absolute inset-0 opacity-70" />
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-r from-copper-950 via-copper-900/80 to-copper-700/60"
          />
          <Container className="relative flex flex-col gap-10 py-20 lg:flex-row lg:items-center lg:justify-between">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-copper-300">{t('nav.careers')}</p>
              <h2
                id="spontaneous-title"
                className="mt-4 text-3xl font-semibold sm:text-4xl lg:text-5xl"
              >
                {t('careers.spontaneous.title')}
              </h2>
              <p className="mt-5 text-lg text-copper-100/80">{t('careers.spontaneous.text')}</p>
            </Reveal>
            <Reveal delay={150} className="flex flex-col items-start gap-3">
              <Button
                href={mailtoUrl(recruitment.email, t('careers.spontaneous.subject'))}
                size="lg"
                icon={Mail}
              >
                {t('careers.spontaneous.button')}
              </Button>
              <span className="font-mono text-sm text-copper-100/70">{recruitment.email}</span>
            </Reveal>
          </Container>
        </section>
      )}
    </>
  );
}

export default Careers;

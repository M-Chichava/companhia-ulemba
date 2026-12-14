import { useSearchParams } from 'react-router';
import { Download, FileSearch, Mail, SearchX } from 'lucide-react';
import Seo from '@/components/common/Seo';
import PageBanner from '@/components/layout/PageBanner';
import ContactCta from '@/components/sections/ContactCta';
import EmptyState from '@/components/sections/EmptyState';
import Button from '@/components/ui/Button';
import FilterGroup, { type FilterOption } from '@/components/ui/FilterGroup';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { contacts } from '@/data/contacts';
import { tenders } from '@/data/tenders';
import { useLanguage } from '@/hooks/useLanguage';
import { ROUTES } from '@/routes/paths';
import type { Tender } from '@/types/content';
import { assetUrl } from '@/utils/asset';
import { cn } from '@/utils/cn';
import { visible } from '@/utils/content';
import { formatDate, isPastDeadline } from '@/utils/date';
import { mailtoUrl } from '@/utils/mailto';

type StatusFilter = 'all' | 'open' | 'closed';
const enquiryEmail = contacts.commercialEmail ?? contacts.email;

function TenderCard({ tender, open }: { tender: Tender; open: boolean }) {
  const { t, localize, language } = useLanguage();
  const title = localize(tender.title);

  return (
    <article className="relative border border-line bg-surface p-6 sm:p-8">
      <span
        aria-hidden
        className={cn('absolute inset-y-0 left-0 w-0.5', open ? 'bg-copper-400' : 'bg-line')}
      />
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={cn(
            'eyebrow px-2 py-1 text-[10px]',
            open ? 'bg-copper-400 text-ink-950' : 'border border-line-strong text-fg-subtle',
          )}
        >
          {open ? t('tenders.open') : t('tenders.closed')}
        </span>
        <span className="eyebrow border border-accent-line px-2 py-1 text-[10px] text-accent">
          {t(tender.kind === 'public' ? 'tenders.kind.public' : 'tenders.kind.private')}
        </span>
        <span className="font-mono text-xs text-fg-subtle">
          <span className="sr-only">{t('common.reference')}: </span>
          {tender.reference}
        </span>
      </div>

      <h3 className="mt-4 text-xl font-semibold text-fg sm:text-2xl">{title}</h3>
      <p className="mt-3 max-w-3xl leading-relaxed text-fg-muted">{localize(tender.summary)}</p>

      <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-3 text-sm">
        <div>
          <dt className="eyebrow text-[10px] text-fg-subtle">{t('tenders.published')}</dt>
          <dd className="mt-1 text-fg">
            <time dateTime={tender.publishedDate}>
              {formatDate(tender.publishedDate, language)}
            </time>
          </dd>
        </div>
        <div>
          <dt className="eyebrow text-[10px] text-fg-subtle">{t('tenders.deadline')}</dt>
          <dd className={cn('mt-1', open ? 'font-semibold text-accent' : 'text-fg')}>
            <time dateTime={tender.deadline}>{formatDate(tender.deadline, language)}</time>
          </dd>
        </div>
      </dl>

      {(open || (tender.documents?.length ?? 0) > 0) && (
        <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-6">
          {tender.documents?.map((doc) => (
            <a
              key={doc.href}
              href={assetUrl(doc.href)}
              download
              className="inline-flex items-center gap-2 border border-line-strong px-4 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-copper-500 hover:text-accent"
            >
              <Download aria-hidden className="size-4" />
              {doc.label ? localize(doc.label) : t('tenders.document')}
            </a>
          ))}
          {open && enquiryEmail && (
            <a
              href={mailtoUrl(
                enquiryEmail,
                `${t('tenders.subject')} ${tender.reference} — ${title}`,
              )}
              className="inline-flex items-center gap-2 px-1 py-2.5 text-sm font-semibold text-accent hover:text-accent-strong"
            >
              <Mail aria-hidden className="size-4" />
              {t('tenders.enquire')}
            </a>
          )}
        </div>
      )}
    </article>
  );
}

function Tenders() {
  const { t } = useLanguage();
  const [params, setParams] = useSearchParams();

  const all = visible(tenders).map((tender) => ({
    tender,
    open: !isPastDeadline(tender.deadline),
  }));
  // Open tenders first (closest deadline first), then closed ones (most recent first).
  all.sort((a, b) =>
    a.open !== b.open
      ? Number(b.open) - Number(a.open)
      : a.open
        ? a.tender.deadline.localeCompare(b.tender.deadline)
        : b.tender.deadline.localeCompare(a.tender.deadline),
  );

  const requested = params.get('status');
  const status: StatusFilter = requested === 'open' || requested === 'closed' ? requested : 'all';
  const shown = all.filter((x) => status === 'all' || x.open === (status === 'open'));

  const options: FilterOption[] = [
    { value: 'all', label: t('tenders.filter.all') },
    { value: 'open', label: t('tenders.open') },
    { value: 'closed', label: t('tenders.closed') },
  ];
  const setStatus = (value: string) => {
    const next = new URLSearchParams(params);
    if (value === 'all') next.delete('status');
    else next.set('status', value);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const steps = [t('tenders.how.1'), t('tenders.how.2'), t('tenders.how.3')];

  return (
    <>
      <Seo page="tenders" />
      <PageBanner index="09" title={t('nav.tenders')} subtitle={t('tenders.banner')} />

      <Section tone="muted">
        {all.length === 0 ? (
          <EmptyState
            icon={FileSearch}
            title={t('tenders.empty.title')}
            text={t('tenders.empty.text')}
          />
        ) : (
          <>
            <div className="flex flex-col gap-6 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
              <FilterGroup
                label={t('tenders.filter.status')}
                options={options}
                value={status}
                onChange={setStatus}
              />
              <p className="font-mono text-sm text-fg-subtle" aria-live="polite">
                {String(shown.length).padStart(2, '0')} {t('tenders.results')}
              </p>
            </div>
            <div className="mt-10">
              {shown.length > 0 ? (
                <ul className="space-y-6">
                  {shown.map(({ tender, open }, i) => (
                    <Reveal as="li" key={tender.id} delay={(i % 4) * 80}>
                      <TenderCard tender={tender} open={open} />
                    </Reveal>
                  ))}
                </ul>
              ) : (
                <EmptyState
                  icon={SearchX}
                  title={t('tenders.emptyFiltered')}
                  action={
                    <Button variant="outline" onClick={() => setStatus('all')}>
                      {t('projects.clearFilters')}
                    </Button>
                  }
                />
              )}
            </div>
          </>
        )}
      </Section>

      {all.length > 0 && (
        <Section labelledBy="how-title">
          <SectionHeading
            index="02"
            id="how-title"
            eyebrow={t('tenders.how.eyebrow')}
            title={t('tenders.how.title')}
          />
          <ol className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal as="li" key={i} delay={i * 100}>
                <div className="h-full border border-line bg-surface p-7">
                  <span className="font-mono text-sm text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="mt-4 leading-relaxed text-fg-2">{step}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Section>
      )}

      <ContactCta
        titleKey="opportunities.cta.title"
        textKey="opportunities.cta.text"
        action={{ to: `${ROUTES.contact}#contact-form`, labelKey: 'common.contactUs' }}
      />
    </>
  );
}

export default Tenders;

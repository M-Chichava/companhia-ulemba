import { Link } from 'react-router';
import { Download, ExternalLink, FileText, FolderOpen } from 'lucide-react';
import Seo from '@/components/common/Seo';
import PageBanner from '@/components/layout/PageBanner';
import ContactCta from '@/components/sections/ContactCta';
import EmptyState from '@/components/sections/EmptyState';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { company } from '@/data/company';
import { contacts } from '@/data/contacts';
import { documentCategories, documents } from '@/data/documents';
import { useLanguage } from '@/hooks/useLanguage';
import { ROUTES } from '@/routes/paths';
import type { CorporateDocument } from '@/types/content';
import { assetUrl } from '@/utils/asset';
import { visible } from '@/utils/content';
import { formatDate } from '@/utils/date';

function DocumentRow({ doc }: { doc: CorporateDocument }) {
  const { t, localize, language } = useLanguage();
  const href = assetUrl(doc.file);
  const format = doc.file.split('.').pop()?.toUpperCase();
  const meta = [
    format,
    doc.size,
    doc.issued && `${t('documents.issued')} ${formatDate(doc.issued, language)}`,
  ].filter(Boolean);

  return (
    <article className="flex flex-col gap-5 border border-line bg-surface p-6 sm:flex-row sm:items-center">
      <span className="flex size-12 shrink-0 items-center justify-center border border-accent-line text-accent">
        <FileText aria-hidden className="size-6" strokeWidth={1.5} />
      </span>
      <div className="flex-1">
        <h4 className="text-lg font-semibold text-fg">{localize(doc.title)}</h4>
        <p className="mt-1 leading-relaxed text-fg-muted">{localize(doc.description)}</p>
        {meta.length > 0 && (
          <p className="mt-2 font-mono text-xs text-fg-subtle">{meta.join(' · ')}</p>
        )}
      </div>
      <div className="flex shrink-0 flex-wrap gap-3">
        <a
          href={href}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-2 border border-line-strong px-4 py-2.5 text-sm font-semibold text-fg transition-colors hover:border-copper-500 hover:text-accent"
        >
          <ExternalLink aria-hidden className="size-4" />
          {t('common.open')}
          <span className="sr-only">
            {localize(doc.title)} {t('common.newTab')}
          </span>
        </a>
        <a
          href={href}
          download
          className="inline-flex items-center gap-2 bg-copper-400 px-4 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-copper-300"
        >
          <Download aria-hidden className="size-4" />
          {t('common.download')}
          <span className="sr-only">{localize(doc.title)}</span>
        </a>
      </div>
    </article>
  );
}

function Documents() {
  const { t, localize, language } = useLanguage();
  const docs = visible(documents);
  const groups = documentCategories
    .map((category) => ({ ...category, docs: docs.filter((d) => d.category === category.id) }))
    .filter((group) => group.docs.length > 0);

  const details = [
    { label: t('documents.field.name'), value: company.legal.name },
    { label: t('documents.field.registry'), value: company.legal.commercialRegistry },
    { label: t('documents.field.nuit'), value: company.legal.nuit },
    {
      label: t('documents.field.founded'),
      value: formatDate(company.legal.founded, language),
    },
    { label: t('documents.field.capital'), value: localize(company.legal.shareCapital) },
    { label: t('documents.field.administrator'), value: company.administrator.name },
    contacts.address && { label: t('contact.address'), value: localize(contacts.address) },
    contacts.yard && { label: t('contact.yard'), value: localize(contacts.yard) },
  ].filter((d): d is { label: string; value: string } => Boolean(d));

  return (
    <>
      <Seo page="documents" />
      <PageBanner index="11" title={t('nav.documents')} subtitle={t('documents.banner')} />

      <Section labelledBy="identity-title">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading
            index="01"
            id="identity-title"
            eyebrow={t('documents.identity.eyebrow')}
            title={t('documents.identity.title')}
          />
          <Reveal delay={100}>
            <dl className="grid border-t border-l border-line sm:grid-cols-2">
              {details.map(({ label, value }) => (
                <div key={label} className="border-r border-b border-line p-5">
                  <dt className="eyebrow text-[10px] text-fg-subtle">{label}</dt>
                  <dd className="mt-2 text-fg">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Section>

      <Section tone="muted" labelledBy="files-title">
        <SectionHeading
          index="02"
          id="files-title"
          eyebrow={t('documents.files.eyebrow')}
          title={t('documents.files.title')}
        />
        <div className="mt-14">
          {groups.length > 0 ? (
            <div className="space-y-12">
              {groups.map((group) => (
                <section key={group.id} aria-labelledby={`docs-${group.id}`}>
                  <h3 id={`docs-${group.id}`} className="eyebrow text-accent">
                    {localize(group.label)}
                  </h3>
                  <ul className="mt-5 space-y-4">
                    {group.docs.map((doc) => (
                      <Reveal as="li" key={doc.id}>
                        <DocumentRow doc={doc} />
                      </Reveal>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={FolderOpen}
              title={t('documents.empty.title')}
              text={t('documents.empty.text')}
            />
          )}
          <p className="mt-10 text-fg-muted">
            <Link
              to={`${ROUTES.contact}#contact-form`}
              className="underline decoration-copper-300 underline-offset-4 hover:text-accent"
            >
              {t('documents.request')}
            </Link>
          </p>
        </div>
      </Section>

      <ContactCta />
    </>
  );
}

export default Documents;

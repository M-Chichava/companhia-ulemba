import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { ArrowRight, Settings2 } from 'lucide-react';
import CookieTable from '@/components/common/CookieTable';
import Seo from '@/components/common/Seo';
import PageBanner from '@/components/layout/PageBanner';
import Button from '@/components/ui/Button';
import Section from '@/components/ui/Section';
import { LANGUAGES } from '@/config/languages';
import { company } from '@/data/company';
import { contacts } from '@/data/contacts';
import {
  cookieCategories,
  LEGAL_UPDATED_AT,
  type LegalBlock,
  type LegalDocument,
} from '@/data/legal';
import { useLanguage } from '@/hooks/useLanguage';
import { ROUTES } from '@/routes/paths';
import { openConsentSettings } from '@/services/consent';

interface LegalPageProps {
  page: 'privacy' | 'cookies';
  document: LegalDocument;
}

/** Long-form policy page: banner, sticky table of contents and numbered sections. */
function LegalPage({ page, document }: LegalPageProps) {
  const { t, localize, language } = useLanguage();
  const locale = LANGUAGES.find((l) => l.code === language)?.htmlLang ?? language;
  const updated = new Intl.DateTimeFormat(locale, { dateStyle: 'long' }).format(
    new Date(`${LEGAL_UPDATED_AT}T12:00:00`),
  );
  const other =
    page === 'privacy'
      ? { to: ROUTES.cookies, label: t('nav.cookies') }
      : { to: ROUTES.privacy, label: t('nav.privacy') };
  const title = t(page === 'privacy' ? 'nav.privacy' : 'nav.cookies');

  return (
    <>
      <Seo page={page} />
      <PageBanner title={title} subtitle={t(`legal.${page}.banner`)} />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="lg:sticky lg:top-28">
              <nav aria-labelledby="legal-toc">
                <h2 id="legal-toc" className="eyebrow text-fg-subtle">
                  {t('legal.contents')}
                </h2>
                <ol className="mt-4 space-y-2.5 border-l border-line text-sm">
                  {document.sections.map((section, i) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="-ml-px flex gap-3 border-l border-transparent pl-4 text-fg-muted transition-colors hover:border-copper-500 hover:text-accent"
                      >
                        <span className="font-mono text-xs text-accent">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {localize(section.title)}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <p className="eyebrow mt-10 text-fg-subtle">{t('legal.seeAlso')}</p>
              <Link
                to={other.to}
                className="mt-3 inline-flex items-center gap-2 font-semibold text-accent hover:text-accent-strong"
              >
                {other.label}
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            </div>
          </aside>

          <article className="max-w-3xl lg:col-span-8 xl:col-span-9">
            <p className="font-mono text-xs tracking-wider text-fg-subtle uppercase">
              {t('legal.updated')}: <time dateTime={LEGAL_UPDATED_AT}>{updated}</time>
            </p>
            <p className="mt-5 text-lg leading-relaxed text-fg sm:text-xl">
              {localize(document.intro)}
            </p>

            {document.sections.map((section, i) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className="mt-12 scroll-mt-28 border-t border-line pt-10"
              >
                <h2
                  id={`${section.id}-title`}
                  className="flex items-baseline gap-4 text-2xl font-semibold text-fg"
                >
                  <span className="font-mono text-sm text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {localize(section.title)}
                </h2>
                <div className="mt-5 space-y-4 leading-relaxed">
                  {localize(section.blocks).map((block, j) => (
                    <Block key={j} block={block} />
                  ))}
                </div>
              </section>
            ))}
          </article>
        </div>
      </Section>
    </>
  );
}

function Block({ block }: { block: LegalBlock }) {
  if (typeof block === 'string') return <p>{block}</p>;
  if (Array.isArray(block)) {
    return (
      <ul className="space-y-2.5">
        {block.map((item) => (
          <li key={item} className="flex gap-3">
            <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-copper-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (block.component === 'controller') return <Controller />;
  if (block.component === 'cookieTable') return <CookieList />;
  return <ManageConsent />;
}

function Controller() {
  const { t, localize } = useLanguage();
  const rows: { label: string; value: ReactNode }[] = [
    { label: t('footer.nuit'), value: company.legal.nuit },
    { label: t('footer.registry'), value: company.legal.commercialRegistry },
    ...(contacts.address
      ? [{ label: t('legal.headOffice'), value: localize(contacts.address) }]
      : []),
    ...(contacts.email
      ? [
          {
            label: t('contact.email'),
            value: (
              <a href={`mailto:${contacts.email}`} className="text-accent hover:underline">
                {contacts.email}
              </a>
            ),
          },
        ]
      : []),
    ...(contacts.phone
      ? [
          {
            label: t('contact.phone'),
            value: (
              <a
                href={`tel:${contacts.phone.replace(/\s/g, '')}`}
                className="text-accent hover:underline"
              >
                {contacts.phone}
              </a>
            ),
          },
        ]
      : []),
  ];

  return (
    <div className="corner-frame border border-line bg-surface-2 p-6">
      <p className="font-display text-lg font-semibold text-fg">{company.legal.name}</p>
      <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
        {rows.map((row) => (
          <div key={row.label} className="contents">
            <dt className="font-mono text-xs tracking-wider text-fg-subtle uppercase sm:pt-0.5">
              {row.label}
            </dt>
            <dd className="mb-2 sm:mb-0">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function CookieList() {
  const { t, localize } = useLanguage();
  return (
    <div className="space-y-10">
      {cookieCategories.map((category) => (
        <div key={category.id}>
          <h3 className="flex flex-wrap items-center gap-3 text-lg font-semibold text-fg">
            {localize(category.title)}
            {category.required && (
              <span className="border border-accent-line px-2 py-0.5 font-mono text-[10px] tracking-wider text-accent uppercase">
                {t('consent.alwaysOn')}
              </span>
            )}
          </h3>
          <p className="mt-2 mb-4 text-fg-muted">{localize(category.description)}</p>
          <CookieTable items={category.items} />
        </div>
      ))}
    </div>
  );
}

function ManageConsent() {
  const { t } = useLanguage();
  return (
    <Button variant="outline" icon={Settings2} onClick={openConsentSettings}>
      {t('consent.configure')}
    </Button>
  );
}

export default LegalPage;

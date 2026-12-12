import { Link, useLocation } from 'react-router';
import { ChevronRight } from 'lucide-react';
import JsonLd from '@/components/common/JsonLd';
import { site } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';
import { ROUTES } from '@/routes/paths';

export interface Crumb {
  label: string;
  to?: string;
}

/** Home › … › current page. The last item is the current page (not a link). */
function Breadcrumbs({ items }: { items: Crumb[] }) {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const all: Crumb[] = [{ label: t('nav.home'), to: ROUTES.home }, ...items];

  return (
    <nav aria-label={t('common.breadcrumb')}>
      {site.url && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: all.map((crumb, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: crumb.label,
              item: `${site.url}${crumb.to ?? pathname}`,
            })),
          }}
        />
      )}
      <ol className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-wider text-fg-subtle uppercase">
        {all.map((crumb, i) => {
          const last = i === all.length - 1;
          return (
            <li key={crumb.label} className="flex items-center gap-2">
              {crumb.to && !last ? (
                <Link to={crumb.to} className="transition-colors hover:text-accent">
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current={last ? 'page' : undefined} className="text-accent">
                  {crumb.label}
                </span>
              )}
              {!last && <ChevronRight aria-hidden className="size-3" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumbs;

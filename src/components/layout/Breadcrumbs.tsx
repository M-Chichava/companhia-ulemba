import { Link } from 'react-router';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { ROUTES } from '@/routes/paths';

export interface Crumb {
  label: string;
  to?: string;
}

/** Home › … › current page. The last item is the current page (not a link). */
function Breadcrumbs({ items }: { items: Crumb[] }) {
  const { t } = useLanguage();
  const all: Crumb[] = [{ label: t('nav.home'), to: ROUTES.home }, ...items];

  return (
    <nav aria-label={t('common.breadcrumb')}>
      <ol className="flex flex-wrap items-center gap-2 font-mono text-xs tracking-wider text-ink-400 uppercase">
        {all.map((crumb, i) => {
          const last = i === all.length - 1;
          return (
            <li key={crumb.label} className="flex items-center gap-2">
              {crumb.to && !last ? (
                <Link to={crumb.to} className="transition-colors hover:text-copper-300">
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current={last ? 'page' : undefined} className="text-copper-300">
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

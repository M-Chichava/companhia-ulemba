import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import ImageFrame from '@/components/ui/ImageFrame';
import { useLanguage } from '@/hooks/useLanguage';
import { ROUTES } from '@/routes/paths';
import type { NewsItem } from '@/types/content';
import { formatDate } from '@/utils/date';

interface NewsCardProps {
  item: NewsItem;
  /** Keep the scroll position (when the card opens the article on the same page). */
  preventScrollReset?: boolean;
}

/** News teaser. Links to /news?item=<id>, which opens the full article. */
function NewsCard({ item, preventScrollReset = false }: NewsCardProps) {
  const { t, localize, language } = useLanguage();

  return (
    <article className="group relative flex h-full flex-col border border-line bg-surface transition-colors duration-300 hover:border-copper-400">
      {item.cover && (
        <div className="overflow-hidden">
          <ImageFrame
            image={item.cover}
            className="aspect-video transition-transform duration-700 group-hover:scale-105 motion-reduce:group-hover:scale-100"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <time
          dateTime={item.date}
          className="font-mono text-xs tracking-wider text-accent uppercase"
        >
          {formatDate(item.date, language)}
        </time>
        <h3 className="mt-3 text-xl font-semibold text-fg">
          {/* Stretched link makes the whole card clickable. */}
          <Link
            to={`${ROUTES.news}?item=${item.id}`}
            preventScrollReset={preventScrollReset}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {localize(item.title)}
          </Link>
        </h3>
        <p className="mt-3 leading-relaxed text-fg-muted">{localize(item.summary)}</p>
        <p className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-accent">
          {t('common.readMore')}
          <ArrowUpRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </p>
      </div>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden ring-2 ring-copper-500 group-has-[:focus-visible]:block"
      />
    </article>
  );
}

export default NewsCard;

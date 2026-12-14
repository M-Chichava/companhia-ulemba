import { useSearchParams } from 'react-router';
import { Newspaper } from 'lucide-react';
import Seo from '@/components/common/Seo';
import PageBanner from '@/components/layout/PageBanner';
import ContactCta from '@/components/sections/ContactCta';
import EmptyState from '@/components/sections/EmptyState';
import NewsCard from '@/components/sections/news/NewsCard';
import { LinkedInIcon } from '@/components/ui/BrandIcons';
import Button from '@/components/ui/Button';
import ImageFrame from '@/components/ui/ImageFrame';
import Modal from '@/components/ui/Modal';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import { social } from '@/config/social';
import { latestNews } from '@/data/news';
import { useLanguage } from '@/hooks/useLanguage';
import { formatDate } from '@/utils/date';

function News() {
  const { t, localize, language } = useLanguage();
  const [params, setParams] = useSearchParams();
  const items = latestNews();
  // ?item=<id> opens the article, so it can be linked and shared.
  const selected = items.find((n) => n.id === params.get('item')) ?? null;

  const close = () => {
    const next = new URLSearchParams(params);
    next.delete('item');
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <Seo page="news" />
      <PageBanner index="07" title={t('nav.news')} subtitle={t('news.banner')} />

      <Section tone="muted">
        {items.length === 0 ? (
          <EmptyState
            icon={Newspaper}
            title={t('news.empty.title')}
            text={t('news.empty.text')}
            action={
              <Button href={social.linkedin} newTab variant="outline">
                <span className="inline-flex items-center gap-2">
                  <LinkedInIcon className="size-4" />
                  {t('news.follow')}
                  <span className="sr-only">{t('common.newTab')}</span>
                </span>
              </Button>
            }
          />
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <Reveal as="li" key={item.id} delay={(i % 3) * 100}>
                <NewsCard item={item} preventScrollReset />
              </Reveal>
            ))}
          </ul>
        )}
      </Section>

      <Modal
        open={selected !== null}
        onClose={close}
        title={selected ? localize(selected.title) : ''}
      >
        {selected && (
          <article>
            {selected.cover && (
              <ImageFrame image={selected.cover} className="aspect-16/7" priority />
            )}
            <div className="p-6 sm:p-8">
              <time
                dateTime={selected.date}
                className="font-mono text-xs tracking-wider text-accent uppercase"
              >
                {formatDate(selected.date, language)}
              </time>
              <div className="mt-5 max-w-3xl space-y-4 text-lg leading-relaxed text-fg-muted">
                {localize(selected.body).map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          </article>
        )}
      </Modal>

      <ContactCta />
    </>
  );
}

export default News;

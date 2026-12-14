import { useSearchParams } from 'react-router';
import { ImageIcon } from 'lucide-react';
import Seo from '@/components/common/Seo';
import PageBanner from '@/components/layout/PageBanner';
import ContactCta from '@/components/sections/ContactCta';
import EmptyState from '@/components/sections/EmptyState';
import FilterGroup, { type FilterOption } from '@/components/ui/FilterGroup';
import Gallery from '@/components/ui/Gallery';
import Reveal from '@/components/ui/Reveal';
import Section from '@/components/ui/Section';
import SectionHeading from '@/components/ui/SectionHeading';
import { galleryCategories, galleryImages, galleryVideos } from '@/data/gallery';
import { useLanguage } from '@/hooks/useLanguage';
import { assetUrl } from '@/utils/asset';
import { visible } from '@/utils/content';

const ALL = 'all';

function GalleryPage() {
  const { t, localize } = useLanguage();
  const [params, setParams] = useSearchParams();
  const videos = visible(galleryVideos);

  // Only offer categories that have photos; ignore an unknown ?category= value.
  const categories = galleryCategories.filter((c) =>
    galleryImages.some((image) => image.category === c.id),
  );
  const requested = params.get('category');
  const category = categories.some((c) => c.id === requested) ? requested! : ALL;
  const images =
    category === ALL ? galleryImages : galleryImages.filter((i) => i.category === category);

  const options: FilterOption[] = [
    { value: ALL, label: t('gallery.all') },
    ...categories.map((c) => ({ value: c.id, label: localize(c.label) })),
  ];

  const setCategory = (value: string) => {
    const next = new URLSearchParams(params);
    if (value === ALL) next.delete('category');
    else next.set('category', value);
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <Seo page="gallery" />
      <PageBanner index="05" title={t('nav.gallery')} subtitle={t('gallery.banner')} />

      <Section tone="muted" labelledBy="photos-title">
        <h2 id="photos-title" className="sr-only">
          {t('gallery.photos')}
        </h2>
        {galleryImages.length === 0 ? (
          <EmptyState icon={ImageIcon} title={t('nav.gallery')} text={t('gallery.empty')} />
        ) : (
          <>
            <div className="flex flex-col gap-6 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
              <FilterGroup
                label={t('gallery.filter')}
                options={options}
                value={category}
                onChange={setCategory}
              />
              <p className="font-mono text-sm text-fg-subtle" aria-live="polite">
                {String(images.length).padStart(2, '0')} {t('gallery.count')}
              </p>
            </div>
            {/* Re-mount on filter change so the lightbox index matches the shown photos. */}
            <Gallery key={category} images={images} layout="mosaic" className="mt-10" />
          </>
        )}
      </Section>

      {videos.length > 0 && (
        <Section labelledBy="videos-title">
          <SectionHeading
            index="02"
            id="videos-title"
            eyebrow={t('gallery.videos.eyebrow')}
            title={t('gallery.videos.title')}
          />
          <ul className="mt-14 grid gap-6 md:grid-cols-2">
            {videos.map((video, i) => (
              <Reveal as="li" key={video.id} delay={i * 100}>
                <figure className="border border-line bg-surface">
                  <video
                    controls
                    preload="none"
                    playsInline
                    poster={video.poster ? assetUrl(video.poster) : undefined}
                    className="aspect-video w-full bg-ink-950"
                  >
                    <source src={assetUrl(video.src)} type="video/mp4" />
                  </video>
                  <figcaption className="p-5 font-semibold text-fg">
                    {localize(video.title)}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      <ContactCta />
    </>
  );
}

export default GalleryPage;

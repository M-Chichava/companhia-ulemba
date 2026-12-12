import { useLocation } from 'react-router';
import { LANGUAGES } from '@/config/languages';
import { PAGE_SEO } from '@/config/seo';
import { site } from '@/config/site';
import { useLanguage } from '@/hooks/useLanguage';
import { assetUrl } from '@/utils/asset';

/**
 * Per-page <title>, description, canonical and Open Graph tags.
 * React 19 hoists these elements into <head> automatically.
 */
function Seo({ page, noIndex = false }: { page: keyof typeof PAGE_SEO; noIndex?: boolean }) {
  const { localize, language } = useLanguage();
  const { pathname } = useLocation();

  const seo = PAGE_SEO[page];
  const title = `${localize(seo.title)} | ${site.name}`;
  const description = localize(seo.description);
  // No canonical/og:url for noindex pages (e.g. 404).
  const url = site.url && !noIndex ? `${site.url}${pathname === '/' ? '/' : pathname}` : undefined;
  const image = site.url ? `${site.url}${site.ogImage}` : assetUrl(site.ogImage);
  const ogLocale = LANGUAGES.find((l) => l.code === language)?.ogLocale;

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={noIndex ? 'noindex, follow' : 'index, follow, max-image-preview:large'}
      />
      {site.googleSiteVerification && (
        <meta name="google-site-verification" content={site.googleSiteVerification} />
      )}
      {url && <link rel="canonical" href={url} />}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={site.name} />
      {url && <meta property="og:url" content={url} />}
      {ogLocale && <meta property="og:locale" content={ogLocale} />}
      {LANGUAGES.filter((l) => l.code !== language).map((l) => (
        <meta key={l.code} property="og:locale:alternate" content={l.ogLocale} />
      ))}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </>
  );
}

export default Seo;

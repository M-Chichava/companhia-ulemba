import { site } from '@/config/site';
import { assetUrl } from '@/utils/asset';

/** Shown while the first lazy-loaded page is fetched. */
function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-950">
      <img
        src={assetUrl(site.logoMark)}
        alt={site.name}
        width={72}
        height={72}
        className="size-18 animate-pulse"
      />
    </div>
  );
}

export default PageLoader;

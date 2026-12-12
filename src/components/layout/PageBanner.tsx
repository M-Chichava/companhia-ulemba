import Container from '@/components/ui/Container';
import { site } from '@/config/site';
import Breadcrumbs, { type Crumb } from './Breadcrumbs';
import { assetUrl } from '@/utils/asset';

interface PageBannerProps {
  title: string;
  subtitle?: string;
  /** Breadcrumb trail after "Home"; defaults to the page title. */
  crumbs?: Crumb[];
  /** Technical code shown in the corner, e.g. "02". */
  index?: string;
}

/** Dark banner for internal pages: blueprint grid, rotating rings echoing the logo, scan line. */
function PageBanner({ title, subtitle, crumbs, index }: PageBannerProps) {
  return (
    <section className="relative overflow-hidden bg-ink-950 pt-36 pb-20 text-white sm:pt-44 sm:pb-28">
      <div aria-hidden className="bg-blueprint absolute inset-0 motion-safe:animate-grid-pan" />
      <div
        aria-hidden
        className="absolute -top-40 -right-40 size-[36rem] rounded-full bg-copper-600/20 blur-3xl"
      />
      {/* Rings echoing the circular logo */}
      <div aria-hidden className="absolute top-1/2 -right-24 hidden -translate-y-1/2 md:block">
        <div className="size-[30rem] rounded-full border border-dashed border-copper-400/25 motion-safe:animate-spin-slow" />
        <div className="absolute inset-12 rounded-full border border-copper-400/15" />
        <img
          src={assetUrl(site.logoMark)}
          alt=""
          className="absolute inset-0 m-auto size-48 opacity-[0.12] grayscale-[30%]"
        />
      </div>
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-24 bg-linear-to-b from-transparent via-copper-400/10 to-transparent motion-safe:animate-scan"
      />

      <Container className="relative">
        <Breadcrumbs items={crumbs ?? [{ label: title }]} />
        <div className="mt-8 flex items-baseline gap-5">
          {index && <span className="font-mono text-sm text-copper-400">{index}</span>}
          <h1 className="text-4xl font-semibold sm:text-5xl lg:text-6xl">{title}</h1>
        </div>
        {subtitle && <p className="mt-6 max-w-2xl text-lg text-ink-300 sm:text-xl">{subtitle}</p>}
        <div aria-hidden className="mt-12 flex items-center gap-3">
          <span className="h-px w-16 bg-copper-400" />
          <span className="h-px w-8 bg-copper-400/50" />
          <span className="h-px w-4 bg-copper-400/25" />
        </div>
      </Container>
    </section>
  );
}

export default PageBanner;

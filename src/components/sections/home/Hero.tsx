import type { CSSProperties } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import { company } from '@/data/company';
import { useLanguage } from '@/hooks/useLanguage';
import { ROUTES } from '@/routes/paths';
import HeroGraphic from './HeroGraphic';

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

function Hero() {
  const { t, localize } = useLanguage();
  // "Sentence one. Sentence two." → second sentence gets the copper gradient.
  const [first, ...rest] = localize(company.tagline).split(/(?<=\.)\s+/);

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-band pt-28 pb-24 text-fg">
      {/* Background layers */}
      <div
        aria-hidden
        className="bg-blueprint absolute inset-0 -z-10 motion-safe:animate-grid-pan"
      />
      <div
        aria-hidden
        className="absolute top-1/4 -left-40 -z-10 size-[40rem] rounded-full bg-copper-700/25 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute -right-20 bottom-0 -z-10 size-[32rem] rounded-full bg-copper-400/10 blur-[100px]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-32 bg-linear-to-b from-transparent via-copper-400/[0.07] to-transparent motion-safe:animate-scan"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-band to-transparent"
      />

      <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="eyebrow rise flex items-center gap-3 text-accent" style={d(100)}>
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inset-0 rounded-full bg-copper-400 motion-safe:animate-ping" />
              <span className="relative size-2 rounded-full bg-copper-400" />
            </span>
            {t('home.hero.eyebrow')}
          </p>

          <h1 className="mt-8 text-5xl leading-[1.05] font-semibold sm:text-6xl xl:text-7xl">
            <span className="block overflow-hidden pb-1">
              <span className="rise block" style={d(250)}>
                {first}
              </span>
            </span>
            {rest.length > 0 && (
              <span className="block overflow-hidden pb-2">
                <span className="rise text-copper-gradient block" style={d(450)}>
                  {rest.join(' ')}
                </span>
              </span>
            )}
          </h1>

          <p
            className="rise mt-8 max-w-xl text-lg leading-relaxed text-fg-muted sm:text-xl"
            style={d(650)}
          >
            {localize(company.intro)}
          </p>

          <div className="rise mt-10 flex flex-wrap gap-4" style={d(800)}>
            <Button to={`${ROUTES.contact}?type=quote#contact-form`} size="lg" icon={ArrowRight}>
              {t('common.requestQuote')}
            </Button>
            <Button to={ROUTES.businessAreas} size="lg" variant="outline">
              {t('home.hero.areas')}
            </Button>
          </div>

          <dl
            aria-label={t('home.facts')}
            className="rise mt-12 grid max-w-xl grid-cols-3 gap-px border border-line bg-line"
            style={d(950)}
          >
            {company.keyFacts.map((fact) => (
              <div key={fact.id} className="flex flex-col-reverse gap-1 bg-band/90 p-3 sm:p-4">
                <dt className="text-[11px] leading-snug text-fg-subtle sm:text-xs">
                  {localize(fact.label)}
                </dt>
                <dd className="font-display text-xl font-semibold text-accent sm:text-2xl">
                  {localize(fact.value)}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <HeroGraphic className="w-full" />
          {/* HUD corner marks */}
          <span
            aria-hidden
            className="absolute top-0 left-0 size-6 border-t border-l border-copper-400/60"
          />
          <span
            aria-hidden
            className="absolute top-0 right-0 size-6 border-t border-r border-copper-400/60"
          />
          <span
            aria-hidden
            className="absolute bottom-0 left-0 size-6 border-b border-l border-copper-400/60"
          />
          <span
            aria-hidden
            className="absolute right-0 bottom-0 size-6 border-r border-b border-copper-400/60"
          />
        </div>
      </Container>

      <a
        href="#overview"
        className="fade-in absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-fg-subtle transition-colors hover:text-accent"
        style={d(1600)}
      >
        <span className="eyebrow text-[10px]">{t('home.hero.scroll')}</span>
        <ChevronDown aria-hidden className="size-4 motion-safe:animate-bounce" />
      </a>
    </section>
  );
}

export default Hero;

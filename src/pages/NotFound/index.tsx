import { ArrowLeft } from 'lucide-react';
import Seo from '@/components/common/Seo';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import { useLanguage } from '@/hooks/useLanguage';
import { ROUTES } from '@/routes/paths';

function NotFound() {
  const { t } = useLanguage();

  return (
    <>
      <Seo page="notFound" noIndex />
      <section className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink-950 pt-20 text-white">
        <div aria-hidden className="bg-blueprint absolute inset-0 motion-safe:animate-grid-pan" />
        <div
          aria-hidden
          className="absolute top-1/2 left-1/2 size-[36rem] -translate-1/2 rounded-full border border-dashed border-copper-400/20 motion-safe:animate-spin-slow"
        />
        <Container className="relative text-center">
          <p className="eyebrow text-copper-300">{t('notFound.code')}</p>
          <p
            aria-hidden
            className="text-copper-gradient mt-4 font-display text-[8rem] leading-none font-bold sm:text-[12rem]"
          >
            404
          </p>
          <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">{t('notFound.title')}</h1>
          <p className="mx-auto mt-4 max-w-md text-ink-300">{t('notFound.text')}</p>
          <div className="mt-10 flex justify-center">
            <Button to={ROUTES.home} size="lg">
              <span className="inline-flex items-center gap-2">
                <ArrowLeft aria-hidden className="size-5" />
                {t('notFound.back')}
              </span>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

export default NotFound;

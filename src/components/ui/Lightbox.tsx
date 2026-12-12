import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import type { ImageAsset } from '@/types/content';
import { assetUrl } from '@/utils/asset';

interface LightboxProps {
  images: ImageAsset[];
  /** Index of the open image, or null when closed. */
  index: number | null;
  onChange: (index: number | null) => void;
}

/** Full-screen image viewer with keyboard (←/→/Esc) navigation. */
function Lightbox({ images, index, onChange }: LightboxProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const { t, localize } = useLanguage();
  const open = index !== null;
  const count = images.length;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  const go = (step: number) => index !== null && onChange((index + step + count) % count);

  const image = index !== null ? images[index] : null;

  return (
    <dialog
      ref={ref}
      onClose={() => onChange(null)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }}
      aria-label={t('projects.gallery')}
      className="m-0 h-full max-h-none w-full max-w-none bg-ink-950/95 p-0 backdrop:bg-ink-950/90"
    >
      {image && (
        <div className="relative flex h-full flex-col items-center justify-center p-4 sm:p-12">
          <img
            src={assetUrl(image.src)}
            alt={localize(image.alt)}
            className="max-h-[80vh] max-w-full object-contain"
          />
          <p className="mt-4 font-mono text-xs tracking-widest text-ink-400">
            {String(index! + 1).padStart(2, '0')} / {String(count).padStart(2, '0')} —{' '}
            {localize(image.alt)}
          </p>

          <button
            type="button"
            onClick={() => onChange(null)}
            className="absolute top-4 right-4 border border-white/15 p-3 text-white transition-colors hover:border-copper-400 hover:text-copper-300"
          >
            <X aria-hidden className="size-5" />
            <span className="sr-only">{t('common.close')}</span>
          </button>
          {count > 1 && (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                className="absolute top-1/2 left-4 -translate-y-1/2 border border-white/15 p-3 text-white transition-colors hover:border-copper-400 hover:text-copper-300"
              >
                <ChevronLeft aria-hidden className="size-5" />
                <span className="sr-only">{t('common.previous')}</span>
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="absolute top-1/2 right-4 -translate-y-1/2 border border-white/15 p-3 text-white transition-colors hover:border-copper-400 hover:text-copper-300"
              >
                <ChevronRight aria-hidden className="size-5" />
                <span className="sr-only">{t('common.next')}</span>
              </button>
            </>
          )}
        </div>
      )}
    </dialog>
  );
}

export default Lightbox;

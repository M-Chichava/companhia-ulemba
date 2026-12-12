import { ImageIcon } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import type { ImageAsset } from '@/types/content';
import { cn } from '@/utils/cn';
import { assetUrl } from '@/utils/asset';

interface ImageFrameProps {
  image?: ImageAsset | null;
  className?: string;
  /** Load eagerly for above-the-fold images. */
  priority?: boolean;
}

/**
 * Image with a fixed aspect box (set via className, e.g. "aspect-4/3").
 * Without an image, renders a clearly labelled blueprint placeholder.
 */
function ImageFrame({ image, className, priority = false }: ImageFrameProps) {
  const { t, localize } = useLanguage();

  if (!image) {
    return (
      <div
        role="img"
        aria-label={t('common.imagePending')}
        className={cn(
          'bg-blueprint relative flex items-center justify-center overflow-hidden bg-ink-900 text-copper-300',
          className,
        )}
      >
        <div className="flex flex-col items-center gap-3 opacity-80">
          <ImageIcon aria-hidden className="size-8" strokeWidth={1.25} />
          <span className="eyebrow">{t('common.imagePending')}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden bg-ink-900', className)}>
      <img
        src={assetUrl(image.src)}
        alt={localize(image.alt)}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="absolute inset-0 size-full object-cover"
      />
    </div>
  );
}

export default ImageFrame;

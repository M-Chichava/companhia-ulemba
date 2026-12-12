import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import type { ImageAsset } from '@/types/content';
import ImageFrame from './ImageFrame';
import Lightbox from './Lightbox';

/** Thumbnail grid that opens images in a lightbox. */
function Gallery({ images }: { images: ImageAsset[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const { t, localize } = useLanguage();

  if (images.length === 0) return null;

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((image, i) => (
          <li key={`${image.src}-${i}`}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block w-full"
              aria-label={`${t('projects.openImage')}: ${localize(image.alt)}`}
            >
              <ImageFrame image={image} className="aspect-4/3" />
              <span className="absolute inset-0 flex items-center justify-center bg-ink-950/0 transition-colors group-hover:bg-ink-950/50">
                <Maximize2
                  aria-hidden
                  className="size-6 text-white opacity-0 transition-opacity group-hover:opacity-100"
                />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox images={images} index={open} onChange={setOpen} />
    </>
  );
}

export default Gallery;

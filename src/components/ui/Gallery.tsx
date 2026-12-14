import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import type { ImageAsset } from '@/types/content';
import { cn } from '@/utils/cn';
import ImageFrame from './ImageFrame';
import Lightbox from './Lightbox';

type GalleryItem = ImageAsset & { large?: boolean };

interface GalleryProps {
  images: GalleryItem[];
  /**
   * `grid` crops every photo to 4:3. `mosaic` sizes tiles by orientation: landscape
   * photos span two columns, portrait photos two rows, `large` photos both; dense
   * packing fills the gaps while keeping left-to-right reading order.
   */
  layout?: 'grid' | 'mosaic';
  className?: string;
}

type Shape = 'large' | 'wide' | 'tall';
type Tile = { image: GalleryItem; span: Shape | 'full' };

const SHAPES: Shape[] = ['large', 'wide', 'tall'];

const shapeOf = (image: GalleryItem): Shape =>
  image.large
    ? 'large'
    : image.width && image.height && image.width > image.height
      ? 'wide'
      : 'tall';

const SPAN: Record<Tile['span'], string> = {
  large: 'col-span-2 row-span-2',
  wide: 'col-span-2',
  tall: 'row-span-2',
  full: 'col-span-full',
};

/**
 * Bands of tiles that fill four columns (and two on phones) with no gaps, in the order
 * the grid places them.
 */
const BANDS: Shape[][] = [
  ['large', 'tall', 'tall'],
  ['large', 'wide', 'wide'],
  ['wide', 'tall', 'tall', 'wide'],
  ['tall', 'tall', 'wide', 'wide'],
  ['tall', 'tall', 'tall', 'tall'],
  ['wide', 'wide'],
];

type Counts = Record<Shape, number>;
const need = (band: Shape[], shape: Shape) => band.filter((s) => s === shape).length;
const fits = (band: Shape[], counts: Counts) =>
  SHAPES.every((shape) => need(band, shape) <= counts[shape]);
const minus = (counts: Counts, band: Shape[]): Counts => ({
  large: counts.large - need(band, 'large'),
  wide: counts.wide - need(band, 'wide'),
  tall: counts.tall - need(band, 'tall'),
});

/** Most photos that gap-free bands can hold, for the given counts (memoised search). */
function packable(counts: Counts, memo: Map<string, number>): number {
  const key = `${counts.large},${counts.wide},${counts.tall}`;
  const known = memo.get(key);
  if (known !== undefined) return known;
  let best = 0;
  for (const band of BANDS) {
    if (fits(band, counts))
      best = Math.max(best, band.length + packable(minus(counts, band), memo));
  }
  memo.set(key, best);
  return best;
}

/**
 * Order photos into gap-free bands, packing as many as possible and otherwise keeping the
 * configured order (each band starts with the earliest remaining photo when that loses
 * nothing). Photos that fit no band become wide tiles; a last odd one spans the full row.
 */
function arrange(images: GalleryItem[]): Tile[] {
  const left = [...images];
  const tiles: Tile[] = [];
  const memo = new Map<string, number>();
  const counts = (): Counts => ({
    large: left.filter((i) => shapeOf(i) === 'large').length,
    wide: left.filter((i) => shapeOf(i) === 'wide').length,
    tall: left.filter((i) => shapeOf(i) === 'tall').length,
  });

  while (left.length > 0) {
    const c = counts();
    const target = packable(c, memo);
    if (target === 0) break;
    const optimal = BANDS.filter(
      (band) => fits(band, c) && band.length + packable(minus(c, band), memo) === target,
    );
    const head = shapeOf(left[0]);
    const band = optimal.find((b) => b[0] === head) ?? optimal[0];
    for (const shape of band) {
      const i = left.findIndex((image) => shapeOf(image) === shape);
      tiles.push({ image: left.splice(i, 1)[0], span: shape });
    }
  }
  left.forEach((image, i) => {
    const lastOdd = i === left.length - 1 && left.length % 2 === 1;
    tiles.push({ image, span: lastOdd ? 'full' : 'wide' });
  });
  return tiles;
}

/** Thumbnails that open in a lightbox. */
function Gallery({ images, layout = 'grid', className }: GalleryProps) {
  const [open, setOpen] = useState<number | null>(null);
  const { t, localize } = useLanguage();

  if (images.length === 0) return null;
  const mosaic = layout === 'mosaic';
  const tiles: Tile[] = mosaic ? arrange(images) : images.map((image) => ({ image, span: 'tall' }));
  const ordered = tiles.map((tile) => tile.image);

  return (
    <>
      <ul
        className={cn(
          mosaic
            ? 'grid grid-flow-row-dense auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[11rem] sm:gap-4 lg:auto-rows-[13rem] lg:grid-cols-4'
            : 'grid grid-cols-2 gap-3 sm:grid-cols-3',
          className,
        )}
      >
        {tiles.map(({ image, span }, i) => (
          <li key={`${image.src}-${i}`} className={cn(mosaic && SPAN[span])}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block size-full overflow-hidden"
              aria-label={`${t('projects.openImage')}: ${localize(image.alt)}`}
            >
              <ImageFrame
                image={image}
                className={cn(
                  'transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100',
                  mosaic ? 'size-full' : 'aspect-4/3',
                )}
              />
              {/* Hover / focus: darken, caption and enlarge icon. */}
              <span className="absolute inset-0 bg-linear-to-t from-ink-950/80 via-ink-950/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
              <Maximize2
                aria-hidden
                className="absolute top-3 right-3 size-5 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              />
              {mosaic && (
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-left text-sm leading-snug text-white opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                >
                  {localize(image.alt)}
                </span>
              )}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 hidden ring-2 ring-copper-500 ring-inset group-focus-visible:block"
              />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox images={ordered} index={open} onChange={setOpen} />
    </>
  );
}

export default Gallery;

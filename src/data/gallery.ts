import type { FilterCategory, GalleryImage, GalleryVideo } from '@/types/content';

/**
 * Photo and video gallery (/gallery). Photos are the client's own, processed from
 * the originals in assets-src/images: WebP in /public/images/site/gallery/.
 *
 * To add a photo: export it as WebP (~1280–1600 px on the long side), add an entry
 * below with its pixel size and a Portuguese + English description.
 */
export const galleryCategories: FilterCategory[] = [
  { id: 'blocks', label: { pt: 'Blocos de cimento', en: 'Concrete blocks' } },
  { id: 'pavers', label: { pt: 'Pavês', en: 'Pavers' } },
  { id: 'yard', label: { pt: 'Estaleiro e produção', en: 'Yard and production' } },
];

const dir = '/images/site/gallery';
const landscape = { width: 1280, height: 720 };
const portrait = { width: 720, height: 1280 };

/**
 * In display order. `featured` photos also appear on the home and materials pages.
 * The gallery mosaic gives landscape photos two columns, portrait photos two rows and
 * `large` photos both; the gallery groups them into bands that fill each row.
 */
export const galleryImages: (GalleryImage & { featured?: boolean })[] = [
  {
    id: 'yard-visit-1',
    category: 'yard',
    large: true,
    featured: true,
    src: `${dir}/yard-visit-1.webp`,
    ...landscape,
    alt: {
      pt: 'Visita ao estaleiro, com paletes de blocos de cimento e áreas de cura ao fundo',
      en: 'A visit to the yard, with pallets of concrete blocks and curing areas behind',
    },
  },
  {
    id: 'block-press',
    category: 'yard',
    featured: true,
    src: `${dir}/block-press.webp`,
    ...portrait,
    alt: {
      pt: 'Máquina de produção de blocos com blocos acabados de prensar no tapete de saída',
      en: 'Block-making machine with freshly pressed blocks on the outfeed conveyor',
    },
  },
  {
    id: 'blocks-curing-2',
    category: 'blocks',
    featured: true,
    src: `${dir}/blocks-curing-2.webp`,
    ...landscape,
    alt: {
      pt: 'Fiadas de blocos de cimento em cura no estaleiro',
      en: 'Rows of concrete blocks curing in the yard',
    },
  },
  {
    id: 'paver-in-hand',
    category: 'pavers',
    featured: true,
    src: `${dir}/paver-in-hand.webp`,
    ...portrait,
    alt: {
      pt: 'Pavê de cimento segurado na mão, junto a pilhas de pavês',
      en: 'A concrete paver held in a hand, next to stacks of pavers',
    },
  },
  {
    id: 'pavers-red-grey',
    category: 'pavers',
    featured: true,
    src: `${dir}/pavers-red-grey.webp`,
    ...portrait,
    alt: {
      pt: 'Pilhas de pavês vermelhos e cinzentos',
      en: 'Stacks of red and grey pavers',
    },
  },
  {
    id: 'blocks-curing-1',
    category: 'blocks',
    featured: true,
    src: `${dir}/blocks-curing-1.webp`,
    ...portrait,
    alt: {
      pt: 'Blocos de cimento acabados de produzir, alinhados para cura',
      en: 'Freshly made concrete blocks lined up to cure',
    },
  },
  {
    id: 'pavers-stack-3',
    category: 'pavers',
    src: `${dir}/pavers-stack-3.webp`,
    ...landscape,
    alt: {
      pt: 'Pavês empilhados no estaleiro, prontos para fornecimento',
      en: 'Pavers stacked in the yard, ready for supply',
    },
  },
  {
    id: 'blocks-curing-3',
    category: 'blocks',
    src: `${dir}/blocks-curing-3.webp`,
    ...landscape,
    alt: {
      pt: 'Longas fiadas de blocos de cimento em cura',
      en: 'Long rows of concrete blocks curing',
    },
  },
  {
    id: 'pavers-stack-1',
    category: 'pavers',
    src: `${dir}/pavers-stack-1.webp`,
    ...portrait,
    alt: { pt: 'Pilha alta de pavês', en: 'A tall stack of pavers' },
  },
  {
    id: 'yard-visit-2',
    category: 'yard',
    src: `${dir}/yard-visit-2.webp`,
    ...landscape,
    alt: {
      pt: 'Registo fotográfico das paletes de blocos no estaleiro',
      en: 'Photographing the pallets of blocks in the yard',
    },
  },
  {
    id: 'pavers-stack-2',
    category: 'pavers',
    src: `${dir}/pavers-stack-2.webp`,
    ...portrait,
    alt: { pt: 'Pavês empilhados em fiadas', en: 'Pavers stacked in rows' },
  },
  {
    id: 'yard-wide',
    category: 'yard',
    src: `${dir}/yard-wide.webp`,
    ...portrait,
    alt: {
      pt: 'Vista geral do estaleiro com stock de blocos ao fundo',
      en: 'Wide view of the yard with block stock in the distance',
    },
  },
  {
    id: 'transport',
    category: 'yard',
    src: `${dir}/transport.webp`,
    width: 788,
    height: 1280,
    alt: { pt: 'Transporte de equipamento em camião', en: 'Equipment transported by truck' },
  },
  {
    id: 'blocks-curing-4',
    category: 'blocks',
    src: `${dir}/blocks-curing-4.webp`,
    ...landscape,
    alt: {
      pt: 'Blocos de cimento em cura sobre tábuas no estaleiro',
      en: 'Concrete blocks curing on boards in the yard',
    },
  },
  {
    id: 'pavers-stack-4',
    category: 'pavers',
    src: `${dir}/pavers-stack-4.webp`,
    ...landscape,
    alt: { pt: 'Longa fila de pavês empilhados', en: 'A long row of stacked pavers' },
  },
];

/**
 * Videos (self-hosted MP4 in /public/videos, ideally under ~15 MB, with a WebP poster).
 * Self-hosting avoids YouTube's third-party cookies. None provided yet.
 */
export const galleryVideos: GalleryVideo[] = [];

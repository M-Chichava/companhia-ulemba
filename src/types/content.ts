import type { LucideIcon } from 'lucide-react';
import type { Localized } from './i18n';

/**
 * `published` — confirmed by the client, shown everywhere.
 * `draft`     — proposed/unconfirmed, shown only in development (or when
 *               VITE_SHOW_DRAFTS=true).
 */
export type ContentStatus = 'published' | 'draft';

export interface Publishable {
  status: ContentStatus;
}

export interface Statement extends Publishable {
  text: Localized;
}

export interface TextBlock extends Publishable {
  id: string;
  title: Localized;
  description: Localized;
  icon?: LucideIcon;
}

export interface BusinessArea extends Publishable {
  id: string;
  title: Localized;
  summary: Localized;
  description: Localized;
  icon: LucideIcon;
  /** Primary area gets highlighted placement. */
  primary?: boolean;
  /** Internal route with more detail, if the area has its own page. */
  href?: string;
  image?: ImageAsset;
}

/** A product or supply service offered by the company. */
export interface CatalogueItem extends Publishable {
  id: string;
  title: Localized;
  summary: Localized;
  description: Localized;
  icon: LucideIcon;
  featured?: boolean;
  image?: ImageAsset;
}

export interface ImageAsset {
  src: string;
  alt: Localized;
  /** Intrinsic size in pixels; lets layouts that keep the natural ratio reserve space. */
  width?: number;
  height?: number;
}

/** A photo in the public gallery. */
export interface GalleryImage extends ImageAsset {
  id: string;
  /** Must match an id in `galleryCategories`. */
  category: string;
  /** Shown twice as large in the gallery mosaic (use for one or two standout photos). */
  large?: boolean;
}

/** A self-hosted video (MP4 in /public/videos) shown in the gallery. */
export interface GalleryVideo extends Publishable {
  id: string;
  title: Localized;
  src: string;
  /** Still image shown before playback. */
  poster?: string;
}

export interface FilterCategory {
  id: string;
  label: Localized;
}

/** A short label with an icon (organisational units, client segments). */
export interface IconLabel {
  id: string;
  title: Localized;
  icon: LucideIcon;
}

export type ProjectStatus = 'planned' | 'ongoing' | 'completed';

export interface Project extends Publishable {
  id: string;
  title: Localized;
  description: Localized;
  /** Must match an id in `projectCategories`. */
  category: string;
  location?: Localized;
  projectStatus: ProjectStatus;
  /** ISO date (YYYY-MM or YYYY-MM-DD). */
  startDate?: string;
  completionDate?: string;
  cover?: ImageAsset;
  gallery?: ImageAsset[];
  featured?: boolean;
}

export interface ProjectCategory {
  id: string;
  label: Localized;
}

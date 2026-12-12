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

/** A material category or supply service offered by the company. */
export interface CatalogueItem extends Publishable {
  id: string;
  title: Localized;
  summary: Localized;
  description: Localized;
  icon: LucideIcon;
  featured?: boolean;
}

export interface ImageAsset {
  src: string;
  alt: Localized;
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

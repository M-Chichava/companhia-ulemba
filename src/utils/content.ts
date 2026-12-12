import { site } from '@/config/site';
import type { Publishable } from '@/types/content';

/** Published items always show; drafts only when draft preview is enabled. */
export function isVisible(item: Publishable): boolean {
  return item.status === 'published' || site.showDrafts;
}

export function visible<T extends Publishable>(items: T[]): T[] {
  return items.filter(isVisible);
}

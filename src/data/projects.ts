import type { Project, ProjectCategory, ProjectStatus } from '@/types/content';
import type { Localized } from '@/types/i18n';

/** Filter categories. A project's `category` must match one of these ids. */
export const projectCategories: ProjectCategory[] = [
  { id: 'buildings', label: { pt: 'Edifícios', en: 'Buildings' } },
  { id: 'infrastructure', label: { pt: 'Infra-estruturas', en: 'Infrastructure' } },
  { id: 'rehabilitation', label: { pt: 'Reabilitação', en: 'Rehabilitation' } },
];

export const projectStatusLabels: Record<ProjectStatus, Localized> = {
  planned: { pt: 'Planeado', en: 'Planned' },
  ongoing: { pt: 'Em curso', en: 'Ongoing' },
  completed: { pt: 'Concluído', en: 'Completed' },
};

/**
 * Portfolio of projects supplied by the company. No real projects have been provided yet, so the
 * Projects page, its menu entry and the projects sections on Home and Materials are hidden
 * (see config/availability.ts). To add a project:
 *  - put images in /public/images/projects/<project-id>/ (WebP, ~1600px wide)
 *  - add an entry with `id`, `status`, `title`, `description`, `category` and `projectStatus`;
 *    leave unconfirmed fields (dates, location…) out — they are optional
 *  - set `status: 'published'` once the client approves the entry
 */
export const projects: Project[] = [];

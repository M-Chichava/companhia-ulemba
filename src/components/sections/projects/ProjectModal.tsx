import Gallery from '@/components/ui/Gallery';
import ImageFrame from '@/components/ui/ImageFrame';
import Modal from '@/components/ui/Modal';
import { projectCategories, projectStatusLabels } from '@/data/projects';
import { useLanguage } from '@/hooks/useLanguage';
import type { Project } from '@/types/content';
import { formatMonthYear } from '@/utils/date';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

/** Project details: cover, facts (only fields that exist), description and gallery. */
function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { t, localize, language } = useLanguage();

  const category = project && projectCategories.find((c) => c.id === project.category);
  const facts = project
    ? [
        category && { label: t('projects.category'), value: localize(category.label) },
        {
          label: t('projects.status'),
          value: localize(projectStatusLabels[project.projectStatus]),
        },
        project.location && { label: t('projects.location'), value: localize(project.location) },
        project.startDate && {
          label: t('projects.start'),
          value: formatMonthYear(project.startDate, language),
        },
        project.completionDate && {
          label: t('projects.completion'),
          value: formatMonthYear(project.completionDate, language),
        },
      ].filter((f): f is { label: string; value: string } => Boolean(f))
    : [];

  return (
    <Modal open={project !== null} onClose={onClose} title={project ? localize(project.title) : ''}>
      {project && (
        <div>
          <ImageFrame image={project.cover} className="aspect-16/7" priority />
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_16rem]">
            <div>
              <p className="leading-relaxed text-ink-300">{localize(project.description)}</p>
              {project.gallery && project.gallery.length > 0 && (
                <div className="mt-8">
                  <h3 className="eyebrow mb-4 text-copper-300">{t('projects.gallery')}</h3>
                  <Gallery images={project.gallery} />
                </div>
              )}
            </div>
            <dl className="h-fit divide-y divide-white/10 border border-white/10">
              {facts.map((fact) => (
                <div key={fact.label} className="px-4 py-3">
                  <dt className="eyebrow text-[10px] text-ink-500">{fact.label}</dt>
                  <dd className="mt-1 text-white">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </Modal>
  );
}

export default ProjectModal;

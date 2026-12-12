import { ArrowUpRight, MapPin } from 'lucide-react';
import ImageFrame from '@/components/ui/ImageFrame';
import { projectCategories, projectStatusLabels } from '@/data/projects';
import { useLanguage } from '@/hooks/useLanguage';
import type { Project } from '@/types/content';

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
}

function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const { t, localize } = useLanguage();
  const category = projectCategories.find((c) => c.id === project.category);

  return (
    <article className="group relative h-full border border-ink-200 bg-white transition-colors duration-300 hover:border-copper-400">
      <div className="relative overflow-hidden">
        <ImageFrame
          image={project.cover}
          className="aspect-4/3 transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute top-4 left-4 bg-ink-950/85 px-2.5 py-1 font-mono text-[10px] tracking-widest text-copper-300 uppercase backdrop-blur">
          {localize(projectStatusLabels[project.projectStatus])}
        </span>
        {/* Scan line on hover */}
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-full -translate-y-full bg-linear-to-b from-transparent via-copper-300/20 to-transparent transition-transform duration-1000 group-hover:translate-y-full"
        />
      </div>
      <div className="p-6">
        <div className="flex flex-wrap items-center gap-2">
          {category && (
            <span className="eyebrow text-[10px] text-copper-700">{localize(category.label)}</span>
          )}
        </div>
        <h3 className="mt-3 text-xl font-semibold text-ink-950">
          {/* Stretched button makes the whole card clickable. */}
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="text-left after:absolute after:inset-0 focus-visible:outline-none"
          >
            {localize(project.title)}
          </button>
        </h3>
        {project.location && (
          <p className="mt-2 flex items-center gap-1.5 text-sm text-ink-500">
            <MapPin aria-hidden className="size-4" />
            {localize(project.location)}
          </p>
        )}
        <p className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-copper-700">
          {t('projects.viewDetails')}
          <ArrowUpRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </p>
      </div>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden ring-2 ring-copper-500 group-has-[:focus-visible]:block"
      />
    </article>
  );
}

export default ProjectCard;

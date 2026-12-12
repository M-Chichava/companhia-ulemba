import { useState } from 'react';
import Reveal from '@/components/ui/Reveal';
import type { Project } from '@/types/content';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

/** Grid of project cards with the details modal. Callers handle empty states. */
function ProjectList({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <Reveal as="li" key={project.id} delay={(i % 3) * 100}>
            <ProjectCard project={project} onOpen={setSelected} />
          </Reveal>
        ))}
      </ul>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </>
  );
}

export default ProjectList;

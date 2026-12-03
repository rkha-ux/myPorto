import type { Project } from '../data/portfolioData';
import Shot from './Img';

interface Props {
  project: Project;
  onOpen: (project: Project) => void;
}

/** A case study: its screens, then its name. The whole card opens the case study. */
export default function ProjectCard({ project, onOpen }: Props) {
  return (
    <article className="lift zoom group relative">
      <div className="frame aspect-video">
        <Shot src={project.thumbnail} alt={`${project.title} screens`} loading="lazy" sizes="(min-width: 768px) 33vw, 100vw" />
      </div>
      <h3 className="t-h3 mt-5">
        <button type="button" onClick={() => onOpen(project)} className="text-left after:absolute after:inset-0">
          {project.title}
        </button>
      </h3>
      <p className="meta mt-1">
        {project.category} · {project.client} · {project.year}
      </p>
    </article>
  );
}

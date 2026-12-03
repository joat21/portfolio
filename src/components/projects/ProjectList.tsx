import { Link, useLocation } from "react-router-dom";
import { ProjectCard } from "./ProjectCard";
import type { ProjectMetadata } from "../../types/project";

export const ProjectList = ({ projects }: { projects: ProjectMetadata[] }) => {
  const location = useLocation();

  return (
    <div className="project-list">
      {projects.map((project) => (
        <Link
          className="project-card-link"
          key={project.slug}
          to={`/projects/${project.slug}`}
          state={{ from: location.pathname }}
          aria-label={`Открыть проект ${project.title}`}
        >
          <ProjectCard project={project} />
        </Link>
      ))}
    </div>
  );
};

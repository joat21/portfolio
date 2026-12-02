import { Link } from "react-router-dom";
import type { ProjectMetadata } from "../../types/project";

function Preview({ project }: { project: ProjectMetadata }) {
  return (
    <img
      className="project-thumbnail-image"
      src={project.thumbnail}
      alt=""
      loading="lazy"
      decoding="async"
    />
  );
}

export function ProjectCard({ project }: { project: ProjectMetadata }) {
  const technologies = project.featuredStack;

  return (
    <Link
      className="project-card"
      to={`/projects/${project.slug}`}
      aria-label={`Открыть проект ${project.title}`}
    >
      <div className="project-thumb">
        <Preview project={project} />
      </div>
      <div className="project-info">
        <span className="project-title">{project.title}</span>
        <p className="project-description">{project.description}</p>
        {technologies.length > 0 && (
          <div className="project-tech">
            {technologies.map((technology) => (
              <span className="tech-chip" key={technology}>
                {technology}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}

import type { ProjectMetadata } from "../../types/project";
import { ProjectCard } from "./ProjectCard";

export const ProjectList = ({ projects }: { projects: ProjectMetadata[] }) => {
  return (
    <div className="project-list">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
};

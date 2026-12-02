import type { ProjectMetadata } from "../types/project";

const markdownLoaders = import.meta.glob("/src/content/projects/*.md", {
  query: "?raw",
  import: "default",
}) as Record<string, () => Promise<string>>;

export async function loadProjectContent(
  project: ProjectMetadata,
): Promise<string> {
  const path = `/src/content/projects/${project.slug}.md`;
  const loader = markdownLoaders[path];

  if (!loader) {
    throw new Error(`Markdown file not found for project: ${project.slug}`);
  }

  return loader();
}

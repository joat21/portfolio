export type SpecializationId = "frontend" | "fullstack" | "ai-integrations";

export interface TechnologyGroup {
  label: string;
  items: string[];
}

export type ProjectStack = string[] | TechnologyGroup[];

export interface ProjectLink {
  type: "repository" | "demo" | "video" | "documentation" | "other";
  label: string;
  url: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectMetadata {
  slug: string;
  title: string;
  description: string;
  specializations: Partial<Record<SpecializationId, number>>;
  stack: ProjectStack;
  featuredStack: string[];
  links?: ProjectLink[];
  thumbnail?: string;
  gallery?: GalleryImage[];
  homeOrder?: number;
}

export interface Project extends ProjectMetadata {
  content: string;
}

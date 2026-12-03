import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { loadProjectContent } from "../data/loadProjectContent";
import { projectMetadata } from "../data/projects";
import { publicAssetUrl } from "../utils/publicAssetUrl";
import type { Project } from "../types/project";
import { ImagePlaceholder } from "../components/projects/ImagePlaceholder";
import { ProjectGallery } from "../components/projects/ProjectGallery";
import { ProjectStack } from "../components/projects/ProjectStack";
import { ProjectLinks } from "../components/projects/ProjectLinks";
import "./Pages.css";

export function ProjectPage() {
  const { slug } = useParams();
  const location = useLocation();
  const navigationState = location.state as { from?: unknown } | null;
  const backTo = typeof navigationState?.from === "string" && navigationState.from.startsWith("/")
    ? navigationState.from
    : "/";
  const metadata = projectMetadata.find((item) => item.slug === slug);
  const [result, setResult] = useState<{
    slug: string;
    project?: Project;
    error?: string;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    if (!metadata)
      return () => {
        cancelled = true;
      };
    loadProjectContent(metadata)
      .then((content) => {
        if (!cancelled)
          setResult({ slug: metadata.slug, project: { ...metadata, content } });
      })
      .catch((reason: unknown) => {
        if (!cancelled)
          setResult({
            slug: metadata.slug,
            error:
              reason instanceof Error
                ? reason.message
                : "Не удалось загрузить описание проекта.",
          });
      });
    return () => {
      cancelled = true;
    };
  }, [metadata]);

  if (!metadata)
    return (
      <section className="project-placeholder">
        <h2>Проект не найден</h2>
        <Link className="back-link" to={backTo}>
          ← На главную
        </Link>
      </section>
    );

  const currentResult = result?.slug === slug ? result : null;

  if (currentResult?.error)
    return (
      <section className="project-placeholder">
        <Link className="back-link" to={backTo}>
          ← Назад
        </Link>
        <h2>Не удалось загрузить кейс</h2>
        <p>{currentResult.error}</p>
      </section>
    );

  const project = currentResult?.project ?? null;

  if (!project)
    return (
      <p className="project-loading" role="status">
        Загрузка кейса…
      </p>
    );

  return (
    <article className="project-detail">
      <Link className="back-link" to={backTo}>
        ← Назад
      </Link>
      <header className="detail-heading">
        <h2>{project.title}</h2>
        <p>{project.description}</p>
      </header>
      <div className="detail-stack">
        <ProjectStack stack={project.stack} />
      </div>

      {project.links?.length && <ProjectLinks links={project.links} />}

      <ProjectGallery images={project.gallery ?? []} />

      <article className="case-content">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            img: ({ src, alt = "" }) => {
              if (!src)
                return (
                  <ImagePlaceholder label={alt || "Изображение не загружено"} />
                );
              return <MarkdownImage src={src} alt={alt} />;
            },
          }}
        >
          {project.content}
        </ReactMarkdown>
      </article>
    </article>
  );
}

function MarkdownImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <ImagePlaceholder label={alt || "Изображение не загружено"} />
  ) : (
    <img
      src={publicAssetUrl(src)}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

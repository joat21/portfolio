import "./Pages.css";
import { projectMetadata } from "../data/projects";
import type { SpecializationId } from "../types/project";
import { ProjectList } from "../components/projects/ProjectList";

const descriptions: Record<
  SpecializationId,
  { title: string; description: string }
> = {
  frontend: {
    title: "Frontend",
    description:
      "Разрабатываю интерфейсы внутренних систем и сервисов: личные кабинеты, административные панели, ролевые интерфейсы и аналитические дашборды, а также сложные формы, таблицы и каталоги.",
  },
  fullstack: {
    title: "Fullstack",
    description:
      "Разрабатываю веб-приложения на клиентской и серверной стороне: от пользовательского интерфейса и API до бизнес-логики и хранения данных.",
  },
  "ai-integrations": {
    title: "AI & Integrations",
    description:
      "Использую LLM и внешние API для обработки документов и данных, автоматизации задач и расширения возможностей веб-приложений.",
  },
};

export function SpecializationPage({
  specialization,
}: {
  specialization: SpecializationId;
}) {
  const page = descriptions[specialization];
  const projects = projectMetadata
    .filter((project) => project.specializations[specialization])
    .sort(
      (a, b) =>
        a.specializations[specialization]! - b.specializations[specialization]!,
    );

  return (
    <section>
      <div className="page-heading">
        <h2>{page.title}</h2>
        <p>{page.description}</p>
      </div>
      <ProjectList projects={projects} />
    </section>
  );
}

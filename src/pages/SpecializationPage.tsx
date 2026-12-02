import "./Pages.css";

type SpecializationId = "frontend" | "fullstack" | "ai-integrations";

const descriptions: Record<
  SpecializationId,
  { title: string; description: string }
> = {
  frontend: {
    title: "Frontend",
    description:
      "РазРазрабатываю интерфейсы внутренних систем и сервисов: личные кабинеты, административные панели, ролевые интерфейсы и аналитические дашборды, а также сложные формы, таблицы и каталоги",
  },
  fullstack: {
    title: "Fullstack",
    description:
      "Разрабатываю веб-приложения на клиентской и серверной стороне: от интерфейса и API до бизнес-логики и хранения данных",
  },
  "ai-integrations": {
    title: "AI & Integrations",
    description:
      "Использую LLM и внешние API для обработки документов и данных, автоматизации задач и расширения возможностей веб-приложений",
  },
};

export function SpecializationPage({
  specialization,
}: {
  specialization: SpecializationId;
}) {
  const page = descriptions[specialization];
  return (
    <section className="page-heading">
      <h2>{page.title}</h2>
      <p>{page.description}</p>
      <p className="result-note">
        Список проектов будет добавлен на следующем этапе.
      </p>
    </section>
  );
}

import { Link } from "react-router-dom";
import "./Pages.css";

const specializations = [
  {
    to: "/frontend",
    title: "Frontend",
    description: "Интерфейсы · Формы · Таблицы",
  },
  {
    to: "/fullstack",
    title: "Fullstack",
    description: "Клиентская и серверная разработка",
  },
  {
    to: "/ai-integrations",
    title: "AI & Integrations",
    description: "LLM · Документы · Автоматизация",
  },
];

export function HomePage() {
  return (
    <>
      <section className="intro">
        <h2>Разработка веб-приложений</h2>
        <p>
          Основной стек — React, TypeScript и Node.js. Работаю над
          пользовательскими интерфейсами, серверной логикой и интеграциями с
          внешними сервисами
        </p>
      </section>
      <section className="specialization-links" aria-label="Направления">
        {specializations.map(({ to, title, description }) => (
          <Link className="specialization-link" key={to} to={to}>
            <span className="specialization-link-head">
              <strong>{title}</strong>
              <b aria-hidden="true">→</b>
            </span>
            <span>{description}</span>
          </Link>
        ))}
      </section>
      <section className="placeholder-section">
        <h3>Проекты</h3>
        <p>Карточки проектов будут добавлены на следующем этапе.</p>
      </section>
    </>
  );
}

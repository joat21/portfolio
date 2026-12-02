import { Link, useParams } from "react-router-dom";
import "./Pages.css";

export function ProjectPage() {
  const { slug } = useParams();
  return (
    <section className="project-placeholder">
      <Link className="back-link" to="/">
        ← Назад
      </Link>
      <h2>Проект</h2>
      <p>
        Кейс «{slug}» будет подключён после добавления метаданных и
        Markdown-контента.
      </p>
    </section>
  );
}

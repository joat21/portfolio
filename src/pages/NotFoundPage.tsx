import { Link } from "react-router-dom";
import "./Pages.css";

export function NotFoundPage() {
  return (
    <section className="project-placeholder">
      <h2>Страница не найдена</h2>
      <p>Проверьте адрес или вернитесь на главную.</p>
      <Link className="back-link" to="/">
        ← На главную
      </Link>
    </section>
  );
}

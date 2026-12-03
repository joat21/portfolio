import { NavLink, Outlet } from "react-router-dom";
import "./AppLayout.css";

const navigation = [
  { to: "/", label: "Главная", end: true },
  { to: "/frontend", label: "Frontend" },
  { to: "/fullstack", label: "Fullstack" },
  { to: "/ai-integrations", label: "AI & Integrations" },
];

export function AppLayout() {
  return (
    <div className="site-layout">
      <aside className="sidebar">
        <div className="identity">
          <h1>Эдуард Ридель</h1>
          <p className="role">Frontend / Fullstack Developer</p>
          <p className="short-bio">
            Разрабатываю веб-приложения с акцентом на интерфейсы и работу с
            данными
          </p>
        </div>
        <nav className="nav" aria-label="Основная навигация">
          {navigation.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="socials">
            <a
              href="https://github.com/joat21"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.73.65 15 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Telegram — добавить ссылку"
              title="Здесь будет ссылка на Telegram"
              onClick={(event) => event.preventDefault()}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Email — добавить адрес"
              title="Здесь будет адрес электронной почты"
              onClick={(event) => event.preventDefault()}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-10 6L2 7" />
              </svg>
            </a>
          </div>
        </div>
      </aside>
      <main>
        <div className="main-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

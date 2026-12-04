import { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { profile } from "../data/profile";

// Al cambiar de ruta vuelve arriba; si la URL trae #ancla, baja a esa sección.
function useScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
}

export const Mark = () => (
  <svg className="mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
    <g className="mark__lines">
      <path d="M5 9 L16 7 M5 9 L16 16 M5 23 L16 16 M5 23 L16 25 M16 7 L27 16 M16 16 L27 16 M16 25 L27 16" />
    </g>
    <g className="mark__nodes">
      <circle cx="5" cy="9" r="2.2" />
      <circle cx="5" cy="23" r="2.2" />
      <circle cx="16" cy="7" r="2.2" />
      <circle cx="16" cy="16" r="2.2" />
      <circle cx="16" cy="25" r="2.2" />
    </g>
    <circle className="mark__out" cx="27" cy="16" r="3.4" />
  </svg>
);

const nav = [
  ["Inicio", "/#inicio"],
  ["Sobre mí", "/#sobre-mi"],
  ["Áreas de especialización", "/#especializacion"],
  ["Proyectos", "/#proyectos"],
  ["Cómo trabajo", "/#como-trabajo"],
  ["Contacto", "/#contacto"],
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  useEffect(() => setOpen(false), [pathname, hash]);

  return (
    <header className="site-header">
      <div className="wrap site-header__inner">
        <Link to="/" className="brand">
          <Mark />
          <span translate="no">{profile.name}</span>
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Cerrar" : "Menú"}
        </button>
        <nav id="menu-principal" aria-label="Principal" className={open ? "is-open" : undefined}>
          <ul className="site-nav">
            {nav.map(([label, to]) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="site-footer">
    <div className="wrap site-footer__inner">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <ul className="site-footer__links">
        <li>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </li>
        <li>
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        </li>
      </ul>
    </div>
  </footer>
);

const Layout = () => {
  useScrollManager();
  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default Layout;

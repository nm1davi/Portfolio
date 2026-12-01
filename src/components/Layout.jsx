import { useEffect } from "react";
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

const Header = () => (
  <header className="site-header">
    <div className="wrap site-header__inner">
      <Link to="/" className="site-header__name">
        {profile.name}
      </Link>
      <nav aria-label="Principal">
        <ul className="site-nav">
          <li><Link to="/#proyectos">Proyectos</Link></li>
          <li><Link to="/#como-trabajo">Cómo trabajo</Link></li>
          <li><Link to="/#contacto">Contacto</Link></li>
        </ul>
      </nav>
    </div>
  </header>
);

const Footer = () => (
  <footer className="site-footer">
    <div className="wrap site-footer__inner">
      <p>© {new Date().getFullYear()} {profile.name}</p>
      <p>
        Hecho con React. <a href="https://github.com/nm1davi/Portfolio" target="_blank" rel="noopener noreferrer">Ver el código de este sitio</a>
      </p>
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

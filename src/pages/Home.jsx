import { Link } from "react-router-dom";
import Ledger from "../components/Ledger";
import { featuredImpact, findProject, projects } from "../data/projects";
import { process, profile, stack } from "../data/profile";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

// Un resultado destacado de tres proyectos distintos para la portada.
const heroRows = [
  ["appVinitec", 0],
  ["appHerrajes", 0],
  ["appBarberia", 0],
].map(([slug, i]) => {
  const project = findProject(slug);
  return { ...featuredImpact(project)[i], source: project.name };
});

const External = ({ href, children, className }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
    {children}
  </a>
);

const Hero = () => (
  <section className="hero wrap" aria-labelledby="hero-title">
    <div className="hero__text">
      <p className="hero__intro">
        <img src={profile.avatar} alt="" width="56" height="56" className="hero__avatar" />
        <span>
          <strong>{profile.name}</strong>
          <br />
          {profile.role}
        </span>
      </p>
      <h1 id="hero-title" className="hero__title">
        Reemplazo planillas de papel por software que el equipo usa todos los días.
      </h1>
      <p className="hero__lead">
        Soy Técnico Superior en Programación y Licenciado en Robótica e Inteligencia Artificial.
        Desarrollo apps, automatizo sistemas y construyo prototipos: entiendo cómo trabaja cada
        equipo, valido la idea con ellos y llevo la solución a producción.
      </p>
      <div className="hero__actions">
        <a href="#proyectos" className="button">Ver proyectos</a>
        <External href={profile.links.linkedin} className="button button--quiet">
          Escribime por LinkedIn
        </External>
      </div>
    </div>
    <figure className="hero__sheet">
      <Ledger rows={heroRows} animated />
      <figcaption>Resultados medidos con los equipos que usan cada app.</figcaption>
    </figure>
  </section>
);

// Registro de proyectos: una fila por caso, sin capturas (están en cada
// página de detalle). Toda la fila es el enlace al caso.
const ProjectRow = ({ project }) => {
  const [result] = featuredImpact(project);
  return (
    <li>
      <Link to={`/${project.slug}`} className="log-row">
        <div className="log-row__id">
          <h3 className="log-row__name">{project.name}</h3>
          <p className="log-row__meta">
            {project.context}
            <span>{project.platform}</span>
          </p>
        </div>
        <div className="log-row__about">
          <p>{project.tagline}</p>
          <p className="log-row__stack">{project.stack.join(", ")}</p>
        </div>
        <div className="log-row__result">
          {result ? (
            <>
              <p className="log-row__what">{result.what}</p>
              <p className="log-row__change">
                <s>{result.before}</s>
                <span className="visually-hidden"> pasó a </span>
                <strong>{result.after}</strong>
              </p>
            </>
          ) : (
            <p className="log-row__what">Código abierto en GitHub</p>
          )}
        </div>
        <span className="log-row__cta" aria-hidden="true">Ver el caso</span>
      </Link>
    </li>
  );
};

const Projects = () => (
  <section id="proyectos" className="section wrap" aria-labelledby="proyectos-title">
    <header className="section__head">
      <h2 id="proyectos-title">Proyectos</h2>
      <p>
        Software en uso real. Cada caso cuenta qué problema tenía el negocio, cómo lo resolví y qué
        cambió después.
      </p>
    </header>
    <div className="log">
      <div className="log__head" aria-hidden="true">
        <span>Proyecto</span>
        <span>Qué hace</span>
        <span>Resultado principal</span>
      </div>
      <ul className="log__rows">
        {projects.map((p) => (
          <ProjectRow key={p.slug} project={p} />
        ))}
      </ul>
    </div>
  </section>
);

const Process = () => (
  <section id="como-trabajo" className="section section--band" aria-labelledby="proceso-title">
    <div className="wrap">
      <header className="section__head">
        <h2 id="proceso-title">Cómo trabajo</h2>
        <p>
          Parto del objetivo del negocio, no de la tecnología. El cliente participa en cada etapa.
        </p>
      </header>
      <ol className="steps">
        {process.map((step) => (
          <li key={step.title} className="step">
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const Stack = () => (
  <section id="tecnologias" className="section wrap" aria-labelledby="stack-title">
    <header className="section__head">
      <h2 id="stack-title">Tecnologías</h2>
    </header>
    <dl className="stack">
      {stack.map(({ group, items }) => (
        <div key={group} className="stack__group">
          <dt>{group}</dt>
          <dd>{items.join(", ")}</dd>
        </div>
      ))}
    </dl>
  </section>
);

const Contact = () => (
  <section id="contacto" className="section wrap contact" aria-labelledby="contacto-title">
    <h2 id="contacto-title" className="contact__title">
      ¿Tu equipo todavía trabaja con planillas? Hablemos.
    </h2>
    <ul className="contact__links">
      <li>
        <External href={profile.links.linkedin}>LinkedIn</External>
        <span>Para propuestas de trabajo y proyectos</span>
      </li>
      <li>
        <External href={profile.links.github}>GitHub</External>
        <span>Código y repositorios públicos</span>
      </li>
      <li>
        <External href={profile.links.instagram}>Instagram</External>
        <span>@_davinico</span>
      </li>
    </ul>
  </section>
);

const Home = () => {
  useDocumentTitle();
  return (
    <>
      <Hero />
      <Projects />
      <Process />
      <Stack />
      <Contact />
    </>
  );
};

export default Home;

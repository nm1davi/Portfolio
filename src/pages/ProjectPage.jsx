import { Link, useParams } from "react-router-dom";
import Ledger from "../components/Ledger";
import Screen from "../components/Screen";
import { findProject, projects } from "../data/projects";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import NotFound from "./NotFound";

const ProjectLinks = ({ links, name }) => (
  <div className="case__links">
    {links.demo && (
      <a href={links.demo} target="_blank" rel="noopener noreferrer" className="button">
        Abrir la demo<span className="visually-hidden"> de {name}</span>
      </a>
    )}
    {links.code && (
      <a href={links.code} target="_blank" rel="noopener noreferrer" className="button button--quiet">
        Ver el código
      </a>
    )}
    {links.repoPrivate && (
      <p className="case__note">El código está en un repositorio privado del cliente.</p>
    )}
  </div>
);

const Part = ({ part }) => (
  <section className="case__part" aria-label={part.name}>
    {part.name && <h2 className="case__part-title">{part.name}</h2>}
    <div className="case__columns">
      <div>
        <h3>{part.challengeTitle ?? "El problema"}</h3>
        <p>{part.challenge}</p>
      </div>
      {part.approach && (
        <div>
          <h3>Qué construí</h3>
          <p>{part.approach}</p>
        </div>
      )}
    </div>
    {part.impact && (
      <div className="case__impact">
        <h3>Qué cambió</h3>
        <Ledger rows={part.impact} />
      </div>
    )}
    {part.outcomes && (
      <div className="case__impact">
        <h3>{part.outcomesTitle}</h3>
        <ul className="case__outcomes">
          {part.outcomes.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </div>
    )}
  </section>
);

const ProjectPage = () => {
  const { slug } = useParams();
  const project = findProject(slug);
  useDocumentTitle(project?.name);
  if (!project) return <NotFound />;

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const [cover, ...gallery] = project.images;

  return (
    <article className="case wrap">
      <Link to="/#proyectos" className="back-link">Volver a proyectos</Link>

      <header className="case__head">
        <p className="project__context">
          {project.context}
          <span className="project__platform">{project.platform}</span>
        </p>
        <h1 className="case__title">{project.name}</h1>
        <p className="case__summary">{project.summary}</p>
        <ul className="tags" aria-label="Tecnologías">
          {project.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <ProjectLinks links={project.links} name={project.name} />
      </header>

      <figure className="case__cover">
        <Screen image={cover} alt={`Captura principal de ${project.name}`} lazy={false} />
      </figure>

      {project.parts.map((part, i) => (
        <Part key={part.name ?? i} part={part} />
      ))}

      {gallery.length > 0 && (
        <section className="case__gallery" aria-label="Más capturas">
          {gallery.map((image, i) => (
            <Screen key={image.src} image={image} alt={`Captura ${i + 2} de ${project.name}`} />
          ))}
        </section>
      )}

      <nav className="case__next" aria-label="Siguiente proyecto">
        <span>Siguiente proyecto</span>
        <Link to={`/${next.slug}`}>{next.name}</Link>
      </nav>
    </article>
  );
};

export default ProjectPage;

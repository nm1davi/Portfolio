import { Link, useParams } from "react-router-dom";
import Concept from "../components/Concept";
import Frame from "../components/Frame";
import { findProject, projects } from "../data/projects";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import NotFound from "./NotFound";

const ProjectLinks = ({ links, name }) => (
  <div className="actions">
    {links.demo && (
      <a href={links.demo} target="_blank" rel="noopener noreferrer" className="button">
        Abrir la aplicación<span className="visually-hidden"> {name} (se abre en una pestaña nueva)</span>
      </a>
    )}
    {links.site && (
      <a href={links.site} target="_blank" rel="noopener noreferrer" className="button">
        Visitar el sitio<span className="visually-hidden"> {name} (se abre en una pestaña nueva)</span>
      </a>
    )}
    {links.code && (
      <a href={links.code} target="_blank" rel="noopener noreferrer" className="button button--quiet">
        Ver el código<span className="visually-hidden"> (se abre en una pestaña nueva)</span>
      </a>
    )}
  </div>
);

const ProjectPage = () => {
  const { slug } = useParams();
  const project = findProject(slug);
  useDocumentTitle(project?.name);
  if (!project) return <NotFound />;

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const cover = project.cover ?? project.images[0];
  const shots = project.concept || project.cover ? project.images : project.images.slice(1);

  return (
    <article className="case wrap">
      <Link to="/#proyectos" className="back-link">Volver a proyectos</Link>

      <header className="case__head">
        <p className="kind">
          {project.kind} · {project.platform}
        </p>
        <h1>{project.name}</h1>
        <p className="case__summary">{project.summary}</p>
        <Tags items={project.stack} />
        {project.stackDemo && (
          <>
            <p className="case__stackdemo">Agregado en la versión de demostración</p>
            <Tags items={project.stackDemo} label="Tecnologías de la versión de demostración" />
          </>
        )}
        <ProjectLinks links={project.links} name={project.name} />
        {project.links.repoPrivate && (
          <p className="case__note">El código está en un repositorio privado.</p>
        )}
      </header>

      <div className="case__cover">
        {project.concept ? (
          <Concept kind={project.concept} />
        ) : (
          <Frame image={cover} alt={cover.alt ?? `Captura principal de ${project.name}`} lazy={false} caption={cover.caption} zoom />
        )}
      </div>

      <div className="case__cols">
        <section aria-labelledby="problema">
          <h2 id="problema">Problema que resuelve</h2>
          <p>{project.problem}</p>
        </section>
        <section aria-labelledby="funciones">
          <h2 id="funciones">Qué incluye</h2>
          <ul className="ticks">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
      </div>

      {project.how && (
        <section className="case__how" aria-labelledby="como">
          <h2 id="como">Cómo funciona</h2>
          <ol className="flow">
            {project.how.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          {project.note && <p className="case__note">{project.note}</p>}
        </section>
      )}

      {shots.length > 0 && (
        <section className={`case__gallery${project.gallery === "mixed" ? " case__gallery--mixed" : ""}`} aria-label={project.concept ? "Capturas originales" : "Más capturas"}>
          {shots.map((image, i) => (
            <Frame
              key={image.src}
              image={image}
              alt={image.alt ?? `Captura ${project.concept || project.cover ? i + 1 : i + 2} de ${project.name}`}
              caption={image.caption}
              zoom
            />
          ))}
        </section>
      )}

      {project.gallerySections?.map((sec, n) => (
        <section className="case__shots" key={sec.title} aria-labelledby={`galeria-${n}`}>
          <h2 id={`galeria-${n}`}>{sec.title}</h2>
          {sec.intro && <p className="case__intro">{sec.intro}</p>}
          <div className="case__gallery case__gallery--sections">
            {sec.images.map((image) => (
              <Frame key={image.src} image={image} alt={image.alt} caption={image.caption} zoom />
            ))}
          </div>
        </section>
      ))}

      <nav className="case__next" aria-label="Siguiente proyecto">
        <span>Siguiente proyecto</span>
        <Link to={`/${next.slug}`}>{next.name}</Link>
      </nav>
    </article>
  );
};

const Tags = ({ items, label = "Tecnologías" }) => (
  <ul className="tags" aria-label={label}>
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
);

export default ProjectPage;

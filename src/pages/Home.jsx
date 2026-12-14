import { Link } from "react-router-dom";
import Concept from "../components/Concept";
import Frame from "../components/Frame";
import NeuralNet from "../components/NeuralNet";
import {
  about,
  aboutFacts,
  areas,
  areasIntro,
  education,
  hero,
  process,
  profile,
  stack,
} from "../data/profile";
import { projects } from "../data/projects";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const Heading = ({ id, children, sub }) => (
  <div className="section-head">
    <h2 id={id}>{children}</h2>
    {sub && <p>{sub}</p>}
  </div>
);

const Hero = () => (
  <section className="hero wrap" id="inicio" aria-labelledby="hero-title">
    <div className="hero__text">
      <p className="hero__role">
        <span className="hero__role-part">{profile.name} ·</span> <span className="hero__role-part">Desarrollador Full Stack ·</span>{" "}
        <span>Automatización e Inteligencia Artificial</span>
      </p>
      <h1 id="hero-title">{hero.title}</h1>
      <p className="hero__lead">{hero.text}</p>
      <div className="actions">
        <Link to="/#proyectos" className="button">Ver proyectos</Link>
        <Link to="/#contacto" className="button button--quiet">Contactarme</Link>
      </div>
    </div>
    <div className="hero__art">
      <NeuralNet decorative />
    </div>
  </section>
);

const About = () => (
  <section className="section wrap" id="sobre-mi" aria-labelledby="sobre-mi-t">
    <Heading id="sobre-mi-t">Sobre mí</Heading>
    <div className="about">
      <div className="prose">
        {about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <dl className="facts">
        {aboutFacts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

const Areas = () => (
  <section className="section wrap" id="especializacion" aria-labelledby="especializacion-t">
    <Heading id="especializacion-t" sub={areasIntro}>
      Áreas de especialización
    </Heading>
    <div className="areas">
      {areas.map((a) => (
        <article className="area" key={a.id} aria-labelledby={`area-${a.id}`}>
          <div className="area__main">
            <h3 id={`area-${a.id}`}>{a.title}</h3>
            <p>{a.text}</p>
          </div>
          <ul className="area__items">
            {a.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </section>
);

const Cover = ({ project, lazy = true }) =>
  project.concept ? (
    <Concept kind={project.concept} />
  ) : (
    <Frame image={project.cover ?? project.images[0]} alt={`Captura de ${project.name}`} lazy={lazy} />
  );

const Tags = ({ items }) => (
  <ul className="tags" aria-label="Tecnologías">
    {items.map((t) => (
      <li key={t}>{t}</li>
    ))}
  </ul>
);

const Projects = () => {
  const main = projects.filter((p) => p.highlight);
  const rest = projects.filter((p) => !p.highlight);
  return (
    <section className="section wrap" id="proyectos" aria-labelledby="proyectos-t">
      <Heading id="proyectos-t" sub="Aplicaciones reales, desarrolladas de punta a punta. Las capturas usan datos de ejemplo.">
        Proyectos destacados
      </Heading>
      <ol className="cases">
        {main.map((p, i) => (
          <li className={`case-row${i % 2 ? " case-row--flip" : ""}`} key={p.slug}>
            <Link to={`/${p.slug}`} className="case-row__media" aria-label={`Ver el caso de ${p.name}`} tabIndex={-1}>
              <Cover project={p} lazy={i > 0} />
            </Link>
            <div className="case-row__body">
              <p className="kind">{p.kind}</p>
              <h3>
                <Link to={`/${p.slug}`}>{p.name}</Link>
              </h3>
              <p>{p.summary}</p>
              <Tags items={p.stack} />
              <Link to={`/${p.slug}`} className="more">
                Ver el caso completo<span className="visually-hidden"> de {p.name}</span>
              </Link>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="subhead">Otros proyectos</h3>
      <ul className="mini">
        {rest.map((p) => (
          <li key={p.slug}>
            <Link to={`/${p.slug}`} className="mini__media" tabIndex={-1} aria-hidden="true">
              <Cover project={p} />
            </Link>
            <p className="kind">{p.kind}</p>
            <h4>
              <Link to={`/${p.slug}`}>{p.name}</Link>
            </h4>
            <p>{p.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

const Process = () => (
  <section className="band" id="como-trabajo" aria-labelledby="como-t">
    <div className="section wrap">
      <Heading id="como-t" sub="La tecnología es una herramienta: lo primero es entender qué necesita resolverse.">
        Cómo trabajo
      </Heading>
      <ol className="steps">
        {process.map((s, i) => (
          <li key={s.title}>
            <span className="steps__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

const icons = {
  frontend: <path d="M3 5h18v12H3zM8 21h8M12 17v4" />,
  backend: <path d="M4 6h16M4 12h16M4 18h16M7 6v0M7 12v0M7 18v0" />,
  datos: <path d="M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3zM5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />,
  movil: <path d="M8 3h8a1 1 0 011 1v16a1 1 0 01-1 1H8a1 1 0 01-1-1V4a1 1 0 011-1zM11 18h2" />,
  infra: <path d="M12 3v6M12 15v6M3 12h6M15 12h6M12 9a3 3 0 100 6 3 3 0 000-6z" />,
  ia: <path d="M5 6l7 6M5 18l7-6M12 12h8M5 6v0M5 18v0" />,
};

const Stack = () => (
  <section className="section wrap" id="tecnologias" aria-labelledby="tec-t">
    <Heading id="tec-t" sub="Herramientas y tecnologías con las que trabajo.">
      Tecnologías
    </Heading>
    <div className="stack">
      {stack.map((g) => (
        <div className="stack__group" key={g.id}>
          <h3>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">{icons[g.id]}</svg>
            {g.group}
          </h3>
          <ul>
            {g.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

const Education = () => (
  <section className="section wrap" id="formacion" aria-labelledby="form-t">
    <Heading id="form-t">Formación</Heading>
    <div className="edu">
      <ul className="edu__list">
        {education.map((e) => (
          <li key={e.title}>
            <h3>{e.title}</h3>
            <p>{e.place}</p>
            <p className="edu__when">{e.when}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const Contact = () => (
  <section className="contact wrap" id="contacto" aria-labelledby="contacto-t">
    <h2 id="contacto-t">Construyamos soluciones para los próximos desafíos</h2>
    <p>
      Estoy abierto a oportunidades laborales y a proyectos tecnológicos. Si tenés un problema para resolver o un equipo que
      está buscando sumar a alguien, escribime.
    </p>
    <div className="actions">
      <a className="button" href={`mailto:${profile.email}`}>Escribirme por correo</a>
      <a className="button button--quiet" href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
        LinkedIn<span className="visually-hidden"> (se abre en una pestaña nueva)</span>
      </a>
      <a className="button button--quiet" href={profile.links.github} target="_blank" rel="noopener noreferrer">
        GitHub<span className="visually-hidden"> (se abre en una pestaña nueva)</span>
      </a>
    </div>
    <p className="contact__mail">{profile.email}</p>
  </section>
);

const Home = () => {
  useDocumentTitle();
  return (
    <>
      <Hero />
      <About />
      <Areas />
      <Projects />
      <Process />
      <Stack />
      <Education />
      <Contact />
    </>
  );
};

export default Home;

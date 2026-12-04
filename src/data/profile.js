// Datos personales y contenido de la portada.
// Todo lo que figura acá está respaldado por el CV, la tarjeta o los proyectos.

export const profile = {
  name: "Nicolás Davi",
  role: "Desarrollo de software · Automatización · Robótica e IA",
  location: "Luján de Cuyo, Mendoza, Argentina",
  email: "nm2.davi@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/nicolas-davi",
    github: "https://github.com/nm1davi",
    code: "https://github.com/nm1davi/Portfolio",
  },
};

export const hero = {
  title: "Transformo desafíos reales en soluciones tecnológicas",
  text: "Desarrollo software, automatizo procesos y conecto la tecnología con necesidades reales.",
};

export const about = [
  "Soy Técnico Superior en Programación, con experiencia en el diseño y desarrollo de soluciones tecnológicas para los sectores comercial, empresarial, vitivinícola y de servicios.",
  "Mi trabajo abarca todo el ciclo de desarrollo: desde el análisis de necesidades y el diseño de soluciones hasta su implementación, puesta en marcha y mejora continua.",
  "Mi formación en robótica e inteligencia artificial complementa mi experiencia en programación, permitiéndome abordar problemas desde una perspectiva multidisciplinaria, orientada a la automatización, la innovación y la optimización de procesos.",
];

export const aboutFacts = [
  { label: "Base", value: "Luján de Cuyo, Mendoza" },
  { label: "Formación", value: "Técnico Superior en Programación" },
  { label: "En curso", value: "Lic. en Robótica e Inteligencia Artificial" },
  { label: "Intereses", value: "Desarrollo de software, automatización e inteligencia artificial" },
];

export const areasIntro =
  "Integro conocimientos de programación, automatización e inteligencia artificial para abordar desafíos tecnológicos y desarrollar soluciones adaptadas a las necesidades de cada proyecto.";

export const areas = [
  {
    id: "software",
    title: "Desarrollo de software",
    text: "Diseño y desarrollo de aplicaciones escalables, funcionales y orientadas a resolver necesidades reales.",
    items: [
      "Aplicaciones web y sistemas de gestión",
      "Aplicaciones móviles y de escritorio",
      "APIs e integración de sistemas",
      "Arquitectura de software y bases de datos",
    ],
  },
  {
    id: "automatizacion",
    title: "Automatización y digitalización",
    text: "Optimización de procesos mediante soluciones tecnológicas que simplifican operaciones y mejoran la gestión de la información.",
    items: [
      "Automatización de procesos",
      "Digitalización de operaciones",
      "Centralización de la información",
      "Integración de sistemas y herramientas",
      "Optimización de flujos de trabajo",
    ],
  },
  {
    id: "robotica-ia",
    title: "Robótica e inteligencia artificial",
    text: "Conocimientos orientados al diseño de sistemas inteligentes, la automatización y la aplicación de tecnologías emergentes en la resolución de problemas.",
    items: [
      "Machine Learning y Deep Learning",
      "Redes neuronales",
      "Sistemas robóticos y ROS",
      "Inteligencia artificial generativa",
      "Sistemas inteligentes y análisis de datos",
    ],
  },
];

// Pasos de trabajo: es una secuencia real, por eso se numera.
export const process = [
  {
    title: "Análisis y comprensión del problema",
    text: "Veo cómo se trabaja hoy, hablo con quienes usan el proceso y acordamos qué hay que resolver y qué no.",
  },
  {
    title: "Diseño y planificación",
    text: "Defino el flujo, los datos y la arquitectura. Cuando conviene, valido una maqueta o un prototipo antes de programar.",
  },
  {
    title: "Desarrollo e implementación",
    text: "Código claro y mantenible, probado con casos reales y puesto en marcha junto al equipo que lo va a usar.",
  },
  {
    title: "Validación, pruebas y mejora continua",
    text: "Pruebo con el uso real, corrijo lo que no funciona y sigo ajustando la herramienta a medida que cambia el negocio.",
  },
];

// Tecnologías agrupadas. Solo las respaldadas por proyectos o formación.
export const stack = [
  {
    id: "frontend",
    group: "Frontend",
    items: ["JavaScript", "React", "Next.js", "HTML", "CSS", "Sass", "Handlebars"],
  },
  { id: "backend", group: "Backend", items: ["Node.js", "Express", "JWT", "APIs REST"] },
  { id: "datos", group: "Bases de datos", items: ["MongoDB", "Firebase / Firestore"] },
  { id: "movil", group: "Móvil y escritorio", items: ["React Native", "Electron"] },
  {
    id: "infra",
    group: "Infraestructura y herramientas",
    items: ["Git", "GitHub", "Vercel", "Render"],
  },
  {
    id: "ia",
    group: "Robótica e IA",
    items: ["Python", "Ciencia de datos", "Aprendizaje automático", "Redes neuronales", "Robótica"],
  },
];

export const education = [
  {
    title: "Licenciatura en Robótica e Inteligencia Artificial",
    place: "Universidad Siglo 21",
    when: "Cursando el último año",
  },
  {
    title: "Técnico Superior en Programación",
    place: "Instituto Teclab",
    when: "2023 – 2025",
  },
];

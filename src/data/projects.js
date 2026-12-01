// Fuente única de contenido de los proyectos.
// Cada proyecto tiene una o más "partes" (p. ej. App Vinitec tiene versión
// administrativa y versión operarios). `featured` indica qué filas de
// impacto se muestran en la portada.

export const projects = [
  {
    slug: "appVinitec",
    name: "App Vinitec",
    context: "Fraccionamiento móvil de vino",
    platform: "Escritorio y tablet",
    tagline: "Planillas digitales para el fraccionamiento de vino, conciliadas con la bodega en el día.",
    summary:
      "Digitaliza las planillas del fraccionamiento móvil de vino: registros en tiempo real, control de botellas, insumos y procesos, y conciliación con la bodega en el día.",
    stack: ["React", "Node.js", "Firebase", "Electron", "Handlebars"],
    images: [
      { src: "/img/appVinitec/pantallas/AppVinitec.png", device: "desktop", width: 1356, height: 460 },
      { src: "/img/appVinitec/pantallas/AppVinitec2.png", device: "desktop", width: 1356, height: 460 },
      { src: "/img/appVinitec/pantallas/AppVinitec1.png", device: "tablet", width: 405, height: 604 },
    ],
    links: { repoPrivate: true },
    featured: [0, 1],
    parts: [
      {
        name: "Versión administrativa",
        challenge:
          "El fraccionamiento se registraba en planillas manuales. Los datos operativos llegaban recién al cierre del servicio y la conciliación con la bodega era tardía, lo que generaba mora, desvalorización del producto y pérdida parcial de información.",
        approach:
          "App de escritorio para registro digital en tiempo real, con validaciones en origen por el encargado de bodega (lotes, cantidades, estados) y un tablero de seguimiento para facturación y conciliación.",
        impact: [
          { what: "Conciliación con bodega", before: "Días", after: "Horas" },
          { what: "Mora", before: "Doble dígito", after: "Un dígito" },
          { what: "Desvalorización por demora", before: "Notable", after: "Un dígito" },
          { what: "Pérdida de información", before: "Parcial", after: "Marginal" },
        ],
      },
      {
        name: "Versión operarios",
        challenge:
          "El equipo registraba en papel y las planillas llegaban juntas al terminar el servicio completo. Recién ahí se podía verificar contra bodega. Mientras tanto había errores de carga, insumos sin registrar, tiempos muertos sin medir y rendiciones de viandas y traslados tardías.",
        approach:
          "App en tablet con pasos guiados, controles al momento de cargar (cantidades, estados y horarios) y registro de viandas, traslados y tiempos muertos. Las planillas, firmadas digitalmente por el encargado de bodega, se envían al cierre de cada día o turno.",
        impact: [
          { what: "Entrega de planillas", before: "Al final del servicio", after: "Al cierre de cada día" },
          { what: "Errores de carga", before: "Frecuentes", after: "Casos puntuales" },
          { what: "Tiempos muertos", before: "Sin visibilidad", after: "Medidos por causa y hora" },
          { what: "Registro de insumos", before: "Incompleto", after: "Completo y en el momento" },
        ],
      },
    ],
  },
  {
    slug: "appHerrajes",
    name: "App Herrajes",
    context: "Venta de herrajes",
    platform: "Escritorio",
    tagline: "Catálogo con búsqueda rápida y precios por proveedor actualizados al instante.",
    summary:
      "App de ventas con catálogo en base de datos y búsqueda por código, nombre o categoría. Los precios por proveedor se ajustan en bloque y los cambios llegan al mostrador en tiempo real.",
    stack: ["React", "Node.js", "MongoDB", "Electron"],
    images: [
      { src: "/img/appHerrajes/pantallas/AppHerrajes.png", device: "desktop", width: 1356, height: 460 },
      { src: "/img/appHerrajes/pantallas/AppHerrajes1.png", device: "desktop", width: 1356, height: 460 },
    ],
    links: { repoPrivate: true },
    featured: [0, 1],
    parts: [
      {
        challenge:
          "Las ventas dependían de planillas de Excel como única fuente de productos y precios. Con un catálogo amplio y códigos alfanuméricos, buscar era lento y poco tolerante a errores. Las listas por proveedor se actualizaban a mano y circulaban archivos desactualizados, con diferencias de precio en mostrador y pérdida de margen.",
        approach:
          "App de escritorio con catálogo en base de datos y búsqueda rápida por código, nombre y categoría. El módulo de administración aplica ajustes porcentuales masivos por proveedor con registro de cambios, y las altas y bajas se publican al instante para todo el equipo.",
        impact: [
          { what: "Actualizar precios de un proveedor", before: "Horas", after: "Minutos" },
          { what: "Desfase de precios en mostrador", before: "Días", after: "Mismo día" },
          { what: "Errores de cobro", before: "Frecuentes", after: "Casos puntuales" },
          { what: "Aprendizaje del vendedor", before: "Lento", after: "Rápido, con búsqueda guiada" },
        ],
      },
    ],
  },
  {
    slug: "appBarberia",
    name: "App Barbería",
    context: "Barbería con tres sucursales",
    platform: "Web",
    tagline: "Libro diario digital y programa de puntos para tres sucursales.",
    summary:
      "Libro diario digital y programa de puntos para una barbería con tres sucursales. La carga de servicios es guiada, los precios se calculan solos y el cierre de caja se revisa en un tablero.",
    stack: ["Node.js", "Firebase", "Handlebars", "JavaScript"],
    images: [
      { src: "/img/appBarberia/pantallas/AppBarberia.png", device: "desktop", width: 1356, height: 460 },
      { src: "/img/appBarberia/pantallas/AppBarberia2.png", device: "tablet", width: 405, height: 519 },
      { src: "/img/appBarberia/pantallas/AppBarberia1.png", device: "desktop", width: 1356, height: 460 },
    ],
    links: { demo: "https://god-is-good-c4rw.onrender.com/", repoPrivate: true },
    featured: [0, 2],
    parts: [
      {
        challenge:
          "No había sistema. Cada sucursal llevaba un libro diario a mano y al cierre mandaba fotos por WhatsApp. El administrador revisaba las imágenes una por una, verificaba que no faltaran servicios y calculaba las comisiones de cada barbero a mano. Los clientes no tenían forma de ver puntos ni beneficios.",
        approach:
          "Una app que une la operación diaria y la fidelización. Cada sucursal carga sus servicios con un formulario guiado (servicio, precio, barbero), el sistema asigna puntos automáticamente y todo se centraliza en un panel con filtros por fecha y por barbero. El cliente ve su saldo y el catálogo de canjes.",
        impact: [
          { what: "Cierre de caja", before: "Fotos y cálculo manual", after: "Tablero en línea" },
          { what: "Errores de registro", before: "Frecuentes", after: "Casos puntuales" },
          { what: "Visión de las tres sucursales", before: "Dispersa", after: "Centralizada y filtrable" },
          { what: "Fidelización", before: "Sin sistema", after: "Puntos y canjes visibles" },
        ],
      },
    ],
  },
  {
    slug: "cotizadorOnline",
    name: "Cotizador Online",
    context: "Ferretería industrial",
    platform: "Web",
    tagline: "Cotizaciones digitales con precios, vigencia y condiciones, listas para enviar.",
    summary:
      "Reemplaza la cotización en papel por documentos digitales con precios, vigencia y condiciones, listos para enviar al cliente en PDF o imagen.",
    stack: ["React", "Node.js", "JavaScript", "CSS"],
    images: [
      { src: "/img/cotizador/pantallas/Cotizador.png", device: "desktop", width: 1356, height: 460 },
      { src: "/img/cotizador/pantallas/Cotizador1.png", device: "desktop", width: 1356, height: 460 },
    ],
    links: { demo: "https://cotizadordavihnos.onrender.com/", repoPrivate: true },
    featured: [1, 0],
    parts: [
      {
        challenge:
          "Las cotizaciones se armaban a mano en papel: errores de montos y condiciones, forma de pago, vigencia y entrega sin estandarizar, letra difícil de leer y armado lento.",
        approach:
          "Unifiqué la forma de cotizar con plantillas y campos obligatorios (forma de pago, vigencia, entrega), validaciones de montos e impuestos y las mismas reglas de cálculo para todo el equipo. La salida es un PDF o PNG legible, con la marca y las condiciones completas.",
        impact: [
          { what: "Errores de monto y condiciones", before: "Frecuentes", after: "Casos puntuales" },
          { what: "Tiempo por cotización", before: "Varios minutos", after: "Un par de minutos" },
          { what: "Condiciones para el cliente", before: "A mano e incompletas", after: "Legibles y completas" },
          { what: "Reglas de cálculo", before: "Distintas por vendedor", after: "Iguales para todos" },
        ],
      },
    ],
  },
  {
    slug: "consultorDePrecios",
    name: "Consultor de Precios",
    context: "Venta de maquinaria",
    platform: "Web",
    tagline: "Catálogo online de maquinaria con precio, ficha técnica y stock.",
    summary:
      "Catálogo online de maquinaria con precio, ficha técnica y stock de cada modelo. El cliente llega con una idea clara y el equipo dedica su tiempo a asesorar y cerrar ventas.",
    stack: ["Next.js", "Firebase", "JavaScript", "CSS"],
    images: [
      { src: "/img/consultorDePrecios/pantallas/ConsultorDePrecios.png", device: "desktop", width: 1356, height: 460 },
      { src: "/img/consultorDePrecios/pantallas/ConsultorDePrecios2.png", device: "desktop", width: 1356, height: 460 },
    ],
    links: { repoPrivate: true },
    featured: [0, 2],
    parts: [
      {
        challenge:
          "Los clientes consultaban precio y disponibilidad de muchos modelos y el equipo perdía tiempo buscando listas y confirmando stock. Tampoco había un lugar ordenado para mostrar el catálogo en campañas de marketing.",
        approach:
          "Un consultor de precios centralizado: catálogo por categorías y, para cada máquina, precio, características e indicador de stock. Se carga una sola vez, sirve para el mostrador y para marketing, y está preparado para sumar carrito y pago online.",
        impact: [
          { what: "Tiempo de respuesta", before: "Buscar y confirmar", after: "Minutos" },
          { what: "Visibilidad de stock", before: "Incierta", after: "Clara por modelo" },
          { what: "Consultas repetitivas", before: "Frecuentes", after: "El cliente se autogestiona" },
          { what: "Material de marketing", before: "Piezas sueltas", after: "Catálogo navegable" },
        ],
      },
    ],
  },
  {
    slug: "portfolio",
    name: "Este portfolio",
    context: "Proyecto personal",
    platform: "Web",
    tagline: "El sitio que estás viendo: casos reales con capturas, stack y resultados.",
    summary:
      "El sitio que estás viendo: reúne mis proyectos con capturas, stack y resultados, para evaluar en pocos minutos si encajo con lo que necesitás.",
    stack: ["React", "React Router", "CSS", "Illustrator"],
    images: [
      { src: "/img/portfolio/pantallas/PortfolioNuevo.png", device: "desktop", width: 1440, height: 900 },
      { src: "/img/portfolio/pantallas/PortfolioNuevo1.png", device: "desktop", width: 1440, height: 900 },
    ],
    links: { code: "https://github.com/nm1davi/Portfolio" },
    featured: [],
    parts: [
      {
        challengeTitle: "Por qué un portfolio",
        challenge:
          "Necesitaba una carta de presentación viva y fácil de compartir: un solo link donde ver trabajos reales, cómo los resolví y qué resultados lograron. Ahorra tiempo, ordena la conversación y sirve como base para marketing.",
        outcomesTitle: "Qué aporta",
        outcomes: [
          "Muestra funcionalidades, stack y demos de cada proyecto.",
          "Los clientes llegan informados a la primera reunión.",
          "Está preparado para sumar casos, testimonios o servicios nuevos.",
          "Mantiene una línea visual y narrativa coherente.",
        ],
      },
    ],
  },
];

export const findProject = (slug) => projects.find((p) => p.slug === slug);

export const featuredImpact = (project) => {
  const rows = project.parts.flatMap((part) => part.impact ?? []);
  return project.featured.map((i) => rows[i]).filter(Boolean);
};

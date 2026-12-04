// Fuente única de contenido de los proyectos.
//
// Campos:
//  - kind: tipo de solución
//  - problem: problema que resuelve (sin cifras ni comparaciones)
//  - features: funcionalidades concretas que existen en el proyecto
//  - concept: si está definido, la portada usa una representación conceptual
//    (diagrama SVG) en lugar de una captura real. Se rotula como tal.
//  - images: capturas reales; la primera es la portada si no hay `concept`
//  - highlight: aparece en la primera fila de la sección de proyectos
//
// Las capturas fueron anonimizadas: sin datos de clientes, contactos ni CUIT.

export const projects = [
  {
    slug: "appHerrajes",
    name: "Gestión de Catálogos y Precios",
    kind: "Software empresarial",
    platform: "Web, también en celular",
    highlight: true,
    problem:
      "Una distribuidora de herrajes maneja miles de productos de muchos proveedores. Mantener los precios al día y encontrar un producto rápido es difícil si la información está repartida en planillas.",
    summary:
      "Aplicación web con catálogo de productos y precios por proveedor. Permite buscar, filtrar y actualizar precios en bloque con vista previa antes de confirmar.",
    features: [
      "Ingreso con usuario y sesión autenticada",
      "Lista de precios con búsqueda por código o descripción",
      "Filtro por proveedor",
      "Actualización de precios por índice, con vista previa y confirmación",
      "Alta de productos desde un formulario",
      "Cotización del dólar visible en el panel",
      "Versión adaptada al celular",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    images: [
      {
        src: "/img/appHerrajes/lista-actualizar.webp",
        width: 1600,
        height: 1000,
        caption: "Actualización de precios: se elige un proveedor y se aplica un índice.",
      },
      {
        src: "/img/appHerrajes/agregar-producto.webp",
        width: 1600,
        height: 1000,
        caption: "Alta de un producto nuevo.",
      },
    ],
    links: { repoPrivate: true },
  },
  {
    slug: "dbDh",
    name: "Sistema Integral de Gestión Empresarial",
    kind: "Software empresarial",
    platform: "Web, también en celular",
    highlight: true,
    problem:
      "En una ferretería industrial, los retiros de mercadería, las cuentas corrientes y la facturación requieren reunir datos de clientes, comprobantes firmados y facturas en distintos lugares.",
    summary:
      "Sistema de gestión interna para clientes, cuentas corrientes y retiros. Los retiros se firman desde el celular mediante un código QR y se unen con la factura en un PDF.",
    features: [
      "Alta y búsqueda de clientes",
      "Cuenta corriente por empresa con retiros pendientes de facturar",
      "Detalle de cada retiro y firma digital desde el celular mediante QR",
      "Generación de PDF del retiro y unión con la factura",
      "Mensajes de WhatsApp a cualquier número",
      "Panel de inicio con pendientes y accesos rápidos",
    ],
    stack: ["React", "Firebase", "jsPDF", "pdf-lib", "signature_pad", "qrcode"],
    images: [
      {
        src: "/img/dbDh/inicio.webp",
        width: 1600,
        height: 1000,
        caption: "Panel de inicio con pendientes de facturar y accesos rápidos.",
      },
      {
        src: "/img/dbDh/cuentas-corrientes.webp",
        width: 1600,
        height: 1000,
        caption: "Cuentas corrientes por empresa. Los nombres de las empresas son de ejemplo.",
      },
    ],
    links: { repoPrivate: true },
  },
  {
    slug: "cotizadorOnline",
    name: "Plataforma Digital de Cotizaciones",
    kind: "Automatización de procesos",
    platform: "Web, también en celular",
    highlight: true,
    problem:
      "Armar cotizaciones a mano lleva tiempo y cada documento puede tener un formato distinto: montos, condiciones de pago, vigencia y entrega.",
    summary:
      "Herramienta para armar una cotización con una plantilla única. Muestra una vista previa del documento y lo exporta en PDF o imagen.",
    features: [
      "Carga de cliente y de productos (cantidad, detalle, medida y precio)",
      "Subtotal, IVA y total calculados automáticamente",
      "Condiciones comerciales: pago, entrega y validez de la oferta",
      "Vista previa del documento antes de enviarlo",
      "Exportación a PDF o JPG",
      "Versión adaptada al celular",
    ],
    stack: ["JavaScript", "HTML", "CSS"],
    images: [
      {
        src: "/img/cotizadorOnline/cotizacion.webp",
        width: 1600,
        height: 1000,
        caption: "Carga de productos y vista previa del documento. Datos de ejemplo.",
      },
    ],
    links: { demo: "https://cotizador-vert.vercel.app/login", repoPrivate: true },
  },
  {
    slug: "wallet",
    name: "Plataforma de Gestión Financiera Personal",
    kind: "Tecnología financiera",
    platform: "Web, también en celular",
    highlight: true,
    problem:
      "Llevar el control de ingresos, gastos y metas de ahorro suele repartirse entre notas y planillas sueltas.",
    summary:
      "Aplicación para registrar movimientos, planificar presupuestos por categoría, definir metas de ahorro y analizar los gastos mes a mes.",
    features: [
      "Registro de movimientos de ingresos y gastos",
      "Presupuestos mensuales por categoría con avance",
      "Metas de ahorro",
      "Análisis comparado con el mes anterior y resumen anual con gráficos",
      "Ajustes de cuenta",
      "Diseño adaptado al celular",
    ],
    stack: ["React", "Vite", "Firebase", "ECharts"],
    images: [
      {
        src: "/img/wallet/presupuestos.webp",
        width: 1600,
        height: 1000,
        caption: "Presupuestos por categoría. Cuenta y datos de demostración.",
      },
      {
        src: "/img/wallet/analisis.webp",
        width: 1600,
        height: 1000,
        caption: "Análisis de ingresos y gastos. Datos de demostración.",
      },
    ],
    links: { demo: "https://wallet-chi-black.vercel.app/" },
  },
  {
    slug: "appVinitec",
    name: "Digitalización de Procesos Vitivinícolas",
    kind: "Digitalización industrial",
    platform: "App móvil y aplicación de escritorio",
    problem:
      "En el fraccionamiento de vino, el registro de operarios se hacía en planillas de papel, que después había que reunir, revisar y cargar.",
    summary:
      "Digitalización de las planillas de operarios para una empresa vitivinícola: una app móvil para cargar datos y firmar, y una aplicación de escritorio para visualizar, descargar y administrar las planillas.",
    features: [
      "App móvil con carga de datos y firma digital",
      "Aplicación de escritorio para ver, descargar y administrar planillas",
      "Sincronización en tiempo real entre ambas aplicaciones",
      "Diseño de maquetas, backend, frontend, pruebas e implementación",
    ],
    stack: ["React Native", "Electron", "Node.js", "Express", "Firebase"],
    concept: "vinitec",
    images: [
      { src: "/img/appVinitec/pantallas/AppVinitec.png", width: 1356, height: 460 },
      { src: "/img/appVinitec/pantallas/AppVinitec2.png", width: 1356, height: 460 },
      { src: "/img/appVinitec/pantallas/AppVinitec1.png", width: 405, height: 604 },
    ],
    links: { repoPrivate: true },
  },
  {
    slug: "appBarberia",
    name: "Gestión Comercial y Fidelización de Clientes",
    kind: "Gestión comercial",
    platform: "Web",
    problem:
      "Una barbería con varias sucursales necesita registrar su caja diaria y darle a sus clientes un programa de puntos, sin depender de registros en papel.",
    summary:
      "Aplicación web para una barbería: libro diario de ventas, panel administrativo y programa de fidelización con puntos y canje de premios.",
    features: [
      "Acumulación automática de puntos por servicio y canje de premios",
      "Libro diario de ventas",
      "Panel administrativo con filtros por fecha",
      "Reportes diarios automáticos para el dueño",
    ],
    stack: ["Node.js", "Express", "Handlebars", "Firebase", "JavaScript"],
    concept: "barberia",
    images: [
      { src: "/img/appBarberia/pantallas/AppBarberia.png", width: 1356, height: 460 },
      { src: "/img/appBarberia/pantallas/AppBarberia1.png", width: 1356, height: 460 },
      { src: "/img/appBarberia/pantallas/AppBarberia2.png", width: 405, height: 519 },
    ],
    links: { demo: "https://god-is-good-c4rw.onrender.com/", repoPrivate: true },
  },
  {
    slug: "consultorDePrecios",
    name: "Catálogo Digital de Maquinaria",
    kind: "Gestión comercial",
    platform: "Web",
    problem:
      "Mostrar precio, características y disponibilidad de cada modelo de maquinaria en un lugar ordenado, en vez de listas sueltas.",
    summary:
      "Catálogo online de maquinaria con precio, ficha técnica e indicador de stock de cada modelo, pensado para el mostrador y para campañas de marketing.",
    features: [
      "Catálogo organizado por categorías",
      "Precio, características e indicador de stock por máquina",
      "Preparado para sumar carrito y pago online",
    ],
    stack: ["Next.js", "Firebase", "JavaScript", "CSS"],
    images: [
      { src: "/img/consultorDePrecios/pantallas/ConsultorDePrecios.png", width: 1356, height: 460 },
      { src: "/img/consultorDePrecios/pantallas/ConsultorDePrecios2.png", width: 1356, height: 460 },
    ],
    links: { repoPrivate: true },
  },
  {
    slug: "portfolio",
    name: "Este portfolio",
    kind: "Proyecto personal",
    platform: "Web",
    problem:
      "Reunir en un solo enlace los proyectos, la formación y la forma de trabajo, para que quien lo visite pueda evaluar el perfil rápidamente.",
    summary:
      "El sitio que estás viendo: landing profesional y portfolio de proyectos, con contenido en un único archivo de datos y páginas de detalle por proyecto.",
    features: [
      "Contenido en archivos de datos, sin tocar componentes para agregar un proyecto",
      "Una página de detalle por proyecto",
      "Responsive y navegable con teclado",
      "Respeta la preferencia de movimiento reducido",
    ],
    stack: ["React", "React Router", "CSS", "Vercel"],
    concept: "portfolio",
    images: [],
    links: {},
  },
];

export const findProject = (slug) => projects.find((p) => p.slug === slug);

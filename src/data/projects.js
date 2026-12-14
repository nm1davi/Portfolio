// Fuente única de contenido de los proyectos.
//
// Campos:
//  - kind: tipo de solución
//  - problem: problema que resuelve (sin cifras ni comparaciones)
//  - features: funcionalidades concretas que existen en el proyecto
//  - concept: si está definido, la portada usa una representación conceptual
//    (diagrama SVG) en lugar de una captura real. Se rotula como tal.
//  - images: capturas reales; la primera es la portada si no hay `concept` ni `cover`
//  - cover: portada propia (cuando la primera captura no sirve de miniatura)
//  - how / note: pasos de funcionamiento y aclaración (opcionales)
//  - gallery: "mixed" muestra la galería en grilla; `full` en una imagen habilita ampliarla
//  - highlight: aparece en la primera fila de la sección de proyectos
//
// Las capturas fueron anonimizadas: sin datos de clientes, contactos ni CUIT.

export const projects = [
  {
    slug: "asistenteLaboral",
    name: "Asistente Inteligente de Oportunidades Laborales",
    kind: "Inteligencia artificial y automatización de procesos",
    platform: "Automatización en servidor propio",
    highlight: true,
    problem:
      "Quien busca trabajo recibe decenas de alertas de empleo por correo, con ofertas repetidas y muchas que no encajan por nivel, ubicación o modalidad. Revisarlas una por una contra el propio perfil lleva tiempo y no siempre se hace con el mismo criterio.",
    summary:
      "Sistema de automatización que lee las alertas de empleo recibidas por correo, las compara con el perfil profesional mediante inteligencia artificial y envía cada día un único informe con las oportunidades más compatibles.",
    how: [
      "Lee las alertas de empleo recibidas por correo y extrae cada oferta.",
      "Elimina duplicados y descarta las que no cumplen las condiciones obligatorias, mediante reglas en código.",
      "Analiza con IA solo las ofertas relevantes, en lotes y con salida estructurada.",
      "Calcula un porcentaje de compatibilidad con pesos configurables y recomienda las que superan el umbral (80 % por defecto).",
      "Envía un único informe diario por correo, legible en el celular.",
    ],
    note: "La decisión de postularse queda siempre en manos del usuario: el sistema no envía currículums ni contacta reclutadores.",
    features: [
      "Lectura y procesamiento automático de alertas de empleo por correo",
      "Análisis semántico de las ofertas con inteligencia artificial",
      "Porcentaje de compatibilidad calculado por código, con pesos y umbral configurables",
      "Sin porcentaje cuando faltan datos: la oferta queda como relevancia preliminar",
      "Preferencias laborales y criterios de evaluación editables desde una planilla",
      "Prevención de duplicados contra el historial completo",
      "Registro histórico de ofertas, informes y consumo",
      "Informe HTML responsive con envío diario programado",
      "Control del consumo de tokens y de los costos operativos",
      "Avisos técnicos de errores dirigidos solo al administrador",
    ],
    stack: ["n8n", "Claude (API de Anthropic)", "JavaScript", "Python", "Gmail API", "Google Sheets API", "HTML y CSS", "Docker"],
    gallery: "mixed",
    cover: {
      src: "/img/asistenteLaboral/procesamiento-ia.webp",
      width: 1600,
      height: 900,
      alt: "Workflow de n8n: filtros por código y análisis con inteligencia artificial",
      caption: "Procesamiento: filtros por código y análisis con IA solo para lo relevante.",
      full: { src: "/img/asistenteLaboral/procesamiento-ia-full.webp", width: 3200, height: 1800 },
    },
    images: [
      {
        src: "/img/asistenteLaboral/arquitectura-workflow.webp",
        width: 1600,
        height: 183,
        alt: "Arquitectura general del workflow de n8n, de la lectura de correos al registro final",
        caption: "Arquitectura general del workflow, en seis etapas. Tocá para ampliarla.",
        full: { src: "/img/asistenteLaboral/arquitectura-workflow-full.webp", width: 6000, height: 686 },
      },
      {
        src: "/img/asistenteLaboral/informe-diario.webp",
        width: 900,
        height: 2095,
        alt: "Informe diario de oportunidades laborales en pantalla de escritorio",
        caption: "Informe diario con oportunidades recomendadas y para revisar. Datos ficticios.",
        full: { src: "/img/asistenteLaboral/informe-diario-full.webp", width: 1800, height: 4191 },
      },
      {
        src: "/img/asistenteLaboral/detalle-compatibilidad.webp",
        width: 1200,
        height: 1034,
        alt: "Detalle de una oportunidad con su porcentaje de compatibilidad, coincidencias y pendientes",
        caption: "Detalle de una oportunidad: compatibilidad, coincidencias y puntos a confirmar. Datos ficticios.",
        full: { src: "/img/asistenteLaboral/detalle-compatibilidad-full.webp", width: 2000, height: 1723 },
      },
      {
        src: "/img/asistenteLaboral/configuracion-parametros.webp",
        width: 1400,
        height: 896,
        alt: "Planilla de configuración con umbral, pesos y límites del sistema",
        caption: "Configuración centralizada de umbrales, pesos y límites. Datos ficticios.",
        full: { src: "/img/asistenteLaboral/configuracion-parametros-full.webp", width: 3000, height: 1920 },
      },
      {
        src: "/img/asistenteLaboral/informe-movil.webp",
        width: 585,
        height: 1266,
        alt: "Informe diario visto en un teléfono móvil",
        caption: "El mismo informe en el celular. Datos ficticios.",
        full: { src: "/img/asistenteLaboral/informe-movil-full.webp", width: 1170, height: 2532 },
      },
      {
        src: "/img/asistenteLaboral/registro-oportunidades.webp",
        width: 1600,
        height: 467,
        alt: "Registro de oportunidades con su estado y motivo",
        caption: "Seguimiento: cada oferta queda registrada con su estado y motivo. Datos ficticios.",
        full: { src: "/img/asistenteLaboral/registro-oportunidades-full.webp", width: 3200, height: 933 },
      },
    ],
    links: {},
  },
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
    slug: "appBarberia",
    name: "Gestión Comercial y Fidelización de Clientes",
    kind: "Gestión comercial",
    platform: "Web, también en celular",
    highlight: true,
    problem:
      "Una barbería con varias sucursales necesita registrar su caja diaria y darle a sus clientes un programa de puntos, sin depender de registros en papel ni de cuentas manuales que generan discusiones en el mostrador.",
    summary:
      "Aplicación web para barberías: registro de ventas, libro diario, gestión de clientes, programa de fidelización con canje de premios y un panel administrativo. Esta es la versión de demostración, con datos ficticios, de un sistema que la barbería usa a diario.",
    features: [
      "Panel administrativo con ventas del día, evolución de 30 días y rendimiento por sucursal",
      "Registro de ventas con búsqueda de cliente por DNI y puntos sumados automáticamente",
      "Canje de premios con validación de saldo y confirmación en pantalla",
      "Libro diario con filtros por fecha, sucursal y medio de pago, y exportación a CSV",
      "Ficha de cada cliente con saldo, progreso e historial de movimientos",
      "Roles diferenciados: administración, barbero y cliente",
      "Portal del cliente pensado para el celular",
      "Pruebas automatizadas de la lógica de negocio",
    ],
    stack: ["Node.js", "Express", "Handlebars", "JavaScript", "CSS"],
    gallery: "mixed",
    cover: {
      src: "/img/appBarberia/panel-administrativo.webp",
      width: 1600,
      height: 1018,
      alt: "Panel administrativo con indicadores de ventas, gráfico de evolución y actividad reciente",
      caption: "Panel administrativo. Datos ficticios.",
      full: { src: "/img/appBarberia/panel-administrativo-full.webp", width: 1920, height: 1221 },
    },
    images: [
      {
        src: "/img/appBarberia/registro-ventas.webp",
        width: 1600,
        height: 900,
        alt: "Registro de una venta con resumen de precio y puntos",
        caption: "Registro de venta: el cliente se busca por DNI y se ve el resumen antes de confirmar. Datos ficticios.",
        full: { src: "/img/appBarberia/registro-ventas-full.webp", width: 1920, height: 1080 },
      },
      {
        src: "/img/appBarberia/detalle-cliente.webp",
        width: 1600,
        height: 900,
        alt: "Ficha de un cliente con saldo de puntos e historial",
        caption: "Ficha de cliente: saldo, progreso hacia el próximo premio e historial. Datos ficticios.",
        full: { src: "/img/appBarberia/detalle-cliente-full.webp", width: 1920, height: 1080 },
      },
      {
        src: "/img/appBarberia/canje-recompensas.webp",
        width: 1600,
        height: 1045,
        alt: "Canje de puntos con catálogo de premios",
        caption: "Canje de premios con el saldo antes y después de la operación. Datos ficticios.",
        full: { src: "/img/appBarberia/canje-recompensas-full.webp", width: 1920, height: 1254 },
      },
      {
        src: "/img/appBarberia/libro-diario.webp",
        width: 1600,
        height: 1193,
        alt: "Libro diario con resumen de caja y detalle de operaciones",
        caption: "Libro diario con filtros, resumen de caja y detalle de operaciones. Datos ficticios.",
        full: { src: "/img/appBarberia/libro-diario-full.webp", width: 1920, height: 1432 },
      },
      {
        src: "/img/appBarberia/portal-cliente-movil.webp",
        width: 585,
        height: 1266,
        alt: "Portal del cliente en el celular con saldo y progreso",
        caption: "Portal del cliente en el celular. Datos ficticios.",
        full: { src: "/img/appBarberia/portal-cliente-movil-full.webp", width: 780, height: 1688 },
      },
      {
        src: "/img/appBarberia/premios-movil.webp",
        width: 585,
        height: 1266,
        alt: "Premios del portal del cliente, con disponibilidad según el saldo",
        caption: "Premios disponibles según el saldo del cliente. Datos ficticios.",
        full: { src: "/img/appBarberia/premios-movil-full.webp", width: 780, height: 1688 },
      },
    ],
    links: { code: "https://github.com/nm1davi/barber-management-v2" },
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

<div align="center">

<img src="public/icon-192.png" alt="Monograma ND" width="72" height="72" />

# Nicolas Davi · Portfolio

**Reemplazo planillas de papel por software que el equipo usa todos los días.**

Técnico Superior en Programación y Licenciado en Robótica e Inteligencia Artificial.
Desarrollo apps, automatizo sistemas y construyo prototipos para bodegas, comercios y pymes.

[**Ver el sitio en vivo**](https://portfolio-dun-seven-zlz1oogsgp.vercel.app/) &nbsp;·&nbsp;
[LinkedIn](https://www.linkedin.com/in/nicolas-davi) &nbsp;·&nbsp;
[GitHub](https://github.com/nm1davi)

![React](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)
![React Router](https://img.shields.io/badge/React_Router-7-20232a?logo=reactrouter&logoColor=f44250)
![CSS](https://img.shields.io/badge/CSS-puro-20232a?logo=css3&logoColor=2965f1)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-20232a?logo=vercel&logoColor=white)

<br />

<img src="public/img/portfolio/pantallas/PortfolioNuevo.png" alt="Portada del portfolio: titular y planilla de resultados antes y ahora" width="860" />

</div>

---

## Sobre el sitio

Este portfolio muestra **casos reales con resultados medibles**, no solo una lista de tecnologías.
Cada proyecto cuenta qué problema tenía el negocio, qué construí y qué cambió después, con el
formato de una planilla corregida: el valor de antes tachado y el de ahora en azul.

| Indicador | Antes | Ahora |
| --- | --- | --- |
| Conciliación con bodega · *App Vinitec* | ~~Días~~ | **Horas** |
| Actualizar precios de un proveedor · *App Herrajes* | ~~Horas~~ | **Minutos** |
| Cierre de caja de tres sucursales · *App Barbería* | ~~Fotos y cálculo manual~~ | **Tablero en línea** |

## Proyectos incluidos

| Proyecto | Rubro | Plataforma | Qué hace |
| --- | --- | --- | --- |
| **App Vinitec** | Fraccionamiento móvil de vino | Escritorio y tablet | Planillas digitales conciliadas con la bodega en el día. |
| **App Herrajes** | Venta de herrajes | Escritorio | Catálogo con búsqueda rápida y precios por proveedor al instante. |
| **App Barbería** | Barbería con tres sucursales | Web | Libro diario digital y programa de puntos. |
| **Cotizador Online** | Ferretería industrial | Web | Cotizaciones digitales listas para enviar en PDF o imagen. |
| **Consultor de Precios** | Venta de maquinaria | Web | Catálogo online con precio, ficha técnica y stock. |
| **Este portfolio** | Proyecto personal | Web | El sitio que estás viendo. |

<div align="center">
<img src="public/img/portfolio/pantallas/PortfolioNuevo1.png" alt="Página de detalle de un proyecto con la captura dentro de una notebook" width="860" />
</div>

## Características

- **Diseño propio en tema oscuro**: azul pizarra, azul birome como único acento y tipografía
  Schibsted Grotesk. Una sola animación: los valores viejos se tachan al cargar la portada.
- **Contenido basado en datos**: todos los proyectos viven en un único archivo
  ([`src/data/projects.js`](src/data/projects.js)) y una sola página de detalle los muestra.
- **Capturas en dispositivos dibujados con CSS**: notebook para apps web y de escritorio,
  tablet para apps móviles, sin imágenes de marcos.
- **Responsive y accesible**: funciona desde 375 px, navegación por teclado con foco visible,
  enlace para saltar al contenido y respeto de `prefers-reduced-motion`.
- **Liviano**: sin librerías de UI ni íconos; el CSS completo pesa unos 4 KB comprimido.
- **SEO y redes**: sitio en español, descripción, título por página y vista previa al
  compartir el enlace.

## Stack

| Área | Tecnologías |
| --- | --- |
| Interfaz | React 19, React Router 7, CSS puro |
| Herramientas | Create React App, Git, Notion, Illustrator |
| Deploy | Vercel (cada push a `main` se publica solo) |

## Estructura

```text
src/
├── data/
│   ├── projects.js      # Contenido de cada proyecto: textos, capturas, resultados, links
│   └── profile.js       # Datos personales, pasos de trabajo y tecnologías
├── components/
│   ├── Layout.jsx       # Encabezado, pie y scroll entre secciones
│   ├── Ledger.jsx       # Planilla "antes / ahora"
│   └── Screen.jsx       # Marco de notebook o tablet para las capturas
├── pages/
│   ├── Home.jsx         # Portada: presentación, proyectos, cómo trabajo, contacto
│   ├── ProjectPage.jsx  # Detalle de cada proyecto (/:slug)
│   └── NotFound.jsx     # Página 404
├── hooks/
│   └── useDocumentTitle.js
└── styles.css           # Tokens de color y tipografía + estilos del sitio
```

## Agregar un proyecto nuevo

1. Guardá las capturas en `public/img/<proyecto>/pantallas/`.
2. Sumá un objeto al array de [`src/data/projects.js`](src/data/projects.js):

```js
{
  slug: "miProyecto",                 // la URL queda en /miProyecto
  name: "Mi Proyecto",
  context: "Rubro del cliente",
  platform: "Web",
  tagline: "Una línea que explique qué hace.",
  summary: "Descripción un poco más larga para la página de detalle.",
  stack: ["React", "Node.js"],
  images: [
    { src: "/img/miProyecto/pantallas/Inicio.png", device: "desktop", width: 1440, height: 900 },
  ],
  links: { demo: "https://...", code: "https://github.com/..." },
  featured: [0],                      // qué resultado se muestra en la portada
  parts: [
    {
      challenge: "Qué problema tenía el negocio.",
      approach: "Qué construí.",
      impact: [{ what: "Tiempo de respuesta", before: "Horas", after: "Minutos" }],
    },
  ],
}
```

No hace falta tocar componentes ni rutas: el proyecto aparece en la portada y tiene su
propia página automáticamente.

## Correr el proyecto

```bash
npm install
npm start        # desarrollo en http://localhost:3000
npm run build    # build de producción en /build
```

## Contacto

¿Tu equipo todavía trabaja con planillas? Escribime por
[LinkedIn](https://www.linkedin.com/in/nicolas-davi) o mirá más código en
[GitHub](https://github.com/nm1davi).

<div align="center">
<sub>© Nicolas Davi</sub>
</div>

<div align="center">

<img src="public/icon-192.png" alt="Isotipo: red neuronal con el nodo de salida en naranja" width="72" height="72" />

# Nicolás Davi · Portfolio

**Transformo desafíos reales en soluciones tecnológicas.**

Desarrollo software, automatizo procesos y conecto la tecnología con necesidades reales.
Técnico Superior en Programación y estudiante del último año de la Licenciatura en Robótica e Inteligencia Artificial.

[LinkedIn](https://www.linkedin.com/in/nicolas-davi) &nbsp;·&nbsp;
[GitHub](https://github.com/nm1davi)

![React](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)
![React Router](https://img.shields.io/badge/React_Router-7-20232a?logo=reactrouter&logoColor=f44250)
![CSS](https://img.shields.io/badge/CSS-puro-20232a?logo=css3&logoColor=e86a33)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-20232a?logo=vercel&logoColor=white)

</div>

---

## Sobre el sitio

Landing profesional y portfolio de proyectos. La identidad gráfica parte de una red neuronal dibujada en SVG
(nodos y conexiones) sobre negro y grises, con un único acento naranja.

Secciones: inicio, sobre mí, soluciones (desarrollo de software, automatización y digitalización, robótica e IA),
proyectos, cómo trabajo, tecnologías, formación y contacto. Cada proyecto tiene su página de detalle en `/:slug`.

Criterios de contenido:

- Solo se muestran tecnologías, formación y proyectos que se pueden respaldar.
- Sin métricas ni comparaciones de antes y después.
- Las capturas usan datos de ejemplo y las copias publicadas están anonimizadas.
- Los proyectos sin captura pública se representan con diagramas rotulados como *Representación conceptual*.

## Proyectos incluidos

Ocho proyectos: gestión de catálogos y precios, gestión empresarial, cotizaciones, finanzas personales, digitalización de procesos vitivinícolas, gestión comercial y fidelización, un asistente de oportunidades laborales con IA y este portfolio.

## Estructura

```text
src/
├── data/
│   ├── projects.js      # Proyectos: tipo, problema, funcionalidades, stack, capturas, enlaces
│   └── profile.js       # Datos personales, áreas, proceso, tecnologías y formación
├── components/
│   ├── Layout.jsx       # Encabezado, pie y scroll entre secciones
│   ├── NeuralNet.jsx    # Red neuronal en SVG (elemento gráfico central)
│   ├── Concept.jsx      # Diagramas conceptuales de proyectos
│   └── Frame.jsx        # Marco uniforme para capturas
├── pages/
│   ├── Home.jsx         # Landing
│   ├── ProjectPage.jsx  # Detalle de cada proyecto
│   └── NotFound.jsx
├── hooks/useDocumentTitle.js
└── styles.css           # Variables de color y tipografía, y estilos del sitio
```

## Agregar un proyecto

1. Guardá las capturas optimizadas (WebP) en `public/img/<proyecto>/`, sin datos personales ni de clientes.
2. Sumá un objeto a [`src/data/projects.js`](src/data/projects.js) con `slug`, `name`, `kind`, `problem`, `summary`,
   `features`, `stack`, `images` y `links`. Usá `highlight: true` para destacarlo en la portada.

## Correr el proyecto

```bash
npm install
npm start        # desarrollo en http://localhost:3000
npm run build    # build de producción en /build
```

<div align="center">
<sub>© Nicolás Davi</sub>
</div>

import type { Translation } from "@/content/i18n/types";

export const es: Translation = {
  ui: {
    nav: { home: "Inicio", projects: "Proyectos" },
    language: { label: "Cambiar idioma" },
    profileLinks: { email: "Correo" },
    copy: { action: "Copiar correo", done: "¡Copiado!", label: "Copiar dirección de correo" },
    copyCode: { action: "Copiar código", done: "¡Copiado!" },
    sections: {
      about: { label: "sobre mí", title: "Sobre mí" },
      experience: { label: "experiencia", title: "Experiencia" },
      "featured-projects": { label: "proyectos", title: "Proyectos destacados" },
      "tech-stack": { label: "stack", title: "Tecnologías" },
    },
    home: {
      about: "sobre mí",
      currently: "actualmente",
      experience: "experiencia",
      current: "actual",
      latestArticles: "últimos artículos",
      allArticles: "todos los artículos",
      featuredProjects: "proyectos destacados",
      allProjects: "ver todos los proyectos",
      techStack: "tecnologías",
      showMore: "ver más",
      showLess: "ver menos",
    },
    present: "actualidad",
    projects: {
      title: "Proyectos",
      metaTitle: "Mis proyectos",
      description: "Una colección de lo que he construido: aplicaciones full-stack, experimentos y proyectos paralelos.",
      core: "hechos para durar",
      side: "proyectos paralelos",
      back: "Volver a los proyectos",
      source: "Código",
      sourceLabel: "Código fuente en GitHub",
      live: "Ver sitio",
      liveLabel: "Abrir el sitio publicado",
      preview: "vista previa",
      stack: "tecnologías",
      workStack: "tecnologías con las que trabajé",
      points: "puntos clave",
      workedOn: "en qué trabajé",
      learned: "qué aprendí",
      openSite: "Abrir el sitio en una pestaña nueva:",
      screenshot: "Captura de pantalla de",
    },
    articles: {
      title: "Artículos",
      metaTitle: "Notas de ingeniería de software",
      description: "Notas sobre ingeniería frontend, arquitectura y automatización.",
      empty: "Todavía no hay artículos publicados.",
      filter: "Filtrar artículos",
      all: "todos",
      series: "serie",
      count: "artículos",
      back: "Volver a los artículos",
      more: "Más artículos",
      previous: "anterior",
      next: "siguiente",
      moreIn: "más en",
      onThisPage: "en esta página",
    },
    search: {
      button: "Buscar",
      title: "Buscar en el sitio",
      input: "Buscar páginas, secciones y contenido",
      placeholder: "Buscar artículos, proyectos y páginas…",
      results: "Resultados",
      empty: "sin resultados para",
      move: "mover",
      open: "abrir",
      close: "cerrar",
      home: "inicio",
      allArticles: "todos los artículos, series y categorías",
      built: "lo que he construido",
      seriesSuffix: "serie",
      inOrder: "artículos en orden de lectura",
      groups: {
        pages: "páginas",
        sections: "secciones",
        articles: "artículos",
        projects: "proyectos",
        experience: "experiencia",
        links: "enlaces",
        content: "en artículos y proyectos",
      },
    },
    backToTop: "Volver arriba",
    footer: { builtBy: "Creado por", basedOn: "diseño basado en" },
  },
  site: {
    description: "Ingeniero de Software Frontend especializado en React, Next.js y TypeScript, que crea aplicaciones web y móviles fiables y escalables.",
  },
  profile: {
    role: "Ingeniero de Software Frontend",
    slogan: "React, Next.js, TypeScript · Florianópolis, Brasil",
    about:
      "Ingeniero de Software Frontend con más de 4 años de experiencia construyendo, modernizando y escalando aplicaciones web en React, Next.js y TypeScript, convirtiendo requisitos complejos de producto en interfaces fiables y fáciles de mantener.\n\nEn Audiency Brasil (una plataforma para anunciantes, artistas y emisoras), combino la entrega práctica en frontend y móvil con el liderazgo técnico de un equipo ágil de hasta 3 ingenieros. También trabajo en todo el stack con Node.js, Python, APIs REST, bases de datos y automatización de flujos, y participo activamente como organizador y ponente en Python Floripa.",
    currently: [
      "Construyendo y modernizando aplicaciones web y móviles en **Audiency Brasil**, con el liderazgo técnico de un equipo de hasta 3 ingenieros.",
      "Estudiando **Ciberseguridad (AppSec y Desarrollo Seguro)** en UNINTER (inicio en nov. 2026).",
      "Explorando la IA aplicada: **LLMs, agentes de IA, RAG, integraciones de herramientas y automatización con n8n**.",
      "Organizando y dando charlas en **Python Floripa**.",
    ],
  },
  experiences: [
    {
      positions: [
        {
          title: "Ingeniero de Software Frontend",
          description:
            "Construyo, modernizo y mantengo aplicaciones web y móviles en Audiency Brasil, una plataforma que conecta anunciantes, artistas y emisoras, con el liderazgo técnico de un equipo de hasta 3 ingenieros.\n\n- **Reducción de tickets:** Lideré mejoras de estabilidad y calidad de entrega en el frontend, reduciendo los tickets de soporte de 2–3 por día a ~2 por semana (una caída de más del 80%, con semanas de 5 días).\n- **Modernización de código heredado:** Impulsé la migración de bases antiguas en JavaScript a TypeScript, mejorando el tipado, la previsibilidad y el mantenimiento.\n- **Migración de la capa de datos:** Planifiqué y ejecuté la migración de la comunicación con la API de GraphQL a REST, simplificando la caché, el manejo de errores y el rendimiento.\n- **Desarrollo móvil:** Creé y evolucioné funcionalidades multiplataforma con React Native, manteniendo la coherencia visual y funcional con la web.\n- **Liderazgo técnico:** Coordiné hasta 3 ingenieros con revisiones de código, división de tareas, mentoría y alineación con producto.\n- **Automatización de flujos:** Diseñé y desplegué automatizaciones internas con n8n para integrar herramientas del equipo y agilizar rutinas.",
        },
      ],
    },
    {
      positions: [
        {
          title: "Ingeniero de Software Frontend (Prácticas)",
          description:
            "Desarrollé y mejoré interfaces responsivas para un CRM web en un entorno ágil. Creé componentes reutilizables e integré APIs REST para los flujos diarios de gestión de clientes.",
        },
      ],
    },
    {
      positions: [
        {
          title: "Ingeniero de Software Frontend (Freelance)",
          description:
            "Mi primer trabajo freelance en frontend: interfaces en React, estilos de pantallas y funcionalidades alineadas con el producto para una aplicación web de lectura de facturas electrónicas (NF-e).",
        },
      ],
    },
    {
      positions: [
        {
          title: "Representante de Atención al Cliente",
          description:
            "Atendí solicitudes de clientes y resolví incidencias con eficiencia, desarrollando habilidades de comunicación y resolución de problemas antes de pasar a la ingeniería de software.",
        },
      ],
    },
    {
      positions: [
        {
          title: "Instructor de Informática",
          description:
            "Impartí cursos de fundamentos de computación (Microsoft Office) y gestión financiera, mientras colaboraba en primeros proyectos web que iniciaron mi carrera en software.",
        },
      ],
    },
    {
      positions: [
        {
          title: "Coordinador de Medios, Organizador y Ponente (Voluntario)",
          description:
            "Organizador, ponente y colaborador de medios visuales de la comunidad Python Floripa: creo piezas y material de difusión, apoyo la logística de los eventos y doy charlas en los encuentros locales.",
        },
      ],
    },
    {
      company: "Formación",
      positions: [
        { title: "Tecnólogo en Ciberseguridad (AppSec y Desarrollo Seguro) | UNINTER", description: "" },
        { title: "Bootcamp de Desarrollo Web Full-Stack | Trybe", description: "" },
        { title: "Tecnólogo en Tecnologías de la Información | Universidade Paulista (UNIP)", description: "" },
      ],
    },
  ],
  projects: {
    "audiency-platform": {
      role: "Ingeniero de Software Frontend y Tech Lead",
      description: "Plataforma web y móvil para anunciantes, artistas y emisoras de radio y TV en todo Brasil.",
      points: ["**Más del 80% de reducción** en los tickets de soporte del frontend (de 2–3/día a ~2/semana).", "Modernización de **JavaScript a TypeScript**.", "Migración de API de **GraphQL a REST**.", "Liderazgo técnico de un equipo de hasta 3 ingenieros."],
      workedOn: ["Arquitectura y estabilidad del frontend.", "Refactorización a TypeScript.", "Migración de la capa de API a REST.", "Funcionalidades móviles en React Native.", "Automatizaciones internas con n8n.", "Revisiones de código y mentoría."],
      learned: ["Equilibrar la modernización del código heredado con la entrega continua.", "Reducir la fricción operativa con capas de estado y API previsibles.", "Liderar un equipo de ingeniería reducido."],
    },
    "python-floripa": {
      role: "Desarrollador Frontend y Organizador de la comunidad",
      description: "Plataforma web oficial de la comunidad de desarrolladores Python Floripa, en Florianópolis, Brasil.",
      points: ["Presenta la comunidad, sus valores y sus miembros.", "Mantiene a los miembros al día sobre los próximos eventos.", "Publica el Juramento de Turing, el compromiso de la comunidad con la inclusión y el respeto.", "Ofrece a los visitantes un canal de contacto con la organización."],
      workedOn: ["Aplicación Next.js con componentes reutilizables, hooks propios y rutas de API.", "Tipado estático con TypeScript y estilos con Tailwind CSS."],
      learned: [],
    },
    "lumina-creative": {
      role: "Desarrollador Full-Stack",
      description: "Aplicación web conceptual para una agencia, hecha con Next.js App Router, Server Actions y Supabase PostgreSQL.",
      points: ["Datos del portafolio obtenidos en el servidor desde una base **Supabase (PostgreSQL)**.", "Formulario de contacto gestionado con **Server Actions**, guardando leads sin rutas de API.", "Diseño responsivo, mobile-first, con menú lateral animado."],
      workedOn: ["Arquitectura tipo CMS para gestionar el portafolio de forma dinámica.", "Captación de leads mediante el formulario de contacto.", "Interfaz responsiva con tipado estricto en TypeScript."],
      learned: [],
    },
    "task-master": {
      role: "Desarrollador Frontend",
      description: "Landing page interactiva, con motion design, para un concepto de SaaS de gestión de tareas asistido por IA.",
      points: ["Sección de funcionalidades en Bento Grid responsivo.", "Sección de precios con selector mensual/anual.", "Animaciones de entrada y microinteracciones suaves."],
      workedOn: ["Interfaz en modo oscuro con glassmorphism y degradados.", "Menú lateral mobile-first.", "Optimización de meta tags y Core Web Vitals."],
      learned: [],
    },
    "admin-dash": {
      role: "Desarrollador Frontend",
      description: "Panel de administración moderno con Next.js 16, tablas de datos, gráficos interactivos y formularios validados por esquema.",
      points: ["Tablas de datos con TanStack Table.", "Gráficos interactivos con Recharts.", "Formularios validados con React Hook Form y Zod."],
      workedOn: ["Interfaz del panel con Tailwind CSS y Radix UI."],
      learned: [],
    },
    "financial-control": {
      role: "Desarrollador Móvil",
      description: "Aplicación móvil de control de finanzas personales hecha con Flutter y Dart.",
      points: ["Resumen del saldo total.", "Control de ingresos y gastos.", "Registro de transacciones financieras."],
      workedOn: ["App Flutter con interfaz Material Design 3."],
      learned: [],
    },
  },
  categories: {
    Languages: "Lenguajes",
    Frontend: "Frontend",
    "Mobile & Desktop": "Móvil y escritorio",
    "Backend & APIs": "Backend y APIs",
    Databases: "Bases de datos",
    "DevOps, Testing & Automation": "DevOps, pruebas y automatización",
    "AI & Security": "IA y seguridad",
  },
  terms: {
    "Customer Support": "Atención al cliente",
    Troubleshooting: "Resolución de incidencias",
    Communication: "Comunicación",
    Teaching: "Docencia",
    "IT Fundamentals": "Fundamentos de TI",
    "Web Basics": "Fundamentos web",
    "Community Building": "Creación de comunidad",
    "Public Speaking": "Charlas",
    "Event Organization": "Organización de eventos",
    "Visual Design": "Diseño visual",
    Cybersecurity: "Ciberseguridad",
    "Secure Development": "Desarrollo seguro",
    "Information Technology": "Tecnologías de la Información",
    "Software Fundamentals": "Fundamentos de software",
    Agile: "Ágil",
    "Automated Testing": "Pruebas automatizadas",
    "LLMs & AI Agents": "LLMs y agentes de IA",
    "Workflow Automation": "Automatización de flujos",
    "AppSec / Cybersecurity": "AppSec / Ciberseguridad",
  },
};

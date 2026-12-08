export type ProjectCategory = 'Astro & Web' | 'React & TypeScript' | 'FullStack';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  category: ProjectCategory;
  year: string;
  featured?: boolean;
  isNew?: boolean;
  image: string;
  fallbackImage?: string;
  imageAlt: string;
  technologies: string[];
  highlights: string[];
  liveUrl: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'fpc27',
    title: 'FPC27 · Familia al Pie de la Cruz',
    subtitle: 'Web oficial de evento masivo en Madrid',
    summary:
      'Plataforma para el encuentro de Viernes Santo 2027 en el Palacio Vistalegre Arena con cuenta atrás en vivo, testimonios, guía de transporte e inscripción.',
    category: 'Astro & Web',
    year: '2026',
    featured: true,
    isNew: true,
    image: '/img/fpc27.png',
    imageAlt: 'Portada web de FPC27 La Familia al Pie de la Cruz con cuenta atrás y Palacio Vistalegre',
    technologies: ['Astro', 'View Transitions', 'Tailwind CSS', 'TypeScript'],
    highlights: [
      'Cuenta atrás en tiempo real sincronizada con zona horaria de Madrid',
      'Guía interactiva de acceso en Metro, EMT y aparcamiento en Vistalegre',
      'Integración directa con Google Calendar, mapas y formulario de inscripción',
    ],
    liveUrl: 'https://fpc27-familia-al-pie-de-la-cruz.netlify.app/',
  },
  {
    id: 'alex-ruiz-origen',
    title: 'Alex Ruiz · ORIGEN',
    subtitle: 'Experiencia web y reproductor de álbum debut',
    summary:
      'Sitio oficial del álbum debut ORIGEN con reproductor web interactivo de 19 pistas, disco giratorio, filtros por temática y letras integradas.',
    category: 'React & TypeScript',
    year: '2026',
    featured: true,
    isNew: true,
    image: '/img/alex-ruiz-origen.png',
    imageAlt: 'Interfaz del álbum debut ORIGEN de Alex Ruiz con reproductor de audio y portada editorial',
    technologies: ['JavaScript', 'Web Audio', 'CSS3', 'Responsive UI'],
    highlights: [
      'Reproductor persistente con disco giratorio, cola de 19 pistas y favoritos',
      'Buscador instantáneo y filtros por temática (Adoración, Promesa, Sanidad)',
      'Vista sincronizada de letras oficiales y enlaces a plataformas de streaming',
    ],
    liveUrl: 'https://alex-ruiz-origen.netlify.app/',
  },
  {
    id: 'fje-espana',
    title: 'FJE · Fuerza Joven España',
    subtitle: 'Portal nacional juvenil multitemático',
    summary:
      'Web nacional con 7 sub-proyectos que transforman dinámicamente el color del sitio, sección de noticias filtrables y captación de voluntarios.',
    category: 'Astro & Web',
    year: '2026',
    featured: true,
    isNew: true,
    image: '/img/fje-espana.png',
    imageAlt: 'Portada de Fuerza Joven España mostrando sus siete proyectos juveniles y noticias',
    technologies: ['Astro', 'View Transitions', 'CSS Tokens', 'TypeScript'],
    highlights: [
      'Sistema de tematización dinámica: cada uno de los 7 proyectos adapta la paleta',
      'Módulo de noticias con filtrado por proyecto y navegación con View Transitions',
      'Formulario de inscripción con selección visual de proyecto',
    ],
    liveUrl: 'https://fje-espana.netlify.app/',
  },
  {
    id: 'pupilo-parfums',
    title: 'Pupilo Parfums',
    subtitle: 'Catálogo de alta perfumería árabe y nicho',
    summary:
      'Experiencia de compra boutique orientada a conversión por WhatsApp con navegación por sensaciones, pirámide olfativa y asesoría VIP.',
    category: 'Astro & Web',
    year: '2026',
    featured: true,
    isNew: true,
    image: '/img/pupilo-parfums.png',
    imageAlt: 'Catálogo de Pupilo Parfums con frascos de perfumería nicho y guía de familias olfativas',
    technologies: ['Astro', 'View Transitions', 'Tailwind CSS', 'WhatsApp UX'],
    highlights: [
      'Exploración guiada por sensaciones olfativas sin tecnicismos innecesarios',
      'Fichas con duración, estela, pirámide de notas y pedido directo P2P',
      'Cuestionario interactivo de asesoría olfativa en 1 minuto',
    ],
    liveUrl: 'https://pupilo-parfums.netlify.app/',
  },
  {
    id: 'guitarla',
    title: 'GuitarLA',
    subtitle: 'E-commerce musical con gestión de estado tipada',
    summary:
      'Tienda online con carrito de compras persistente, cálculo automático de totales y arquitectura de estado con React useReducer y TypeScript.',
    category: 'React & TypeScript',
    year: '2025',
    image: '/img/guitarla.webp',
    fallbackImage: '/img/guitarla.png',
    imageAlt: 'Tienda online GuitarLA con catálogo de guitarras y carrito lateral',
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'useReducer'],
    highlights: [
      'Gestión de estado predecible mediante useReducer y acciones tipadas',
      'Persistencia automática del carrito en LocalStorage',
      'Interfaz adaptable optimizada para compra rápida',
    ],
    liveUrl: 'https://guitarla-reducer-efrain.netlify.app/',
  },
  {
    id: 'calories-tracker',
    title: 'Calculador de Calorías',
    subtitle: 'Seguimiento energético en tiempo real',
    summary:
      'Aplicación para registrar comidas y rutinas de ejercicio con balance calórico instantáneo, edición de registros y resumen visual.',
    category: 'React & TypeScript',
    year: '2025',
    image: '/img/calories.webp',
    fallbackImage: '/img/calories.png',
    imageAlt: 'Panel del Calculador de Calorías mostrando balance entre calorías consumidas y quemadas',
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'LocalStorage'],
    highlights: [
      'Balance dinámico entre calorías ingeridas y actividad física',
      'Edición y eliminación reactiva de actividades sin recargas',
      'Tipado estricto en TypeScript para evitar inconsistencias de estado',
    ],
    liveUrl: 'https://calories-tracker-reducer-efrain.netlify.app/',
  },
  {
    id: 'appsalon',
    title: 'App Salon',
    subtitle: 'Sistema de reservas FullStack con PHP y MySQL',
    summary:
      'Aplicación de gestión de citas para barbería con registro y autenticación de usuarios, selección de servicios y base de datos relacional.',
    category: 'FullStack',
    year: '2025',
    image: '/img/appsalon.webp',
    fallbackImage: '/img/appsalon.png',
    imageAlt: 'Aplicación App Salon para reservar citas en barbería con autenticación de usuarios',
    technologies: ['PHP', 'MySQL', 'JavaScript', 'HTML5', 'CSS3'],
    highlights: [
      'Registro, inicio de sesión y gestión de citas con backend en PHP',
      'Persistencia relacional en MySQL con modelo de usuarios y servicios',
      'Flujo paso a paso de reserva con validación cliente y servidor',
    ],
    liveUrl: 'https://efradate.infinityfree.me/',
  },
  {
    id: 'propinas-js',
    title: 'PropinasJS',
    subtitle: 'Calculadora de órdenes y propinas para hostelería',
    summary:
      'Herramienta ágil para gestionar comandas, aplicar porcentajes de propina y calcular cuentas finales al instante.',
    category: 'React & TypeScript',
    year: '2025',
    image: '/img/propinas.webp',
    fallbackImage: '/img/propinas.png',
    imageAlt: 'Interfaz de PropinasJS con menú interactivo y desglose de consumo y propina',
    technologies: ['React', 'Tailwind CSS', 'LocalStorage'],
    highlights: [
      'Cálculo reactivo de subtotales, porcentaje de propina y total a pagar',
      'Componentes reutilizables y flujo rápido pensado para servicio en sala',
      'Persistencia local para conservar el estado de la orden',
    ],
    liveUrl: 'https://propinas-efrain.netlify.app/',
  },
  {
    id: 'techno-festival',
    title: 'Techno & EDM Festival',
    subtitle: 'Landing interactiva de evento musical',
    summary:
      'Sitio web principal para festival de música electrónica con lineup, galería multimedia, sección de entradas y estilos modulares en SASS.',
    category: 'Astro & Web',
    year: '2024',
    image: '/img/techno.webp',
    fallbackImage: '/img/techno.png',
    imageAlt: 'Portada de Techno & EDM Festival con escenario nocturno y programación musical',
    technologies: ['HTML5', 'SASS', 'CSS3', 'JavaScript'],
    highlights: [
      'Arquitectura CSS escalable compilada con preprocesador SASS',
      'Galería multimedia interactiva con vista ampliada',
      'Activos optimizados en formato WebP para carga rápida',
    ],
    liveUrl: 'https://festival-efrain.netlify.app/',
  },
  {
    id: 'blog-cafe',
    title: 'Blog de Café',
    subtitle: 'Portal editorial y cursos de café de especialidad',
    summary:
      'Plataforma editorial con artículos, talleres y recetas de café diseñada con HTML5 semántico y rendimiento optimizado.',
    category: 'Astro & Web',
    year: '2024',
    image: '/img/blogcafe.webp',
    fallbackImage: '/img/blogcafe.png',
    imageAlt: 'Portada del Blog de Café con artículos destacados y sección de cursos',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    highlights: [
      'Maquetación semántica y tipografía optimizada para lectura prolongada',
      'Diseño responsive limpio en móvil, tablet y escritorio',
      'Carga diferida de imágenes y navegación multipágina',
    ],
    liveUrl: 'https://blogcafe-ef.netlify.app/',
  },
];

export const PROJECT_CATEGORIES: ('Todos' | ProjectCategory)[] = [
  'Todos',
  'Astro & Web',
  'React & TypeScript',
  'FullStack',
];

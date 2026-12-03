export interface ProjectFilterOption {
  readonly id: string;
  readonly label: string;
  readonly count: string;
}

export interface ArchLayerItem {
  readonly idx: string;
  readonly title: string;
  readonly subtitle: string;
  readonly kicker: string;
  readonly text: string;
  readonly initialTextHtml?: string;
  readonly code: string;
}

export type WodViewKey = 'dashboard' | 'rm' | 'editor';
export type WodThemeKey = 'dark' | 'light';

export interface WodPreviewSpec {
  readonly dark: string;
  readonly light: string;
  readonly url: string;
  readonly caption: string;
}

export type WodModalScreenKey =
  | 'dashboard-dark'
  | 'dashboard-light'
  | 'rm-light'
  | 'rm-dark'
  | 'editor'
  | 'exercises';

export interface WodModalScreen {
  readonly key: WodModalScreenKey;
  readonly tabLabel: string;
  readonly src: string;
  readonly title: string;
  readonly text: string;
}

export interface LegendariumSlideInfo {
  readonly label: string;
  readonly title: string;
  readonly desc: string;
  readonly bullets: readonly string[];
}

export interface LegendariumPreviewCard {
  readonly slideIndex: number;
  readonly ariaLabel: string;
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
}

export interface LegendariumModalSlide {
  readonly src: string;
  readonly alt: string;
}

export const PROJECT_FILTERS: readonly ProjectFilterOption[] = [
  { id: 'all', label: 'Todos', count: '03' },
  { id: 'backend', label: 'Backend & Datos', count: '02' },
  { id: 'frontend', label: 'Producto & UI', count: '02' },
  { id: 'mobile', label: 'Mobile', count: '01' },
];

export const SUMMONERS_FANTASY = {
  tagsAttr: 'backend frontend',
  barLeft: 'SISTEMA 01 // FULLSTACK · PIPELINE DE DATOS · DEVOPS',
  barRight: 'SUMMONERS-FANTASY.COM',
  titleHtml: "Summoner's <em>Fantasy</em>",
  leadHtml:
    'Plataforma fullstack de fantasy esports para la <strong>LEC</strong> con ligas privadas, mercado de pujas ciegas, trades entre mánagers y motor de scoring ponderado por roles.',
  bulletsHtml: [
    '<strong>Ingesta horaria autónoma:</strong> extracción de partidas LEC mediante <strong>Cloudflare Browser Rendering API</strong> y recálculo periódico con <strong>APScheduler</strong> sin intervención manual.',
    '<strong>Infraestructura propia:</strong> backend <strong>FastAPI</strong> contenerizado en <strong>Docker</strong> sobre VPS Linux con <strong>Nginx</strong>, systemd y SSL, conectado a <strong>Supabase con políticas RLS</strong>.',
    '<strong>CI/CD &amp; flujo agéntico:</strong> cliente en <strong>Next.js 14</strong>, tests y security reviews automáticos en <strong>GitHub Actions</strong> por cada PR y desarrollo guiado por <strong>Claude Code, Engram, SDD y subagentes</strong>.',
  ],
  specTagsAriaLabel: "Tecnologías de Summoner's Fantasy",
  specTags: [
    'FastAPI',
    'Python',
    'APScheduler',
    'Cloudflare Browser API',
    'Next.js 14',
    'Supabase RLS',
    'Docker',
    'VPS / Nginx',
    'GitHub Actions',
  ],
  liveUrl: 'https://summoners-fantasy.com',
  repoUrl: 'https://github.com/Jaimeneira9/Summoners_Fantasy',
} as const;

export const SUMMONERS_ARCH_LAYERS: readonly ArchLayerItem[] = [
  {
    idx: '01',
    title: 'Ingesta horaria LEC',
    subtitle: 'gol.gg → Cloudflare Browser Rendering API',
    kicker: '01 · PIPELINE DE INGESTA HORARIA',
    initialTextHtml:
      'Cada hora, el job <code>series_ingest</code> consulta las partidas recién jugadas de la LEC mediante Cloudflare Browser Rendering API (endpoint Markdown), normaliza estadísticas por mapa (BO3/BO5) y evita duplicados con upserts idempotentes.',
    text: 'Cada hora, el job series_ingest consulta las partidas recientes de la LEC mediante Cloudflare Browser Rendering API (endpoint Markdown), normaliza estadísticas por mapa (BO3/BO5) y evita duplicados con upserts idempotentes.',
    code: 'CRON 0 * * * * → series_ingest.py → upsert(series, player_game_stats)',
  },
  {
    idx: '02',
    title: 'API REST & Scoring Engine',
    subtitle: 'FastAPI · APScheduler · Docker · VPS Nginx',
    kicker: '02 · BACKEND FASTAPI & APSCHEDULER EN VPS',
    text: 'API REST asíncrona en Python contenerizada con Docker sobre VPS Linux con Nginx, systemd y SSL. Ejecuta el motor de scoring ponderado por rol (Top/Jgl/Mid/ADC/Sup/Coach) y resuelve pujas ciegas rotativas cada hora.',
    code: 'FastAPI (Uvicorn) + APScheduler [series_ingest, market_refresh, split_reset]',
  },
  {
    idx: '03',
    title: 'Persistencia & Aislamiento',
    subtitle: 'Supabase PostgreSQL · Row-Level Security',
    kicker: '03 · SUPABASE POSTGRESQL CON ROW-LEVEL SECURITY',
    text: 'Esquema relacional con políticas RLS estrictas en todas las tablas (ligas, rosters, pujas, trades y activity_log), garantizando aislamiento real entre ligas privadas.',
    code: 'Postgres + RLS policies + JWT Supabase Auth (SSR-compatible)',
  },
  {
    idx: '04',
    title: 'Cliente Web & CI/CD Agéntico',
    subtitle: 'Next.js 14 · GitHub Actions · Claude Code + SDD',
    kicker: '04 · NEXT.JS 14 & CI/CD AGÉNTICO EN GITHUB ACTIONS',
    text: 'Frontend en Next.js 14 (App Router + TypeScript) con CI/CD en GitHub Actions: tests y revisión de seguridad en cada PR, deploy automático tras merge y desarrollo asistido por Claude Code, Engram, SDD y subagentes.',
    code: 'PR (Claude Code + SDD) → security review + pytest → merge → Docker deploy VPS',
  },
];

export const WOD_LOG = {
  tagsAttr: 'frontend',
  barLeft: 'SISTEMA 02 // PRODUCTO WEB · INTERACCIÓN · TESTING',
  barRight: '97 TESTS VITEST · REACT 19',
  titleHtml: 'WOD <em>Log</em>',
  leadHtml:
    'Aplicación web de seguimiento de fuerza y CrossFit sincronizada en la nube con <strong>Supabase</strong>, calculadora 1RM con cargador cinético de barra olímpica IWF y modo dual claro/oscuro.',
  bulletsHtml: [
    '<strong>Interacción precisa con GSAP + Flip:</strong> reordenación fluida del catálogo, indicadores deslizantes y feedback cinético respetando <code>prefers-reduced-motion</code>.',
    '<strong>Cálculo real de carga:</strong> calculadora multi-fórmula (Epley, Brzycki, Lombardi), desglose exacto de discos olímpicos IWF por lado y temporizador de descanso integrado.',
    '<strong>Ingeniería verificada:</strong> <strong>React 19 + TypeScript estricto + Tailwind v4</strong>, <strong>97 tests automatizados en Vitest</strong> y contenedor multi-stage <strong>Docker / Nginx</strong>.',
  ],
  specTagsAriaLabel: 'Tecnologías de WOD Log',
  specTags: [
    'React 19',
    'TypeScript',
    'Tailwind v4',
    'Supabase',
    'GSAP / Flip',
    'Vitest (97)',
    'Docker / Nginx',
  ],
  repoUrl: 'https://github.com/Jaimeneira9/wod-log',
} as const;

export const WOD_PREVIEWS: Record<WodViewKey, WodPreviewSpec> = {
  dashboard: {
    dark: '/wodlog/dashboard-desktop-dark.png',
    light: '/wodlog/dashboard-desktop-light.png',
    url: 'wod-log / panel-semanal',
    caption: 'Volumen de 8 semanas, récords 1RM y sincronización nube',
  },
  rm: {
    dark: '/wodlog/rm-result-desktop-dark.png',
    light: '/wodlog/rm-result-desktop-light.png',
    url: 'wod-log / calculadora-1rm',
    caption: 'Fórmulas Epley/Brzycki/Lombardi + cargador cinético de barra IWF',
  },
  editor: {
    dark: '/wodlog/editor-desktop-light.png',
    light: '/wodlog/editor-desktop-light.png',
    url: 'wod-log / editor-sesion',
    caption: 'Editor de series con cronómetro de descanso integrado y 97 tests Vitest',
  },
};

export const WOD_MODAL_SCREENS: readonly WodModalScreen[] = [
  {
    key: 'dashboard-dark',
    tabLabel: 'Panel (Oscuro)',
    src: '/wodlog/dashboard-desktop-dark.png',
    title: 'Panel semanal (Oscuro):',
    text: 'Volumen de 8 semanas, récords 1RM y sincronización en Supabase con contraste WCAG verificado.',
  },
  {
    key: 'dashboard-light',
    tabLabel: 'Panel (Claro)',
    src: '/wodlog/dashboard-desktop-light.png',
    title: 'Panel semanal (Claro):',
    text: 'Sistema de tokens dual claro/oscuro con gráficas SVG responsivas.',
  },
  {
    key: 'rm-light',
    tabLabel: '1RM + Barra (Claro)',
    src: '/wodlog/rm-result-desktop-light.png',
    title: 'Calculadora 1RM + Cargador de barra IWF (Claro):',
    text: 'Fórmulas Epley, Brzycki y Lombardi con desglose exacto de discos olímpicos por lado.',
  },
  {
    key: 'rm-dark',
    tabLabel: '1RM + Barra (Oscuro)',
    src: '/wodlog/rm-result-desktop-dark.png',
    title: 'Calculadora 1RM + Cargador de barra IWF (Oscuro):',
    text: 'Visualización cinética de carga en barra con transiciones GSAP.',
  },
  {
    key: 'editor',
    tabLabel: 'Editor + Descanso',
    src: '/wodlog/editor-desktop-light.png',
    title: 'Editor de sesión + Cronómetro:',
    text: 'Registro ágil de series, repeticiones y pesos con temporizador de descanso integrado.',
  },
  {
    key: 'exercises',
    tabLabel: 'Catálogo GSAP Flip',
    src: '/wodlog/exercises-desktop-light.png',
    title: 'Catálogo de ejercicios con GSAP Flip:',
    text: 'Filtrado y reordenación fluida con Flip y 97 tests unitarios en Vitest.',
  },
];

export const LEGENDARIUM = {
  tagsAttr: 'backend mobile',
  barLeft: 'SISTEMA 03 // MOBILE REACT NATIVE · WEBHOOKS · API ENGINE',
  barRight: '6 PANTALLAS INTERACTIVAS',
  titleHtml: '<em>Legendarium</em>',
  leadHtml:
    'Aplicación móvil personal que unifica <strong>hábitos diarios, biblioteca, cartelera de cine/series y finanzas automáticas</strong> sobre un backend propio en FastAPI y Supabase.',
  bulletsHtml: [
    '<strong>Enriquecimiento automático:</strong> búsqueda con debounce y caché contra <strong>Google Books API</strong> y <strong>TMDB API</strong> para importar portadas, sinopsis, autores y géneros.',
    '<strong>Finanzas orientadas a eventos:</strong> webhook conectado a <strong>Gmail API</strong> que detecta correos bancarios, parsea importe y comercio y categoriza cada gasto automáticamente.',
    '<strong>Arquitectura móvil + API:</strong> cliente <strong>React Native (Expo)</strong> conectado a <strong>FastAPI + Supabase</strong> (OAuth PKCE, Storage, consultas agregadas y caché local).',
  ],
  specTagsAriaLabel: 'Tecnologías de Legendarium',
  specTags: [
    'React Native',
    'Expo',
    'TypeScript',
    'FastAPI',
    'Supabase PKCE',
    'Google Books API',
    'TMDB API',
    'Gmail Webhooks',
  ],
  repoUrl: 'https://github.com/Jaimeneira9/Legendarium',
  previewCards: [
    {
      slideIndex: 1,
      ariaLabel: 'Inspeccionar pantalla Hoy de Legendarium',
      src: '/legendarium/Legendarium_captura_2.png',
      alt: 'Pantalla Hoy de hábitos diarios en Legendarium',
      caption: '02 · Hoy',
    },
    {
      slideIndex: 2,
      ariaLabel: 'Inspeccionar pantalla Biblioteca de Legendarium',
      src: '/legendarium/Legendarium_captura_3.png',
      alt: 'Pantalla Biblioteca con Google Books en Legendarium',
      caption: '03 · Biblioteca',
    },
    {
      slideIndex: 4,
      ariaLabel: 'Inspeccionar pantalla Finanzas de Legendarium',
      src: '/legendarium/Legendarium_finanzas.png',
      alt: 'Pantalla Finanzas automáticas por webhook Gmail en Legendarium',
      caption: '05 · Finanzas',
    },
  ] satisfies readonly LegendariumPreviewCard[],
  primaryModalSlides: [
    {
      src: '/legendarium/Legendarium_login.png',
      alt: 'Pantalla Login de Legendarium',
    },
    {
      src: '/legendarium/Legendarium_captura_2.png',
      alt: 'Pantalla Hoy hábitos en Legendarium',
    },
    {
      src: '/legendarium/Legendarium_captura_3.png',
      alt: 'Pantalla Biblioteca Google Books en Legendarium',
    },
    {
      src: '/legendarium/Legendarium_captura_4.png',
      alt: 'Pantalla Cartelera TMDB en Legendarium',
    },
    {
      src: '/legendarium/Legendarium_finanzas.png',
      alt: 'Pantalla Finanzas webhook Gmail en Legendarium',
    },
  ] satisfies readonly LegendariumModalSlide[],
  statsModalSlides: [
    {
      src: '/legendarium/Legendarium_captura_6.png',
      alt: 'Perfil unificado de Legendarium',
    },
    {
      src: '/legendarium/Legendarium_captura_7.png',
      alt: 'Metas anuales de Legendarium',
    },
    {
      src: '/legendarium/Legendarium_captura_8.png',
      alt: 'Actividad reciente de Legendarium',
    },
    {
      src: '/legendarium/Legendarium_captura_9.png',
      alt: 'Géneros favoritos de Legendarium',
    },
  ] satisfies readonly LegendariumModalSlide[],
  modalTabs: [
    '01 Login',
    '02 Hoy',
    '03 Biblioteca',
    '04 Cartelera',
    '05 Finanzas',
    '06 Perfil & Stats',
  ],
} as const;

export const LEG_SLIDES: readonly LegendariumSlideInfo[] = [
  {
    label: '01 / 06',
    title: 'Login & Auth PKCE',
    desc: 'Acceso con email/contraseña o Google OAuth en un tap, con sesión persistente y renovación transparente de tokens.',
    bullets: [
      'Supabase Auth emitiendo JWT en el header Authorization hacia el backend FastAPI.',
      'Google OAuth con flujo PKCE: el cliente nunca almacena secretos.',
      'Interceptor HTTP que refresca tokens caducados en segundo plano sin cortes.',
    ],
  },
  {
    label: '02 / 06',
    title: 'Hoy — Hábitos y rachas',
    desc: 'Vista diaria de rutinas con avatares propios y recálculo inmediato de rachas de constancia.',
    bullets: [
      'Cada tap ejecuta un INSERT optimista: la UI responde al instante y revierte si falla la red.',
      'Cálculo de rachas en PostgreSQL sobre el historial consolidado.',
      'Imágenes en Supabase Storage con caché local en el dispositivo.',
    ],
  },
  {
    label: '03 / 06',
    title: 'Biblioteca — Google Books API',
    desc: 'Estantería conectada a Google Books API para importar portadas, autores y progreso de lectura.',
    bullets: [
      'Debounce de 400 ms en el buscador para evitar ráfagas contra Google Books API.',
      'Caché local de búsquedas previas para respuesta instantánea y ahorro de cuota.',
      'Progreso de páginas sincronizado en Supabase entre dispositivos.',
    ],
  },
  {
    label: '04 / 06',
    title: 'Cartelera — TMDB API',
    desc: 'Catálogo personal de películas y series enriquecido con pósters, sinopsis y géneros oficiales de TMDB.',
    bullets: [
      'Consultas a /search/movie y /search/tv con credenciales protegidas en backend.',
      'Capa de repositorio que decide entre caché local y refresco contra TMDB.',
      'Caché en disco de pósters descargados para scroll nativo fluido.',
    ],
  },
  {
    label: '05 / 06',
    title: 'Finanzas — Webhook Gmail API',
    desc: 'Registro automático de gastos bancarios al recibir notificaciones por correo, sin entrada manual.',
    bullets: [
      'Gmail API dispara un webhook ante nuevos correos bancarios (arquitectura orientada a eventos).',
      'Parser de correo en FastAPI que extrae importe, comercio y fecha.',
      'Categorización automática por reglas y palabras clave (Alimentación, Suscripciones, Ocio).',
    ],
  },
];

export const LEG_STATS_SUB: readonly LegendariumSlideInfo[] = [
  {
    label: '06 / 06 · 1/4',
    title: 'Perfil unificado',
    desc: 'Resumen global del usuario con contadores consolidados de hábitos, biblioteca y cartelera.',
    bullets: [
      'Carga inicial en una sola lectura contra Supabase con avatar en Storage.',
      'Totales agregados mediante consultas COUNT agrupadas por user_id.',
    ],
  },
  {
    label: '06 / 06 · 2/4',
    title: 'Metas anuales',
    desc: 'Seguimiento visual del progreso anual en libros leídos, películas vistas y rachas.',
    bullets: [
      'Agregaciones SQL filtradas por año en curso en PostgreSQL.',
      'Actualización en tiempo real al completar cualquier ítem desde otro módulo.',
    ],
  },
  {
    label: '06 / 06 · 3/4',
    title: 'Actividad reciente',
    desc: 'Línea temporal unificada combinando eventos de hábitos, lecturas, estrenos y gastos.',
    bullets: [
      'Vista unificada ordenada por timestamp descendente desde FastAPI.',
      'Paginación ligera para mantener el rendimiento móvil.',
    ],
  },
  {
    label: '06 / 06 · 4/4',
    title: 'Géneros favoritos',
    desc: 'Distribución automática de géneros consumidos cruzando metadatos de Google Books y TMDB.',
    bullets: [
      'Normalización de etiquetas de género en el backend para estadísticas coherentes.',
      'Cálculo incremental sin recargar catálogos completos.',
    ],
  },
];

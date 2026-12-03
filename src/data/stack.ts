export type StackCategory = 'agentic' | 'backend' | 'devops' | 'frontend';

export interface StackFilterOption {
  readonly id: 'all' | StackCategory;
  readonly label: string;
  readonly count: string;
}

export interface StackItem {
  readonly category: StackCategory;
  readonly tag: string;
  readonly title: string;
  readonly description: string;
}

export const STACK_FILTERS: readonly StackFilterOption[] = [
  { id: 'all', label: 'Todo', count: '16' },
  { id: 'agentic', label: 'Agéntico & IA', count: '05' },
  { id: 'backend', label: 'Backend & Datos', count: '05' },
  { id: 'devops', label: 'DevOps & Cloud', count: '03' },
  { id: 'frontend', label: 'Frontend & Mobile', count: '03' },
];

export const STACK_ITEMS: readonly StackItem[] = [
  // Agéntico & IA
  {
    category: 'agentic',
    tag: 'AGÉNTICO',
    title: 'Specs Vivas & Engram',
    description: 'Organic Driven Development (ODD): entrega proporcional al riesgo y memoria persistente.',
  },
  {
    category: 'agentic',
    tag: 'AGÉNTICO',
    title: 'MCP Servers',
    description: 'Diseño de servidores Model Context Protocol propios e integración de APIs y BBDD.',
  },
  {
    category: 'agentic',
    tag: 'AGÉNTICO',
    title: 'Agent Skills & Harnesses',
    description: 'Skills reutilizables, Claude Code, OpenCode, Antigravity, T3 Code y subagentes.',
  },
  {
    category: 'agentic',
    tag: 'AI ENG.',
    title: 'Agent Loops & Evals',
    description: 'Bucles autónomos, evaluación LLM-as-a-Judge, RAG y Structured Outputs.',
  },
  {
    category: 'agentic',
    tag: 'BIG DATA',
    title: 'Spark · Hadoop · Kafka',
    description: 'Procesamiento distribuido y sistemas ML en la Especialización de IA y Big Data.',
  },

  // Backend & Datos
  {
    category: 'backend',
    tag: 'BACKEND',
    title: 'Python 3 & VBA',
    description: 'Servicios asíncronos, scraping automatizado, pipelines ETL y scripts corporativos.',
  },
  {
    category: 'backend',
    tag: 'BACKEND',
    title: 'FastAPI & Django',
    description: 'APIs REST tipadas con Pydantic, jobs con APScheduler y webhooks orientados a eventos.',
  },
  {
    category: 'backend',
    tag: 'BACKEND',
    title: 'Java & Spring Boot',
    description: 'Arquitectura orientada a objetos, servicios empresariales y persistencia SQL.',
  },
  {
    category: 'backend',
    tag: 'DATOS',
    title: 'PostgreSQL & MySQL',
    description: 'Modelado relacional, consultas agregadas, índices y upserts idempotentes.',
  },
  {
    category: 'backend',
    tag: 'DATOS',
    title: 'Supabase & RLS',
    description: 'Auth JWT/PKCE, políticas estrictas de Row-Level Security y Storage.',
  },

  // DevOps & Cloud
  {
    category: 'devops',
    tag: 'DEVOPS',
    title: 'Docker & Compose',
    description: 'Imágenes multi-stage reproducibles, redes aisladas y despliegue en producción.',
  },
  {
    category: 'devops',
    tag: 'CI/CD',
    title: 'GitHub Actions & VPS',
    description: 'PRs automatizadas, security reviews, suites de tests, Nginx, systemd y SSL.',
  },
  {
    category: 'devops',
    tag: 'CLOUD',
    title: 'AWS & Amazon Bedrock',
    description: 'Despliegue de modelos Claude en Bedrock y preparación de certificación AWS.',
  },

  // Frontend & Mobile
  {
    category: 'frontend',
    tag: 'FRONTEND',
    title: 'TypeScript & Next.js 14',
    description: 'App Router, React 19, tipado estricto y publicación continua en Vercel.',
  },
  {
    category: 'frontend',
    tag: 'MOBILE',
    title: 'React Native & Expo',
    description: 'Apps nativas iOS/Android con UI optimista y caché local en disco.',
  },
  {
    category: 'frontend',
    tag: 'UI / TESTS',
    title: 'Tailwind v4 · GSAP · Vitest',
    description: 'Coreografía ScrollTrigger/Flip, accesibilidad WCAG y suites con 97+ tests.',
  },
];

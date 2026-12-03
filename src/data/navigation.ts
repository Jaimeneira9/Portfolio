export interface NavLinkItem {
  readonly id: string;
  readonly href: string;
  readonly label: string;
}

export interface MobileNavLinkItem {
  readonly href: string;
  readonly label: string;
}

export const SITE_META = {
  title: 'Jaime Neira Azor — Ingeniería Agéntica, Backend & Datos',
  description:
    'Portfolio de Jaime Neira Azor (Langreo, Asturias). Ingeniería agéntica en producción (Specs vivas / ODD, Engram, MCP, Agent Skills, Multi-Harness, Agent Loops, CI/CD), Backend Python/FastAPI/Django, Java/Spring Boot, Datos y DevOps.',
  themeColor: '#1b43ff',
  cvUrl: '/CV_Jaime_Neira_Azor.pdf',
  email: 'jaimeneiraazor@gmail.com',
} as const;

export const DESKTOP_NAV_LINKS: readonly NavLinkItem[] = [
  { id: 'agentica', href: '#agentica', label: 'Agéntica' },
  { id: 'proyectos', href: '#proyectos', label: 'Sistemas' },
  { id: 'trayectoria', href: '#trayectoria', label: 'Trayectoria' },
  { id: 'stack', href: '#stack', label: 'Stack' },
  { id: 'credenciales', href: '#credenciales', label: 'Credenciales' },
  { id: 'contacto', href: '#contacto', label: 'Contacto' },
];

export const MOBILE_NAV_LINKS: readonly MobileNavLinkItem[] = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#agentica', label: 'Desarrollo Agéntico' },
  { href: '#proyectos', label: 'Sistemas en producción' },
  { href: '#trayectoria', label: 'Trayectoria' },
  { href: '#stack', label: 'Stack operativo' },
  { href: '#credenciales', label: 'Certificaciones' },
  { href: '#contacto', label: 'Contacto' },
];

export const HERO_RIBBON_ITEMS: readonly string[] = [
  'SPEC-DRIVEN · ODD',
  'ENGRAM MEMORY',
  'MODEL CONTEXT PROTOCOL',
  'AGENT SKILLS',
  'CLAUDE CODE · OPENCODE · ANTIGRAVITY · T3 CODE',
  'LLM-AS-A-JUDGE',
  'GITHUB ACTIONS CI/CD',
  'FASTAPI · JAVA · DOCKER · VPS',
  'SPEC-DRIVEN · ODD',
  'ENGRAM MEMORY',
  'MODEL CONTEXT PROTOCOL',
  'AGENT SKILLS',
];

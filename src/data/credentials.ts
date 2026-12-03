export interface CredentialItem {
  readonly idx: string;
  readonly title: string;
  readonly subtitle: string;
  readonly date: string;
  readonly actionLabel: string;
  readonly verifyUrl?: string;
}

export const CREDENTIALS_META = {
  eyebrow: '05 · ARCHIVO DE CREDENCIALES',
  headingHtml: 'Certificaciones <em>verificables.</em>',
  lead: 'Acreditación directa en MCP avanzado, Bedrock, agentes autónomos, subagentes y Agent Skills — con enlaces de verificación oficial.',
} as const;

export const CREDENTIALS_LIST: readonly CredentialItem[] = [
  {
    idx: '01',
    title: 'Claude with Amazon Bedrock',
    subtitle: 'Anthropic Academy · Operación y arquitectura de modelos Claude en AWS',
    date: 'AGO. 2026',
    actionLabel: 'VERIFICAR ↗',
    verifyUrl: 'https://academy.claude.com/verify/b3b73cf805b9c3e171a562c14807b6d2',
  },
  {
    idx: '02',
    title: 'Model Context Protocol: Advanced Topics',
    subtitle:
      'Anthropic Academy · Servidores MCP avanzados, transporte y herramientas de producción',
    date: 'AGO. 2026',
    actionLabel: 'VERIFICAR ↗',
    verifyUrl: 'https://academy.claude.com/verify/4b0cf1939f0f868f6c73b2aad061bd41',
  },
  {
    idx: '03',
    title: 'AI Agents Fundamentals',
    subtitle: 'Hugging Face · Arquitecturas de agentes, tool calling y evaluación',
    date: 'AGO. 2026',
    actionLabel: 'VERIFICAR ↗',
    verifyUrl:
      'https://huggingface.co/datasets/agents-course/certificates/resolve/main/certificates/jaimeneira9/2026-08-25.png',
  },
  {
    idx: '04',
    title: 'AWS Certified AI Practitioner / Solutions Architect',
    subtitle: 'Amazon Web Services · En preparación activa',
    date: '2026',
    actionLabel: 'EN CURSO',
  },
  {
    idx: '05',
    title: 'Introduction to Subagents',
    subtitle: 'Anthropic Academy · Orquestación de tareas complejas con contexto aislado',
    date: 'ABR. 2026',
    actionLabel: 'ANTHROPIC',
  },
  {
    idx: '06',
    title: 'Introduction to MCP',
    subtitle: 'Anthropic Academy · Integración de herramientas externas y APIs como recursos',
    date: 'ABR. 2026',
    actionLabel: 'ANTHROPIC',
  },
  {
    idx: '07',
    title: 'Claude Code in Action',
    subtitle: 'Anthropic Academy · Flujos de trabajo reales de prototipo a producción',
    date: 'MAR. 2026',
    actionLabel: 'ANTHROPIC',
  },
  {
    idx: '08',
    title: 'Introduction to Agent Skills',
    subtitle: 'Anthropic Academy · Empaquetado de convenciones, reglas y workflows reutilizables',
    date: 'MAR. 2026',
    actionLabel: 'ANTHROPIC',
  },
  {
    idx: '09',
    title: 'Claude 101',
    subtitle:
      'Anthropic Academy · Fundamentos de contexto, prompting estructurado y límites del modelo',
    date: 'MAR. 2026',
    actionLabel: 'ANTHROPIC',
  },
  {
    idx: '10',
    title: 'Iniciación al Desarrollo con IA',
    subtitle: 'BIG School · Flujos de desarrollo asistido',
    date: 'MAR. 2026',
    actionLabel: 'BIG SCHOOL',
  },
];

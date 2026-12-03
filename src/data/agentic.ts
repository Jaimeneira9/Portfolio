export interface AgenticSpec {
  readonly term: string;
  readonly detailHtml: string;
}

export interface AgenticLayer {
  readonly index: number;
  readonly number: string;
  readonly tabNum: string;
  readonly tabLabel: string;
  readonly category: string;
  readonly titleHtml: string;
  readonly descriptionHtml: string;
  readonly chipsKind?: 'sdd' | 'harness';
  readonly chipsAriaLabel?: string;
  readonly chips?: readonly string[];
  readonly specs: readonly AgenticSpec[];
  readonly schematic: {
    readonly code: string;
    readonly initialTag: string;
    readonly tag: string;
    readonly cmd: string;
    readonly ariaLabel: string;
  };
}

export const AGENTIC_LAYERS: readonly AgenticLayer[] = [
  {
    index: 0,
    number: '01 / 07',
    tabNum: '01',
    tabLabel: 'Producción',
    category: 'INGENIERÍA AGÉNTICA EN PRODUCCIÓN',
    titleHtml: 'No <em>prompt-and-paste.</em> Ingeniería estructurada con agentes.',
    descriptionHtml:
      'Los agentes forman parte de mi flujo diario de ingeniería como infraestructura de trabajo real: contexto diseñado deliberadamente, contratos explícitos, código revisable y resultados verificables que aterrizan en producción.',
    specs: [
      {
        term: 'Disciplina',
        detailHtml: 'Arquitectura antes que código, diffs pequeños y trazabilidad completa.',
      },
      {
        term: 'Resultado',
        detailHtml: 'Velocidad de entrega sin deuda invisible ni código que nadie entiende.',
      },
    ],
    schematic: {
      code: 'DWG-01 // AGENTIC_RUNTIME.SYS',
      initialTag: 'ARQUITECTURA OPERATIVA',
      tag: 'PRODUCCIÓN DIARIA',
      cmd: '$ agent.run --spec=verified --mode=production',
      ariaLabel: 'Diagrama de ingeniería agéntica en producción',
    },
  },
  {
    index: 1,
    number: '02 / 07',
    tabNum: '02',
    tabLabel: 'SDD + Engram',
    category: 'SPEC-DRIVEN DEVELOPMENT (SDD) + ENGRAM',
    titleHtml: 'La especificación es la <em>fuente de verdad.</em>',
    descriptionHtml:
      'Trabajo con pipelines guiados por especificaciones <strong>(explore → propose → spec → design → tasks → apply → verify)</strong> combinados con <strong>Engram</strong> como memoria persistente entre sesiones, preservando decisiones técnicas y contexto del proyecto a largo plazo.',
    chipsKind: 'sdd',
    chipsAriaLabel: 'Fases de Spec-Driven Development',
    chips: [
      '01 explore',
      '02 propose',
      '03 spec',
      '04 design',
      '05 tasks',
      '06 apply',
      '07 verify',
    ],
    specs: [
      {
        term: 'Memoria',
        detailHtml: 'Engram guarda arquitectura, bugs resueltos y acuerdos entre sesiones.',
      },
      {
        term: 'Garantía',
        detailHtml: 'Cada implementación se verifica contra su propia especificación.',
      },
    ],
    schematic: {
      code: 'DWG-02 // SDD_PIPELINE + ENGRAM',
      initialTag: 'FUENTE DE VERDAD',
      tag: 'FUENTE DE VERDAD',
      cmd: '$ sdd.cycle explore→propose→spec→design→tasks→apply→verify && engram.save()',
      ariaLabel: 'Pipeline Spec-Driven Development con 7 fases y memoria Engram',
    },
  },
  {
    index: 2,
    number: '03 / 07',
    tabNum: '03',
    tabLabel: 'MCP',
    category: 'MODEL CONTEXT PROTOCOL (MCP)',
    titleHtml: 'Servidores MCP propios y <em>herramientas tipadas.</em>',
    descriptionHtml:
      'Diseño y desarrollo servidores <strong>MCP</strong> a medida e integro APIs externas, bases de datos y documentación como recursos y herramientas accesibles para agentes — respaldado por formación certificada en <strong>Model Context Protocol: Advanced Topics</strong>.',
    specs: [
      {
        term: 'Protocolo',
        detailHtml: 'Exposición segura de tools, resources y prompts con contratos claros.',
      },
      {
        term: 'Integración',
        detailHtml:
          'Conexión directa entre el agente, PostgreSQL/Supabase, GitHub y APIs externas.',
      },
    ],
    schematic: {
      code: 'DWG-03 // MCP_SERVER_TOPOLOGY',
      initialTag: 'MODEL CONTEXT PROTOCOL',
      tag: 'MODEL CONTEXT PROTOCOL',
      cmd: '$ mcp.connect --transport=stdio,sse --tools=postgres,github,engram,custom',
      ariaLabel: 'Arquitectura Model Context Protocol conectando clientes con servidores MCP propios',
    },
  },
  {
    index: 3,
    number: '04 / 07',
    tabNum: '04',
    tabLabel: 'Agent Skills',
    category: 'AGENT SKILLS',
    titleHtml: 'Convenciones y workflows como <em>skills reutilizables.</em>',
    descriptionHtml:
      'Creo, estructuro y mantengo <strong>Agent Skills</strong> que codifican las reglas del equipo, patrones de diseño, auditorías de seguridad y procedimientos ejecutables, evitando repetir instrucciones y eliminando la deriva entre sesiones.',
    specs: [
      {
        term: 'Estructura',
        detailHtml: '<code>SKILL.md</code>, scripts auxiliares y referencias cargadas bajo demanda.',
      },
      {
        term: 'Impacto',
        detailHtml: 'Calidad reproducible en cualquier repositorio y por cualquier miembro del equipo.',
      },
    ],
    schematic: {
      code: 'DWG-04 // AGENT_SKILLS_REGISTRY',
      initialTag: 'WORKFLOWS EJECUTABLES',
      tag: 'WORKFLOWS EJECUTABLES',
      cmd: '$ skills.load SKILL.md --rules=security,testing,deploy --drift=0',
      ariaLabel: 'Empaquetado modular de Agent Skills reutilizables',
    },
  },
  {
    index: 4,
    number: '05 / 07',
    tabNum: '05',
    tabLabel: 'Multi-Harness',
    category: 'DOMINIO MULTI-HARNESS',
    titleHtml: 'Operación fluida en <em>múltiples harnesses.</em>',
    descriptionHtml:
      'No dependo de una sola herramienta: domino <strong>Claude Code, OpenCode, Antigravity y T3 Code</strong>, adaptando el entorno a cada problema y orquestando <strong>subagentes con contexto aislado</strong> para paralelizar investigación, implementación y revisión sin saturar el contexto principal.',
    chipsKind: 'harness',
    chips: ['Claude Code', 'OpenCode', 'Antigravity', 'T3 Code', 'Subagentes aislados'],
    specs: [
      {
        term: 'Aislamiento',
        detailHtml: 'Worktrees paralelos y contextos limpios por subtarea.',
      },
      {
        term: 'Criterio',
        detailHtml: 'Selección de harness y modelo según coste, latencia y complejidad.',
      },
    ],
    schematic: {
      code: 'DWG-05 // MULTI_HARNESS_MATRIX',
      initialTag: 'SUBAGENTES AISLADOS',
      tag: 'SUBAGENTES AISLADOS',
      cmd: '$ harness.switch [claude-code | opencode | antigravity | t3-code] --isolate',
      ariaLabel: 'Dominio de múltiples harnesses y subagentes con contexto aislado',
    },
  },
  {
    index: 5,
    number: '06 / 07',
    tabNum: '06',
    tabLabel: 'Agent Loops',
    category: 'AGENT LOOPS & LLM-AS-A-JUDGE',
    titleHtml: 'Bucles autónomos con <em>evaluación y control humano.</em>',
    descriptionHtml:
      'Diseño <strong>Agent Loops</strong> que ejecutan, pasan pruebas automáticas, evalúan su propia salida mediante <strong><code>LLM-as-a-Judge</code></strong> y refinan el resultado iterativamente — reservando <strong>checkpoints humanos</strong> en arquitectura, seguridad y decisiones críticas.',
    specs: [
      {
        term: 'Evaluación',
        detailHtml: 'Evals deterministas (tests/tipos) + rúbricas LLM-as-a-Judge.',
      },
      {
        term: 'Supervisión',
        detailHtml: 'Autonomía en el bucle técnico, criterio humano en cada punto de control.',
      },
    ],
    schematic: {
      code: 'DWG-06 // AGENT_LOOP_EVALUATOR',
      initialTag: 'LLM-AS-A-JUDGE + GATE',
      tag: 'LLM-AS-A-JUDGE + GATE',
      cmd: '$ loop.verify --tests=pass --judge=rubric --human-gate=required',
      ariaLabel: 'Bucle autónomo de ejecución, verificación, LLM-as-a-Judge y checkpoint humano',
    },
  },
  {
    index: 6,
    number: '07 / 07',
    tabNum: '07',
    tabLabel: 'CI/CD Actions',
    category: 'CI/CD AGÉNTICO + GITHUB ACTIONS',
    titleHtml: 'PRs auditadas, tests en CI y <em>despliegue continuo.</em>',
    descriptionHtml:
      'Cierro el ciclo integrando el agente con <strong>GitHub Actions</strong>: creación de Pull Requests trazables, <strong>security reviews</strong> automáticos, ejecución de suites de tests en cada PR y despliegue continuo en <strong>Docker / VPS / Nginx</strong> nada más aprobar el merge.',
    specs: [
      {
        term: 'Pre-merge',
        detailHtml: 'Tests unitarios/integración + revisión de seguridad obligatoria por PR.',
      },
      {
        term: 'Post-merge',
        detailHtml: 'Build de contenedores Docker y publicación directa en VPS con Nginx y SSL.',
      },
    ],
    schematic: {
      code: 'DWG-07 // AGENTIC_CICD_PIPELINE',
      initialTag: 'GITHUB ACTIONS → VPS',
      tag: 'GITHUB ACTIONS → VPS',
      cmd: '$ gh.pr --security-review --run-tests && deploy docker/vps/nginx',
      ariaLabel:
        'Pipeline CI/CD agéntico con GitHub Actions, security review, tests y despliegue en Docker VPS Nginx',
    },
  },
];

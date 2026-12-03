export interface ExperienceEntry {
  readonly period: string;
  readonly type: string;
  readonly role: string;
  readonly org: string;
  readonly summary: string;
  readonly bulletsHtml: readonly string[];
}

export interface EducationItem {
  readonly period: string;
  readonly badge?: string;
  readonly isActive?: boolean;
  readonly title: string;
  readonly description: string;
}

export const TRAJECTORY_DATA = {
  eyebrow: '03 · TRAYECTORIA',
  headingHtml: 'Experiencia y <em>formación.</em>',
  lead: 'Automatización corporativa real sobre datos energéticos y operativos, base de ingeniería web y especialización activa en IA y Big Data.',
  experienceHeadLeft: 'EXPERIENCIA PROFESIONAL',
  experienceHeadRight: 'ASTURIAS · PRESENCIAL',
  experience: {
    period: 'FEB. 2026 — MAY. 2026',
    type: 'PRÁCTICAS',
    role: 'Automatización y Datos',
    org: 'Hunosa — Hulleras del Norte S.A.',
    summary:
      'Diseño y programación de scripts y flujos de integración para eliminar procesos manuales repetitivos y consolidar datos operativos en entorno corporativo.',
    bulletsHtml: [
      'Automatización de flujos administrativos y operativos con <strong>Python y VBA</strong>, reduciendo tiempos de ejecución manuales del departamento.',
      'Integración directa con <strong>APIs externas (Datadis y Zeus)</strong> para extracción, transformación y normalización periódica de datos energéticos y operativos.',
      'Generación de <strong>reportes y dashboards</strong> consolidando fuentes heterogéneas para toma de decisiones.',
    ],
  } satisfies ExperienceEntry,
  educationHeadLeft: 'FORMACIÓN ACADÉMICA',
  educationHeadRight: '2022 — 2027',
  education: [
    {
      period: 'SEP. 2026 — MAY. 2027',
      badge: 'EN CURSO',
      isActive: true,
      title: 'Curso de Especialización en Inteligencia Artificial y Big Data',
      description:
        'I.E.S. Doctor Fleming · Machine Learning, modelos de IA, Apache Spark, Hadoop y Kafka.',
    },
    {
      period: '2024 — JUN. 2026',
      title: 'FP Superior en Desarrollo de Aplicaciones Web (DAW)',
      description:
        'I.E.S. Bernaldo de Quirós · Backend Python/Java, bases de datos relacionales, arquitectura web y despliegue.',
    },
    {
      period: '2022 — 2024',
      title: 'FP Superior en Administración y Finanzas',
      description:
        'I.E.S. Cuenca del Nalón · Análisis financiero, procesos empresariales y visión de negocio aplicada al software.',
    },
  ] satisfies readonly EducationItem[],
} as const;

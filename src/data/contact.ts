export interface ContactChannel {
  readonly href: string;
  readonly kicker: string;
  readonly title: string;
  readonly value: string;
}

export const CONTACT_DATA = {
  eyebrow: '06 · CONTACTO DIRECTO',
  headlineHtml: 'Construyamos software <em>que aguante producción.</em>',
  copyHtml:
    'Busco incorporarme a un equipo de ingeniería en <strong>Backend (Python / Java), AI Engineering, Datos o DevOps</strong> donde aportar rigor técnico y dominio real del desarrollo agéntico desde el primer día.',
  email: 'jaimeneiraazor@gmail.com',
  channels: [
    {
      href: '/CV_Jaime_Neira_Azor.pdf',
      kicker: 'DOCUMENTO',
      title: 'Currículum Vitae (PDF)',
      value: 'CV_Jaime_Neira_Azor.pdf ↗',
    },
    {
      href: 'https://github.com/Jaimeneira9',
      kicker: 'CÓDIGO',
      title: 'GitHub',
      value: 'github.com/Jaimeneira9 ↗',
    },
    {
      href: 'https://linkedin.com/in/jaime-neira-azor-62b31b30a',
      kicker: 'RED PROFESIONAL',
      title: 'LinkedIn',
      value: 'jaime-neira-azor ↗',
    },
    {
      href: 'https://www.infojobs.net/candidate/cv/view/index.xhtml',
      kicker: 'PERFIL',
      title: 'InfoJobs',
      value: 'Candidatura pública ↗',
    },
  ] satisfies readonly ContactChannel[],
  colophon: [
    'JAIME NEIRA AZOR · 2026',
    'LANGREO, ASTURIAS · ESPAÑOL NATIVO · INGLÉS B2',
    'INGENIERÍA AGÉNTICA · BACKEND · DATOS · DEVOPS',
  ] as const,
} as const;

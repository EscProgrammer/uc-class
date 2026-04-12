export const siteConfig = {
  name: 'Juan Escate',
  shortName: 'Portafolio UC',
  title: 'Portafolio académico de Juan Escate — Contabilidad, Universidad Continental',
  description:
    'Portafolio digital de Juan Escate, estudiante de Contabilidad en la Universidad Continental. Enfocado en autoeficacia académica, procesos contables optimizados por tecnología, auditoría contable e inteligencia artificial aplicada al aprendizaje.',
  url: 'https://portafolio-academico.edu',
  author: 'Juan Escate',
  email: 'juan.escate@continental.edu.pe',
  phone: '+51 900 000 000',
  location: 'Perú — Universidad Continental',
  areaOfStudy: 'Contabilidad · Universidad Continental',
  tagline: 'Aprender con criterio, organizar el conocimiento y proyectar un crecimiento académico sostenido.',
};

export const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/',
  },
  {
    label: 'Correo',
    href: `mailto:${siteConfig.email}`,
  },
];

export const contactCards = [
  {
    title: 'Correo académico',
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    title: 'Ubicación',
    value: siteConfig.location,
    href: '#',
  },
  {
    title: 'Disponibilidad',
    value: 'Colaboraciones académicas, mentorías y proyectos formativos',
    href: '#',
  },
];

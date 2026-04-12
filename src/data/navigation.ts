export type NavItem = {
  label: string;
  href: string;
};

export const mainNavigation: NavItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Proyecto', href: '/proyecto' },
  { label: 'Investigación', href: '/investigacion' },
  { label: 'Contenido', href: '/contenido' },
  { label: 'IA', href: '/inteligencia-artificial' },
  { label: 'Formación', href: '/formacion-continua' },
  { label: 'Blog', href: '/blog' },
  { label: 'Recursos', href: '/recursos' },
  { label: 'Sobre mí', href: '/sobre-mi' },
  { label: 'Contacto', href: '/contacto' },
];

export const footerNavigation = [
  {
    title: 'Secciones',
    links: mainNavigation.slice(0, 6),
  },
  {
    title: 'Explorar',
    links: mainNavigation.slice(6),
  },
];

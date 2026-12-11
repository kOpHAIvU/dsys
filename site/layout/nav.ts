import { CATEGORIES, COMPONENT_LIST } from '../data/components';

export type NavItem = {
  title: string;
  href: string;
  /** Extra terms that should find this item (component slug, synonyms). */
  keywords?: string[];
  /** Long text, searched last and only on whole words. */
  description?: string;
};
export type NavGroup = { title: string; items: NavItem[] };

export const PAGES: NavItem[] = [
  { title: 'Introduction', href: '/' },
  {
    title: 'Getting started',
    href: '/getting-started',
    keywords: ['install', 'setup', 'tailwind', 'shadcn', 'registry'],
  },
  { title: 'Tokens', href: '/tokens', keywords: ['colors', 'theme', 'dark mode', 'css variables', 'radius'] },
  { title: 'Icons', href: '/icons', keywords: ['font awesome', 'fa'] },
  { title: 'Kitchen sink', href: '/kitchen-sink', keywords: ['all components', 'overview'] },
  { title: 'Changelog', href: '/changelog', keywords: ['release', 'versions'] },
];

export const NAV: NavGroup[] = [
  { title: 'Docs', items: PAGES },
  ...CATEGORIES.map((category) => ({
    title: category,
    items: COMPONENT_LIST.filter((component) => component.category === category).map((component) => ({
      title: component.title,
      href: `/components/${component.name}`,
      keywords: [component.name],
      description: component.description,
    })),
  })).filter((group) => group.items.length > 0),
];

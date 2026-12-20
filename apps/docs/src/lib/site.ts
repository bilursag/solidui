export const site = {
  name: 'SolidUI',
  /** The homepage's promise ("One design system. Web and native."), also the default title and the social card's headline. */
  tagline: 'One design system for React and React Native.',
  /** Search and social snippets: under 160 characters, and only what the site shows (contrast checks are of theme colors). */
  description:
    'SolidUI: accessible UI components for React and React Native, with shared design tokens and themes built from one brand color, contrast-checked for WCAG AA.',
  /** The public address: canonical URLs, the sitemap and social cards are built from it. */
  url: 'https://solidui.fmnzs.dev',
  github: 'https://github.com/bilursag/solidui',
  npm: 'https://www.npmjs.com/package/@bilursag/solidui-react',
  author: { name: 'Francisco Muñoz', url: 'https://fmnzs.dev' },
  /** Words people search with; the name alone is shared with a SolidJS library. */
  keywords: [
    'SolidUI', 'React', 'React Native', 'Tailwind CSS', 'NativeWind', 'design system', 'UI components',
    'component library', 'design tokens', 'WCAG', 'accessible components', 'Expo', 'Radix UI',
  ],
} as const;

export const nav = [
  { href: '/docs', label: 'Docs', short: 'Docs' },
  { href: '/theme', label: 'Theme builder', short: 'Themes' },
] as const;

/**
 * The homepage's links. Every one goes to a page that exists: the components
 * have no index of their own, so they open their group on the docs index.
 */
export const homeNav = [
  { href: '/docs', label: 'Documentation' },
  { href: '/docs#group-Components', label: 'Components' },
  { href: '/docs/marketing', label: 'Marketing' },
  { href: '/theme', label: 'Theme Builder' },
] as const;

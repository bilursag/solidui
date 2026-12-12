export const site = {
  name: 'SolidUI',
  tagline: 'Soft, pill-shaped components for React and React Native.',
  description:
    'SolidUI is a small design system for React (Tailwind CSS v4) and React Native (NativeWind): soft surfaces without borders, pill controls, rounded type and spring motion. Give it a brand color and every text/background pair is checked against WCAG AA.',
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

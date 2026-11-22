export const site = {
  name: 'SolidUI',
  tagline: 'Soft, pill-shaped components for React and React Native.',
  description:
    'SolidUI is a small design system for React (Tailwind CSS v4) and React Native (NativeWind): soft surfaces without borders, pill controls, rounded type and spring motion. Give it a brand color and every text/background pair is checked against WCAG AA.',
  github: 'https://github.com/bilursag/solidui',
  npm: 'https://www.npmjs.com/org/solidui',
} as const;

export const nav = [
  { href: '/docs', label: 'Docs', short: 'Docs' },
  { href: '/theme', label: 'Theme builder', short: 'Themes' },
] as const;

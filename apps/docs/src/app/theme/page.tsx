import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { ThemeBuilder } from '@/components/theme-builder';

export const metadata: Metadata = pageMetadata({
  title: 'Theme builder',
  description:
    'Pick a brand color and get a complete SolidUI theme for light and dark, checked against WCAG AA.',
  path: '/theme',
});

export default function ThemePage() {
  return <ThemeBuilder />;
}

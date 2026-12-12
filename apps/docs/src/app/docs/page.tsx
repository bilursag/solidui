import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { DocsCatalog } from '@/components/docs-catalog';

export const metadata: Metadata = pageMetadata({
  title: 'Docs',
  description:
    'Install SolidUI, theme it from one brand color, and browse every token and component in light and dark.',
  path: '/docs',
});

export default function DocsPage() {
  return <DocsCatalog />;
}

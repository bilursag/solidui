import type { Metadata } from 'next';
import { DocsCatalog } from '@/components/docs-catalog';

export const metadata: Metadata = {
  title: 'Docs',
  description: 'Install SolidUI, theme it from one brand color, and browse every token and component in light and dark.',
};

export default function DocsPage() {
  return <DocsCatalog />;
}

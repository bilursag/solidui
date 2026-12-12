import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { docsNav } from '@/lib/docs-nav';
import { LegacyHashRedirect } from '@/components/legacy-hash-redirect';

export const metadata: Metadata = pageMetadata({
  title: 'Docs',
  description:
    'Install SolidUI, theme it from one brand color, and browse every token and component in light and dark.',
  path: '/docs',
});

export default function DocsIndexPage() {
  return (
    <>
      <LegacyHashRedirect />
      <header className="flex flex-col gap-2 px-1">
        <h1 className="font-heading text-title font-bold text-ink">Docs</h1>
        <p className="max-w-2xl text-body font-medium text-ink-2">
          Install SolidUI, theme it from one brand color, and browse every token and component in light and dark.
        </p>
      </header>
      {docsNav.map((g) => (
        <section key={g.group} aria-labelledby={`group-${g.group}`} className="flex flex-col gap-4">
          <h2 id={`group-${g.group}`} className="px-1 text-heading font-semibold text-ink">
            {g.group}
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {g.pages.map((p) => (
              <li key={p.slug} className="flex">
                <Link
                  href={`/docs/${p.slug}`}
                  className="group flex w-full flex-col gap-1 rounded-card bg-surface px-5 py-4 shadow-soft transition-shadow hover:shadow-raised focus-visible:focus-ring"
                >
                  <span className="text-body font-semibold text-ink group-hover:text-brand-ink">{p.label}</span>
                  <span className="text-body-sm font-medium text-ink-2">{p.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { cx } from '@/lib/cx';
import { pageMetadata } from '@/lib/seo';
import { docsNav, groupId, type DocsPage } from '@/lib/docs-nav';
import { site } from '@/lib/site';
import { LegacyHashRedirect } from '@/components/legacy-hash-redirect';

export const metadata: Metadata = pageMetadata({
  title: 'Docs',
  description:
    'Install SolidUI, theme it from one brand color, and browse every token and component in light and dark.',
  path: '/docs',
});

/*
 * The docs home (M1.7.1): what to read first, then every page by group, as
 * compact lists rather than cards. Every group keeps an anchor
 * (/docs#group-Components is linked from the homepage). Only real pages and
 * resources are listed.
 */

const group = (name: string) => docsNav.find((g) => g.group === name)!;
const components = group('Components').pages;

const getStarted = [
  { href: '/docs/install', title: 'Install SolidUI', text: 'Set up React with Tailwind CSS v4, or React Native with Expo and NativeWind.' },
  { href: '/docs/theming', title: 'Customize your theme', text: 'Derive the brand colors from one color, every pair checked for contrast.' },
  { href: `/docs#${groupId('Components')}`, title: 'Explore components', text: `${components.length} components, each with live examples and its props.` },
];

const resources = [
  { href: '/theme', title: 'Theme builder', text: 'Pick a brand color, check contrast, copy the theme.', external: false },
  { href: site.github, title: 'GitHub repository', text: 'The source of the packages and of this site.', external: true },
  { href: site.npm, title: 'npm package', text: '@bilursag/solidui-react on the npm registry.', external: true },
];

/** The first sentence of a page's description, for a short summary. */
const summary = (p: DocsPage) => p.description.split(/(?<=[.!?])\s/)[0];

function GroupHeading({ name, title, count, children }: { name: string; title?: string; count?: number; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 pb-5">
      <h2 id={groupId(name)} className="flex items-baseline gap-2 text-doc-h2 text-ink">
        {title ?? name}
        {count !== undefined && <span className="text-doc-small font-normal tabular-nums text-ink-2">{count}</span>}
      </h2>
      {children && <p className="max-w-[46rem] text-doc-body text-ink-2">{children}</p>}
    </div>
  );
}

/** A list of pages: the name, and a line on what it is. Hairlines between rows. */
function PageList({ pages, columns = 2 }: { pages: DocsPage[]; columns?: 2 | 3 }) {
  return (
    <ul className={cx('grid border-t border-mk-line sm:gap-x-8', columns === 3 ? 'sm:grid-cols-2 xl:grid-cols-3' : 'sm:grid-cols-2')}>
      {pages.map((p) => (
        <li key={p.slug} className="border-b border-mk-line">
          <Link
            href={`/docs/${p.slug}`}
            className="group -mx-2 flex h-full flex-col gap-0.5 rounded-mk-sm px-2 py-3 transition-colors hover:bg-mk-subtle focus-visible:focus-ring"
          >
            <span className="text-doc-body font-medium text-ink">{p.label}</span>
            <span className="line-clamp-2 text-doc-small text-ink-2">{summary(p)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function DocsIndexPage() {
  return (
    <div className="sui-docs flex flex-col gap-14 pb-16 pt-8 text-ink lg:pt-10">
      <LegacyHashRedirect />
      <header className="flex flex-col gap-3">
        <h1 className="text-doc-h1 text-ink">Documentation</h1>
        <p className="max-w-[46rem] text-doc-lead text-ink-2">
          SolidUI is one design system for React and React Native: accessible components on shared design tokens, themed from one brand color. Start with
          the install guide, or go straight to a component.
        </p>
      </header>

      <section aria-labelledby={groupId('Getting started')}>
        <GroupHeading name="Getting started" title="Get started" />
        <ul className="grid gap-px overflow-hidden rounded-mk-md border border-mk-line bg-mk-line md:grid-cols-3">
          {getStarted.map((g, i) => (
            <li key={g.href} className="flex bg-canvas">
              <Link
                href={g.href}
                className="group flex w-full flex-col gap-1.5 p-5 transition-colors hover:bg-mk-subtle focus-visible:focus-ring focus-visible:-outline-offset-2"
              >
                <span aria-hidden className="font-doc-mono text-doc-caption text-ink-2">0{i + 1}</span>
                <span className="flex items-center gap-1.5 text-doc-body font-semibold text-ink">
                  {g.title}
                  <ArrowRight aria-hidden className="size-3.5 transition-transform duration-(--sui-dur-fast) group-hover:translate-x-0.5" />
                </span>
                <span className="text-doc-small text-ink-2">{g.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby={groupId('Foundations')}>
        <GroupHeading name="Foundations">The tokens every component is built from, in light and dark.</GroupHeading>
        <PageList pages={group('Foundations').pages} />
      </section>

      <section aria-labelledby={groupId('Components')}>
        <GroupHeading name="Components" count={components.length}>
          Each page has live examples, the code, and the props.
        </GroupHeading>
        <PageList pages={components} columns={3} />
      </section>

      <section aria-labelledby={groupId('Marketing')}>
        <GroupHeading name="Marketing">Sections for landing pages, in the editorial Marketing look, for React.</GroupHeading>
        <PageList pages={group('Marketing').pages} columns={3} />
      </section>

      <section aria-labelledby={groupId('Patterns')}>
        <GroupHeading name="Patterns">Components put together into complete screens.</GroupHeading>
        <PageList pages={group('Patterns').pages} />
      </section>

      <section aria-labelledby="resources">
        <div className="pb-5">
          <h2 id="resources" className="text-doc-h2 text-ink">Additional resources</h2>
        </div>
        <ul className="grid border-t border-mk-line sm:grid-cols-3 sm:gap-x-8">
          {resources.map((r) => (
            <li key={r.href} className="border-b border-mk-line">
              <a
                href={r.href}
                {...(r.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="group -mx-2 flex h-full flex-col gap-0.5 rounded-mk-sm px-2 py-3 transition-colors hover:bg-mk-subtle focus-visible:focus-ring"
              >
                <span className="flex items-center gap-1 text-doc-body font-medium text-ink">
                  {r.title}
                  {r.external && <ArrowUpRight aria-hidden className="size-3.5 text-ink-2" />}
                  {r.external && <span className="sr-only">(opens in a new tab)</span>}
                </span>
                <span className="text-doc-small text-ink-2">{r.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

'use client';

import * as React from 'react';
import { cn } from '@bilursag/solidui-react';
import { CodeInline } from './code';

// ── View mode: light and dark side by side, or only the current theme ─────────
export type ViewMode = 'split' | 'current';
export const ViewModeContext = React.createContext<ViewMode>('split');

/** The id a heading or prop row gets, which the search links to. Keep in step with scripts/search-index.mjs. */
export const slugify = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

const SectionIdContext = React.createContext('');

export function Section({
  id, eyebrow, title, description, importLine, children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  description?: React.ReactNode;
  /** Import line shown under the title. */
  importLine?: string;
  children: React.ReactNode;
}) {
  return (
    <SectionIdContext.Provider value={id}>
      <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-32 flex-col gap-6">
        <header className="flex flex-col gap-2 px-1">
          {eyebrow && <span className="text-label font-semibold text-brand-ink">{eyebrow}</span>}
          <h1 id={`${id}-title`} className="font-heading text-title font-bold text-ink">{title}</h1>
          {description && <div className="max-w-2xl text-body font-medium text-ink-2">{description}</div>}
          {importLine && <CodeInline code={importLine} className="mt-1" />}
        </header>
        {children}
      </section>
    </SectionIdContext.Provider>
  );
}

export function Subsection({ title, description, children }: { title: string; description?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-0.5 px-1">
        <h2 id={slugify(title)} className="scroll-mt-36 text-heading font-semibold text-ink">{title}</h2>
        {description && <p className="text-body-sm font-medium text-ink-2">{description}</p>}
      </div>
      {children}
    </div>
  );
}

/**
 * Renders `children` twice, under the `.light` and `.dark` classes from the
 * tokens (they redefine the --sui-* variables), without touching the page theme.
 */
export function Showcase({
  children, className, stacked,
}: {
  children: React.ReactNode;
  className?: string;
  /** Light above dark at full width, instead of side by side (for wide demos such as a navbar). */
  stacked?: boolean;
}) {
  const mode = React.useContext(ViewModeContext);
  const pane = (scheme?: 'light' | 'dark') => (
    <div
      className={cn(
        scheme,
        'relative flex min-w-0 flex-col rounded-card bg-canvas p-5 text-ink shadow-soft sm:p-6',
        scheme && 'pt-10 sm:pt-11',
      )}
    >
      {scheme && (
        <span className="absolute left-5 top-3.5 text-micro font-semibold uppercase tracking-wide text-ink-2 sm:left-6">
          {scheme}
        </span>
      )}
      <div className={cn('flex flex-col gap-5', className)}>{children}</div>
    </div>
  );
  if (mode === 'current') return pane();
  return (
    <div className={cn('grid gap-4', !stacked && 'lg:grid-cols-2')}>
      {pane('light')}
      {pane('dark')}
    </div>
  );
}

/** A labelled row inside a demo ("Variants", "Sizes"…). */
export function DemoRow({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className="flex flex-col gap-2.5">
      <span className="text-caption font-semibold text-ink-2">{label}</span>
      <div className={cn('flex flex-wrap items-center gap-3', className)}>{children}</div>
    </div>
  );
}

export type PropRow = { name: string; type: string; default?: string; description: string };

export function PropsTable({ rows }: { rows: PropRow[] }) {
  const section = React.useContext(SectionIdContext);
  return (
    <div className="overflow-x-auto rounded-card bg-surface shadow-soft">
      <table className="w-full min-w-[560px] text-left">
        <thead>
          <tr className="whitespace-nowrap border-b border-line text-caption font-semibold text-ink-2">
            <th scope="col" className="px-5 py-3">Prop</th>
            <th scope="col" className="px-5 py-3">Type</th>
            <th scope="col" className="px-5 py-3">Default</th>
            <th scope="col" className="px-5 py-3">Description</th>
          </tr>
        </thead>
        <tbody className="text-body-sm">
          {rows.map((r) => (
            <tr
              key={r.name}
              id={`${section}-prop-${slugify(r.name)}`}
              className="scroll-mt-36 border-b border-line align-top transition-colors duration-700 last:border-0 data-flash:bg-brand-tint"
            >
              <td className="px-5 py-3 font-mono text-caption font-semibold text-brand-ink">{r.name}</td>
              <td className="px-5 py-3 font-mono text-caption text-ink">{r.type}</td>
              <td className="px-5 py-3 font-mono text-caption text-ink-2">{r.default ?? '—'}</td>
              <td className="px-5 py-3 font-medium text-ink-2">{r.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Small inline code inside prose. */
export function C({ children }: { children: React.ReactNode }) {
  return <code className="rounded-item bg-fill px-1.5 py-0.5 font-mono text-[0.9em] text-ink">{children}</code>;
}

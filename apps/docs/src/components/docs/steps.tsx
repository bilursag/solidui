import * as React from 'react';
import { cx } from '@/lib/cx';
import { PROSE, equivalentAttr } from './article';

/*
 * Numbered steps for guides (the install page): a discreet number, a title the
 * index lists (h3), a short explanation and the command or code. A hairline
 * joins the numbers so the sequence reads at a glance.
 */

export function Steps({ children, className }: { children: React.ReactNode; className?: string }) {
  return <ol className={cx('flex flex-col', className)}>{children}</ol>;
}

export function Step({
  id, equivalent, title, n, description, children,
}: {
  id: string;
  /** The anchor of the matching step in the other platform's guide, if there is one. */
  equivalent?: string;
  title: string;
  n: number;
  description?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <li className="group/step relative grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 pb-10 last:pb-0">
      {/* The line to the next step. */}
      <span aria-hidden className="absolute bottom-0 left-[0.8125rem] top-8 w-px bg-mk-line group-last/step:hidden" />
      <span
        aria-hidden
        className="relative flex size-7 items-center justify-center rounded-full border border-mk-line-strong bg-canvas font-marketing text-doc-caption font-semibold text-ink"
      >
        {n}
      </span>
      <div className="flex min-w-0 flex-col gap-3 pt-0.5">
        <h3 id={id} {...equivalentAttr(equivalent)} data-toc={title} tabIndex={-1} className="text-doc-h3 text-ink outline-none">
          <span className="sr-only">Step {n}: </span>
          {title}
        </h3>
        {description && <div className={cx('flex flex-col gap-2 text-doc-body text-ink-2', PROSE)}>{description}</div>}
        {children}
      </div>
    </li>
  );
}

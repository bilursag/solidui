'use client';

import * as React from 'react';
import { cx } from '@/lib/cx';
import { useOverflowX } from './code-frame';

/**
 * A box that scrolls sideways when its content is wider (a table on a narrow
 * screen). While it does, it is a focusable, named region, so the keyboard can
 * scroll it (WCAG 2.1.1); when everything fits it adds no tab stop.
 */
export function ScrollRegion({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const scrolls = useOverflowX(ref);
  return (
    <div
      ref={ref}
      tabIndex={scrolls ? 0 : undefined}
      role={scrolls ? 'region' : undefined}
      aria-label={scrolls ? `${label}, scrollable` : undefined}
      className={cx(
        'min-w-0 overflow-x-auto [scrollbar-width:thin] focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus',
        className,
      )}
    >
      {children}
    </div>
  );
}

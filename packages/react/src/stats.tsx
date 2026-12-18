import * as React from 'react';
import { cn } from './lib/cn.js';

const variants = {
  // The cells sit on the hairline color with a 1 px gap: the gaps become the dividers.
  panel:
    'gap-px overflow-hidden rounded-mk-xl border border-mk-line bg-mk-line [&>[data-slot=stat]]:bg-surface [&>[data-slot=stat]]:px-6 [&>[data-slot=stat]]:py-7 sm:[&>[data-slot=stat]]:px-8 sm:[&>[data-slot=stat]]:py-8',
  // A hairline over each number, editorial style.
  plain:
    'gap-x-8 gap-y-10 [&>[data-slot=stat]]:border-t [&>[data-slot=stat]]:border-mk-line [&>[data-slot=stat]]:pt-5 tone-brand:[&>[data-slot=stat]]:border-on-brand/25',
} as const;

const columnClasses = {
  2: 'grid-cols-2',
  3: 'grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-2 lg:grid-cols-4',
} as const;

export interface StatsProps extends React.HTMLAttributes<HTMLDListElement> {
  /** panel (default): white cells with hairlines between them, in a bordered panel. plain: the numbers under a hairline, on whatever is behind. */
  variant?: keyof typeof variants;
  /** Columns from 1024 px; two on narrower screens. Default 4. */
  columns?: keyof typeof columnClasses;
}

/**
 * A few big numbers that back up a claim ("250K tickets sold"). A description
 * list, so screen readers read each label with its number.
 *
 *   <Stats>
 *     <Stat value="250K" label="Tickets sold" />
 *     <Stat value="3 s" label="To check a ticket" />
 *   </Stats>
 */
export const Stats = React.forwardRef<HTMLDListElement, StatsProps>(({ variant = 'panel', columns = 4, className, ...props }, ref) => (
  <dl
    ref={ref}
    data-slot="stats"
    data-variant={variant}
    data-tone={variant === 'panel' ? 'surface' : undefined}
    className={cn('sui-marketing grid font-marketing', variants[variant], columnClasses[columns], className)}
    {...props}
  />
));
Stats.displayName = 'Stats';

export interface StatProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The number, as it should read: "250K", "99.9 %", "3 s". */
  value: React.ReactNode;
  /** What it counts. */
  label: React.ReactNode;
  /** A smaller line under the label. */
  description?: React.ReactNode;
  /** Paints the number with the brand gradient. Off by default: plain ink reads more precise; keep it for one highlight. */
  gradient?: boolean;
}

export const Stat = React.forwardRef<HTMLDivElement, StatProps>(
  ({ value, label, description, gradient = false, className, ...props }, ref) => (
    <div ref={ref} data-slot="stat" className={cn('flex min-w-0 flex-col gap-1', className)} {...props}>
      {/* The number shows first but comes after its label in the markup, as a <dd> must. */}
      <dt className="order-2 mt-2 text-mk-body font-medium text-ink tone-brand:text-on-brand">{label}</dt>
      <dd className="order-1 text-[clamp(2.25rem,1.9rem+1.4cqi,3rem)] font-[560] leading-none tracking-[-0.045em] tabular-nums">
        {gradient ? (
          <span className="bg-brand-gradient box-decoration-clone bg-clip-text text-transparent tone-brand:bg-none tone-brand:text-on-brand">
            {value}
          </span>
        ) : (
          value
        )}
      </dd>
      {description && <dd className="order-3 text-mk-small text-ink-2 tone-brand:text-on-brand">{description}</dd>}
    </div>
  ),
);
Stat.displayName = 'Stat';

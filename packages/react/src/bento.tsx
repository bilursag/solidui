import * as React from 'react';
import { cn } from './lib/cn.js';

/**
 * A grid of cards of different widths, each with a picture on top and a
 * Feature under it. Six columns from 1024 px; give each card a `span`
 * so every row adds up to 6.
 *
 *   <BentoGrid>
 *     <BentoCard span={4}>
 *       <BentoVisual><SalesChart /></BentoVisual>
 *       <Feature>…</Feature>
 *     </BentoCard>
 *     <BentoCard span={2}>…</BentoCard>
 *   </BentoGrid>
 */
export const BentoGrid = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} data-slot="bento-grid" className={cn('sui-marketing grid gap-4 sm:grid-cols-2 lg:grid-cols-6', className)} {...props} />
));
BentoGrid.displayName = 'BentoGrid';

const spans = {
  2: 'lg:col-span-2',
  3: 'lg:col-span-3',
  4: 'lg:col-span-4',
  6: 'sm:col-span-2 lg:col-span-6',
} as const;

const tones = {
  surface: 'border-mk-line bg-surface text-ink',
  muted: 'border-mk-line bg-panel text-ink',
  brand: 'border-transparent bg-brand text-on-brand',
} as const;

export interface BentoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Columns it takes out of 6 from 1024 px (2, 3, 4 or 6). Default 2. A span of 6 takes both columns from 640 px too. */
  span?: keyof typeof spans;
  /** Rows it takes from 1024 px. */
  rowSpan?: 1 | 2;
  /** surface (default): white with a hairline border. muted: a step darker. brand: the brand color, to make one card stand out. */
  tone?: keyof typeof tones;
}

export const BentoCard = React.forwardRef<HTMLDivElement, BentoCardProps>(
  ({ span = 2, rowSpan = 1, tone = 'surface', className, ...props }, ref) => (
    <div
      ref={ref}
      data-slot="bento-card"
      data-tone={tone === 'brand' ? 'brand' : 'surface'}
      className={cn(
        'sui-marketing relative flex min-w-0 flex-col overflow-hidden rounded-mk-xl border font-marketing',
        '[&>[data-slot=feature]]:p-6 sm:[&>[data-slot=feature]]:p-7 [&>[data-slot=bento-visual]+[data-slot=feature]]:pt-5',
        tones[tone],
        spans[span],
        rowSpan === 2 && 'lg:row-span-2',
        className,
      )}
      {...props}
    />
  ),
);
BentoCard.displayName = 'BentoCard';

/**
 * The picture at the top of a BentoCard, centered on a quiet stage with a
 * hairline under it, at least 224 px tall. It grows to fill the card when the
 * row is taller, and clips what overflows, so a screenshot can bleed off its bottom edge.
 */
export const BentoVisual = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="bento-visual"
    className={cn(
      'relative flex min-h-56 flex-1 items-center justify-center overflow-hidden border-b border-mk-line bg-mk-subtle px-6 pt-6',
      'tone-brand:border-on-brand/15 tone-brand:bg-on-brand/[0.06]',
      className,
    )}
    {...props}
  />
));
BentoVisual.displayName = 'BentoVisual';

import * as React from 'react';
import { cn } from './lib/cn.js';

export interface FeatureProps extends React.HTMLAttributes<HTMLDivElement> {
  /** stacked (default): the icon above the text. inline: the icon beside it, for lists next to a picture. */
  layout?: 'stacked' | 'inline';
}

/**
 * One thing the product does: an icon in a tinted square, a title and a line.
 * Put several in a FeatureList, or one in a BentoCard.
 *
 *   <Feature>
 *     <FeatureIcon><QrCode /></FeatureIcon>
 *     <FeatureTitle>QR tickets</FeatureTitle>
 *     <FeatureDescription>Every ticket is unique and checked in a second.</FeatureDescription>
 *   </Feature>
 *
 * With layout="inline", wrap the title and the description in a <div>.
 */
export const Feature = React.forwardRef<HTMLDivElement, FeatureProps>(({ layout = 'stacked', className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="feature"
    data-layout={layout}
    className={cn(
      'group/feature flex min-w-0 font-rounded',
      layout === 'stacked' ? 'flex-col gap-2' : 'flex-row items-start gap-4 [&>div]:flex [&>div]:min-w-0 [&>div]:flex-col [&>div]:gap-0.5',
      className,
    )}
    {...props}
  />
));
Feature.displayName = 'Feature';

/** The icon in a tinted square (40 px stacked, 36 px inline). Hidden from screen readers. */
export const FeatureIcon = React.forwardRef<HTMLSpanElement, React.HTMLAttributes<HTMLSpanElement>>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    aria-hidden
    data-slot="feature-icon"
    className={cn(
      'inline-flex size-10 shrink-0 items-center justify-center rounded-item bg-brand-tint text-brand-ink [&_svg:not([class*=size-])]:size-5',
      'group-data-[layout=stacked]/feature:mb-2 group-data-[layout=inline]/feature:mt-0.5 group-data-[layout=inline]/feature:size-9',
      'group-data-[layout=inline]/feature:[&_svg:not([class*=size-])]:size-4.5',
      'tone-brand:bg-on-brand/15 tone-brand:text-on-brand',
      className,
    )}
    {...props}
  />
));
FeatureIcon.displayName = 'FeatureIcon';

/** The feature's name: an <h3>, bold in the heading font (semibold body text when inline). */
export const FeatureTitle = React.forwardRef<HTMLHeadingElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      data-slot="feature-title"
      className={cn(
        'font-heading text-xl font-bold tracking-tight',
        'group-data-[layout=inline]/feature:font-rounded group-data-[layout=inline]/feature:text-body group-data-[layout=inline]/feature:font-semibold group-data-[layout=inline]/feature:tracking-normal',
        className,
      )}
      {...props}
    />
  ),
);
FeatureTitle.displayName = 'FeatureTitle';

export const FeatureDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      data-slot="feature-description"
      className={cn('text-pretty text-body-sm font-medium leading-relaxed text-ink-2 tone-brand:text-on-brand/80', className)}
      {...props}
    />
  ),
);
FeatureDescription.displayName = 'FeatureDescription';

const columnClasses = {
  1: '',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4',
} as const;

export interface FeatureListProps extends React.HTMLAttributes<HTMLUListElement> {
  /** Columns on wide screens (1 to 4); they drop to 2 and then 1 as the screen narrows. Default 3. */
  columns?: keyof typeof columnClasses;
}

/** A list of Features in a grid. Each child goes in its own <li>. */
export const FeatureList = React.forwardRef<HTMLUListElement, FeatureListProps>(({ columns = 3, className, children, ...props }, ref) => (
  <ul
    ref={ref}
    data-slot="feature-list"
    className={cn('grid gap-x-8 gap-y-10', columns === 1 && 'gap-y-5', columnClasses[columns], className)}
    {...props}
  >
    {React.Children.map(children, (child) => (child == null || child === false ? null : <li className="flex [&>*]:flex-1">{child}</li>))}
  </ul>
));
FeatureList.displayName = 'FeatureList';

export interface SplitProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Puts the second child (the picture) on the left on wide screens. On phones the order stays as written. */
  reverse?: boolean;
}

/**
 * Two columns from 1024 px, text and a picture, one above the other on
 * narrower screens. Alternate `reverse` down a page so the pictures zigzag.
 *
 *   <Split>
 *     <div>
 *       <SectionHeader align="start">…</SectionHeader>
 *       <FeatureList columns={1}>…</FeatureList>
 *     </div>
 *     <BrowserFrame>…</BrowserFrame>
 *   </Split>
 */
export const Split = React.forwardRef<HTMLDivElement, SplitProps>(({ reverse, className, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="split"
    className={cn(
      'grid items-center gap-14 lg:grid-cols-2 lg:gap-20 [&>*]:min-w-0',
      reverse && 'lg:[&>*:first-child]:order-2',
      className,
    )}
    {...props}
  />
));
Split.displayName = 'Split';

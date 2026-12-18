import * as React from 'react';
import { cn } from './lib/cn.js';

const columnClasses = {
  2: 'md:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'md:grid-cols-2 xl:grid-cols-4',
} as const;

export interface PricingGridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Plans side by side on wide screens: 2, 3 (default) or 4. */
  columns?: keyof typeof columnClasses;
}

/** Lays out PricingCards in equal columns; a featured card stands a little taller than the rest. */
export const PricingGrid = React.forwardRef<HTMLDivElement, PricingGridProps>(({ columns = 3, className, ...props }, ref) => (
  <div ref={ref} data-slot="pricing-grid" className={cn('grid items-stretch gap-4', columnClasses[columns], className)} {...props} />
));
PricingGrid.displayName = 'PricingGrid';

export interface PricingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * The plan to choose: a dark card (dark in light mode too, so every component
   * in it takes its dark colors) with a brand glow and a brand ring, a little taller.
   */
  featured?: boolean;
}

/**
 * One plan: its name, a line on who it's for, the price, the button and what it
 * includes. Put the parts in the order you want; this one is the usual one.
 *
 *   <PricingCard featured>
 *     <PricingName badge="Most popular">Pro</PricingName>
 *     <PricingDescription>For teams that sell every week.</PricingDescription>
 *     <PricingPrice unit="/ month" note="Billed yearly">$29</PricingPrice>
 *     <Button size="lg" block>Start free trial</Button>
 *     <PricingFeatures>
 *       <PricingFeature>Unlimited events</PricingFeature>
 *       <PricingFeature included={false}>Custom domain</PricingFeature>
 *     </PricingFeatures>
 *   </PricingCard>
 */
export const PricingCard = React.forwardRef<HTMLDivElement, PricingCardProps>(({ featured, className, children, ...props }, ref) => (
  <div
    ref={ref}
    data-slot="pricing-card"
    data-featured={featured || undefined}
    data-tone="surface"
    className={cn(
      'relative isolate flex min-w-0 flex-col gap-7 overflow-hidden rounded-card bg-surface p-8 font-rounded text-ink shadow-soft',
      featured && 'dark shadow-overlay ring-2 ring-brand lg:-my-4 lg:py-12',
      className,
    )}
    {...props}
  >
    {featured && (
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-48 overflow-hidden">
        <div className="absolute -top-28 left-1/2 h-48 w-80 -translate-x-1/2 rounded-pill bg-brand-gradient opacity-60 blur-3xl" />
      </div>
    )}
    {children}
  </div>
));
PricingCard.displayName = 'PricingCard';

export interface PricingNameProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** A pill on the right of the name ("Most popular"). */
  badge?: React.ReactNode;
}

/** The plan's name, an <h3>, with an optional badge beside it. */
export const PricingName = React.forwardRef<HTMLHeadingElement, PricingNameProps>(({ badge, className, children, ...props }, ref) => (
  <div className="flex items-center justify-between gap-3">
    <h3 ref={ref} data-slot="pricing-name" className={cn('font-heading text-xl font-bold tracking-tight', className)} {...props}>
      {children}
    </h3>
    {badge && (
      <span className="inline-flex shrink-0 items-center rounded-pill bg-brand-gradient px-2.5 py-0.5 text-xs font-semibold leading-5 text-on-brand">
        {badge}
      </span>
    )}
  </div>
));
PricingName.displayName = 'PricingName';

/** Who the plan is for, in a line. */
export const PricingDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
  ({ className, ...props }, ref) => (
    <p ref={ref} data-slot="pricing-description" className={cn('-mt-4 text-body-sm font-medium text-ink-2', className)} {...props} />
  ),
);
PricingDescription.displayName = 'PricingDescription';

export interface PricingPriceProps extends React.HTMLAttributes<HTMLDivElement> {
  /** After the amount, smaller: "/ month", "per ticket". */
  unit?: React.ReactNode;
  /** A line under it: "Billed yearly", "Fees included". */
  note?: React.ReactNode;
}

/** The amount, big, with its unit and an optional note. */
export const PricingPrice = React.forwardRef<HTMLDivElement, PricingPriceProps>(({ unit, note, className, children, ...props }, ref) => (
  <div ref={ref} data-slot="pricing-price" className={cn('flex flex-col gap-1', className)} {...props}>
    <p className="flex flex-wrap items-baseline gap-x-1.5">
      <span className="font-heading text-5xl font-extrabold tracking-tight">{children}</span>
      {unit && <span className="text-body-sm font-semibold text-ink-2">{unit}</span>}
    </p>
    {note && <p className="text-caption font-medium text-ink-3">{note}</p>}
  </div>
));
PricingPrice.displayName = 'PricingPrice';

/** What the plan includes, as a list. */
export const PricingFeatures = React.forwardRef<HTMLUListElement, React.HTMLAttributes<HTMLUListElement>>(({ className, ...props }, ref) => (
  <ul ref={ref} data-slot="pricing-features" className={cn('flex flex-col gap-3', className)} {...props} />
));
PricingFeatures.displayName = 'PricingFeatures';

export interface PricingFeatureProps extends React.LiHTMLAttributes<HTMLLIElement> {
  /** false: a feature the plan doesn't have, with a dash, muted, and "Not included" for screen readers. Default true. */
  included?: boolean;
  /** What screen readers hear before a feature that isn't included; translate it here. */
  notIncludedLabel?: string;
}

export const PricingFeature = React.forwardRef<HTMLLIElement, PricingFeatureProps>(
  ({ included = true, notIncludedLabel = 'Not included:', className, children, ...props }, ref) => (
    <li
      ref={ref}
      data-slot="pricing-feature"
      className={cn('flex gap-3 text-body-sm font-medium', included ? 'text-ink-2' : 'text-ink-3', className)}
      {...props}
    >
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn('mt-0.5 size-4 shrink-0', included ? 'text-brand-ink' : 'text-ink-3')}
      >
        <path d={included ? 'M3.5 8.5l3 3 6-7' : 'M4 8h8'} />
      </svg>
      <span>
        {!included && <span className="sr-only">{notIncludedLabel} </span>}
        {children}
      </span>
    </li>
  ),
);
PricingFeature.displayName = 'PricingFeature';

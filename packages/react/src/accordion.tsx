'use client';
import * as React from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { cn } from './lib/cn.js';

type AccordionVariant = 'filled' | 'plain';
type HeadingLevel = 2 | 3 | 4 | 5 | 6;

const AccordionContext = React.createContext<{ variant: AccordionVariant; level: HeadingLevel }>({
  variant: 'filled',
  level: 3,
});

type AccordionOwnProps = {
  /**
   * filled (default): each item is a gray tile, with a gap between them.
   * plain: no fill, a hairline between items (inside a Card or a panel).
   */
  variant?: AccordionVariant;
  /** The heading level each trigger sits in (h3 by default), so it fits the page's outline. */
  headingLevel?: HeadingLevel;
};

export type AccordionProps = React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Root> & AccordionOwnProps;

/**
 * Sections that open and close under their headings, built on Radix Accordion:
 * each heading is a button (Enter and Space toggle it, the arrow keys move between
 * headings, Home and End jump to the first and the last), and its panel is a region
 * named by it. The panel's height grows and shrinks; the chevron turns over.
 *
 *   <Accordion type="single" collapsible defaultValue="shipping">
 *     <AccordionItem value="shipping">
 *       <AccordionTrigger>When will my order arrive?</AccordionTrigger>
 *       <AccordionContent>In two to four working days.</AccordionContent>
 *     </AccordionItem>
 *     <AccordionItem value="returns">…</AccordionItem>
 *   </Accordion>
 *
 * type="single" keeps one section open (add `collapsible` so it can close too);
 * type="multiple" lets each open on its own. For panels that replace each other
 * under a row of labels, use Tabs.
 */
export const Accordion = React.forwardRef<React.ComponentRef<typeof AccordionPrimitive.Root>, AccordionProps>(
  ({ variant = 'filled', headingLevel = 3, className, ...props }, ref) => {
    const ctx = React.useMemo(() => ({ variant, level: headingLevel }), [variant, headingLevel]);
    return (
      <AccordionContext.Provider value={ctx}>
        <AccordionPrimitive.Root
          ref={ref}
          data-slot="accordion"
          data-variant={variant}
          className={cn(
            'flex flex-col font-rounded text-ink',
            variant === 'filled' ? 'gap-2' : 'divide-y divide-line',
            className,
          )}
          {...props}
        />
      </AccordionContext.Provider>
    );
  },
);
Accordion.displayName = 'Accordion';

/** One section: an AccordionTrigger and its AccordionContent. Give each a unique `value`. */
export const AccordionItem = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
>(({ className, ...props }, ref) => {
  const { variant } = React.useContext(AccordionContext);
  return (
    <AccordionPrimitive.Item
      ref={ref}
      data-slot="accordion-item"
      className={cn(
        variant === 'filled' &&
          // The whole tile darkens while its closed heading is hovered.
          'rounded-row bg-fill transition-colors duration-(--sui-dur-fast) data-[state=closed]:has-[>[data-slot=accordion-header]>button:enabled:hover]:bg-fill-strong',
        className,
      )}
      {...props}
    />
  );
});
AccordionItem.displayName = 'AccordionItem';

const Chevron = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.5}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    data-slot="accordion-chevron"
    className={cn(
      'size-4 shrink-0 text-ink-3 transition-transform duration-(--sui-dur-spring) ease-(--sui-ease-spring)',
      'group-data-[state=open]/accordion-trigger:rotate-180',
    )}
  >
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export interface AccordionTriggerProps extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger> {
  /** An icon before the label. */
  leading?: React.ReactNode;
}

/** The heading's button: the label, an optional icon before it, and the chevron. */
export const AccordionTrigger = React.forwardRef<React.ComponentRef<typeof AccordionPrimitive.Trigger>, AccordionTriggerProps>(
  ({ className, leading, children, ...props }, ref) => {
    const { variant, level } = React.useContext(AccordionContext);
    const Heading = `h${level}` as const;
    return (
      <AccordionPrimitive.Header asChild>
        <Heading data-slot="accordion-header" className="m-0 flex">
          <AccordionPrimitive.Trigger
            ref={ref}
            data-slot="accordion-trigger"
            className={cn(
              'group/accordion-trigger flex min-h-control-md flex-1 cursor-pointer items-center gap-3 rounded-row text-left',
              'font-rounded text-body font-semibold text-ink outline-none focus-visible:focus-ring',
              'disabled:cursor-not-allowed disabled:opacity-45',
              variant === 'filled' ? 'px-4 py-3' : 'px-1 py-3.5 hover:[&>[data-slot=accordion-chevron]]:text-ink',
              className,
            )}
            {...props}
          >
            {leading && <span className="flex shrink-0 text-ink-2 [&_svg]:size-5">{leading}</span>}
            <span className="flex-1">{children}</span>
            <Chevron />
          </AccordionPrimitive.Trigger>
        </Heading>
      </AccordionPrimitive.Header>
    );
  },
);
AccordionTrigger.displayName = 'AccordionTrigger';

/**
 * The section's panel. Its height grows in and shrinks away (instantly under
 * reduced motion); closed, it's hidden from the page and from screen readers.
 */
export const AccordionContent = React.forwardRef<
  React.ComponentRef<typeof AccordionPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content>
>(({ className, children, ...props }, ref) => {
  const { variant } = React.useContext(AccordionContext);
  return (
    <AccordionPrimitive.Content
      ref={ref}
      data-slot="accordion-content"
      className="overflow-hidden data-[state=open]:animate-sui-accordion-down data-[state=closed]:animate-sui-accordion-up"
      {...props}
    >
      <div
        className={cn(
          'text-body-sm font-medium text-ink-2',
          variant === 'filled' ? 'px-4 pb-4' : 'px-1 pb-4',
          className,
        )}
      >
        {children}
      </div>
    </AccordionPrimitive.Content>
  );
});
AccordionContent.displayName = 'AccordionContent';
